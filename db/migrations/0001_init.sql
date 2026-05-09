-- Zaplytics — schema inicial

create extension if not exists "pgcrypto";

create table if not exists clients (
  id              uuid primary key default gen_random_uuid(),
  phone           text unique not null,
  name            text not null,
  avatar_hue      int not null default 200,
  status          text not null default 'novo'
                  check (status in ('novo','em_atendimento','aguardando_cliente','aguardando_voce','resolvido')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists messages (
  id              uuid primary key default gen_random_uuid(),
  client_id       uuid not null references clients(id) on delete cascade,
  external_id     text unique,
  direction       text not null check (direction in ('in','out')),
  body            text not null,
  timestamp       timestamptz not null,
  read            boolean not null default false,
  created_at      timestamptz not null default now()
);
create index if not exists messages_client_ts_idx on messages (client_id, timestamp);
create index if not exists messages_unread_idx on messages (client_id) where read = false and direction = 'in';

create table if not exists tasks (
  id              uuid primary key default gen_random_uuid(),
  client_id       uuid references clients(id) on delete set null,
  title           text not null,
  priority        text not null default 'medium'
                  check (priority in ('high','medium','low','none')),
  status          text not null default 'open'
                  check (status in ('open','doing','done','snoozed')),
  source          text,
  due_at          timestamptz,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists tasks_status_idx on tasks (status, priority);

create table if not exists ai_summaries (
  id              uuid primary key default gen_random_uuid(),
  client_id       uuid not null references clients(id) on delete cascade,
  resumo          text not null,
  palavras_chave  jsonb not null default '[]'::jsonb,
  urgencia        text not null check (urgencia in ('high','medium','low','none')),
  sentimento      text not null check (sentimento in ('happy','neutral','frustrated','angry')),
  proxima_acao    text not null,
  task_text       text,
  created_at      timestamptz not null default now()
);
create index if not exists ai_summaries_client_idx on ai_summaries (client_id, created_at desc);

create table if not exists client_tags (
  client_id       uuid not null references clients(id) on delete cascade,
  tag             text not null
                  check (tag in ('venda','suporte','cobranca','urgente','retorno','financeiro')),
  primary key (client_id, tag)
);

create table if not exists daily_reports (
  id              uuid primary key default gen_random_uuid(),
  report_date     date not null unique,
  summary         text not null,
  pending_tasks   jsonb not null default '[]'::jsonb,
  forgotten       jsonb not null default '[]'::jsonb,
  next_priorities jsonb not null default '[]'::jsonb,
  created_at      timestamptz not null default now()
);

create table if not exists users (
  id              uuid primary key default gen_random_uuid(),
  email           text unique not null,
  name            text not null,
  role            text not null default 'agent' check (role in ('owner','admin','agent')),
  password_hash   text not null,
  created_at      timestamptz not null default now()
);

-- VIEWS

create or replace view v_clients_with_stats as
select
  c.id,
  c.name,
  c.phone,
  c.avatar_hue,
  c.status,
  coalesce(latest.timestamp, c.created_at) as last_message_at,
  coalesce((
    select count(*)::int from messages m
    where m.client_id = c.id and m.direction = 'in' and m.read = false
  ), 0) as unread_count,
  coalesce((
    select extract(epoch from now() - max(timestamp))::int / 60
    from messages m
    where m.client_id = c.id and m.direction = 'in' and m.read = false
  ), 0) as waiting_minutes,
  coalesce((
    select array_agg(tag) from client_tags ct where ct.client_id = c.id
  ), '{}') as tags
from clients c
left join lateral (
  select timestamp from messages m
  where m.client_id = c.id
  order by timestamp desc limit 1
) latest on true;

create or replace view v_kpis_today as
with today as (select now()::date as d)
select
  (select count(*) from messages, today where timestamp::date = d) as total_messages,
  (select count(*) from messages where direction = 'in' and read = false) as unread,
  (select count(distinct client_id) from messages
     where direction = 'in' and read = false) as waiting_clients,
  (select count(*) from tasks where status in ('open','doing')) as pending_tasks,
  (select count(*) from tasks where status in ('open','doing') and priority = 'high') as high_priority,
  coalesce((
    select round(avg(extract(epoch from out_ts - in_ts)) / 60)::int
    from (
      select m.timestamp as in_ts,
             (select min(m2.timestamp) from messages m2
                where m2.client_id = m.client_id and m2.direction = 'out' and m2.timestamp > m.timestamp) as out_ts
      from messages m
      where m.direction = 'in' and m.timestamp::date = (select d from today)
    ) s
    where out_ts is not null
  ), 0) as avg_response_minutes;
