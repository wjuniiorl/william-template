import { query } from "../db/pool.js";
import type {
  AISummaryInput,
  ClientRow,
  KpisRow,
  MessageRow,
  Storage,
  TaskRow,
  TimelineRow,
} from "./types.js";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return Math.abs(h);
}

export const postgresStorage: Storage = {
  clients: {
    async upsertByPhone(phone, name) {
      const hue = hash(phone) % 360;
      const r = await query<ClientRow>(
        `insert into clients (phone, name, avatar_hue)
         values ($1, $2, $3)
         on conflict (phone) do update set name = excluded.name
         returning id, name, phone, avatar_hue, status,
                  coalesce(updated_at, created_at) as last_message_at,
                  0 as unread_count, 0 as waiting_minutes,
                  '{}'::text[] as tags`,
        [phone, name || phone, hue],
      );
      return r.rows[0];
    },
    async list(filter) {
      if (filter?.status) {
        return (
          await query<ClientRow>(
            `select * from v_clients_with_stats where status = $1 order by waiting_minutes desc`,
            [filter.status],
          )
        ).rows;
      }
      return (
        await query<ClientRow>(
          `select * from v_clients_with_stats order by waiting_minutes desc`,
        )
      ).rows;
    },
  },
  messages: {
    async insert(opts) {
      const r = await query<MessageRow>(
        `insert into messages (client_id, direction, body, timestamp, read, external_id)
         values ($1, $2, $3, $4, $5, $6)
         on conflict (external_id) do nothing
         returning *`,
        [
          opts.clientId,
          opts.direction,
          opts.body,
          opts.timestamp.toISOString(),
          opts.direction === "out",
          opts.externalId ?? null,
        ],
      );
      return r.rows[0] ?? null;
    },
    async listByClient(clientId, limit = 200) {
      return (
        await query<MessageRow>(
          `select * from messages where client_id = $1 order by timestamp asc limit $2`,
          [clientId, limit],
        )
      ).rows;
    },
  },
  tasks: {
    async create(opts) {
      const r = await query<TaskRow>(
        `insert into tasks (client_id, title, priority, source, due_at)
         values ($1, $2, $3, $4, $5) returning *`,
        [opts.clientId, opts.title, opts.priority, opts.source ?? null, opts.dueAt ?? null],
      );
      return r.rows[0];
    },
    async list() {
      return (
        await query<TaskRow>(`select * from tasks order by created_at desc`)
      ).rows;
    },
    async updateStatus(id, status) {
      const r = await query<TaskRow>(
        `update tasks set status = $2, updated_at = now() where id = $1 returning *`,
        [id, status],
      );
      return r.rows[0] ?? null;
    },
  },
  summaries: {
    async save(clientId, s: AISummaryInput) {
      await query(
        `insert into ai_summaries (client_id, resumo, palavras_chave, urgencia, sentimento, proxima_acao, task_text)
         values ($1, $2, $3, $4, $5, $6, $7)`,
        [
          clientId,
          s.resumo,
          JSON.stringify(s.palavras_chave),
          s.urgencia,
          s.sentimento,
          s.proxima_acao,
          s.task,
        ],
      );
    },
  },
  insights: {
    async kpis(): Promise<KpisRow> {
      const r = await query<KpisRow>(`select * from v_kpis_today`);
      return r.rows[0];
    },
    async timeline(): Promise<TimelineRow[]> {
      const r = await query<TimelineRow>(
        `select s.id,
                to_char(s.created_at, 'HH24:MI') as time,
                c.id as client_id,
                c.name as client_name,
                s.resumo as summary,
                s.urgencia as urgency
         from ai_summaries s join clients c on c.id = s.client_id
         where s.created_at >= now()::date
         order by s.created_at`,
      );
      return r.rows;
    },
    async ai() {
      const top = await query<{ label: string; count: number }>(
        `select tag as label, count(*)::int as count from client_tags group by tag order by count desc limit 5`,
      );
      return {
        topSubjects: top.rows,
        mostUrgent: [],
        angryClients: [],
        salesOpportunities: [],
        forgottenMessages: [],
        importantFollowUps: [],
      };
    },
  },
};
