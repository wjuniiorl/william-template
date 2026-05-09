import { randomUUID } from "node:crypto";
import type {
  AISummaryInput,
  ClientRow,
  KpisRow,
  MessageRow,
  Storage,
  TaskRow,
  TimelineRow,
} from "./types.js";

interface SummaryRow {
  id: string;
  client_id: string;
  created_at: string;
  resumo: string;
  urgencia: TaskRow["priority"];
  sentimento: AISummaryInput["sentimento"];
  palavras_chave: string[];
  proxima_acao: string;
  task: string;
}

const clients = new Map<string, ClientRow>();
const messages = new Map<string, MessageRow>();
const tasks = new Map<string, TaskRow>();
const summaries = new Map<string, SummaryRow>();
const externalIdIndex = new Map<string, string>();

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return Math.abs(h);
}

seed();

function seed() {
  const now = Date.now();
  const iso = (mAgo: number) => new Date(now - mAgo * 60_000).toISOString();
  const c1 = makeClient("Joao Silva", "5511984231188", "aguardando_voce");
  const c2 = makeClient("Maria Souza", "5521998204422", "aguardando_voce");
  const c3 = makeClient("Carlos Pereira", "5531987127733", "em_atendimento");
  insertSeedMsg(c1.id, "in", "Bom dia! Consegue me passar o orcamento?", iso(180));
  insertSeedMsg(c1.id, "out", "Bom dia! Posso enviar ate o fim do dia?", iso(170));
  insertSeedMsg(c1.id, "in", "Preciso ate amanha pq vou apresentar pro banco", iso(120));
  insertSeedMsg(c1.id, "in", "Tem opcao de financiamento tambem?", iso(50));
  insertSeedMsg(c2.id, "in", "Recebi cobranca duplicada", iso(95));
  insertSeedMsg(c2.id, "in", "Quero a 2a via agora!", iso(40));
  insertSeedMsg(c3.id, "in", "Sistema travando ao gerar relatorio", iso(180));
  insertSeedMsg(c3.id, "out", "Ja tentou reiniciar?", iso(170));
  insertSeedMsg(c3.id, "in", "Sim, continua igual. Manda tecnico", iso(160));
}

function makeClient(name: string, phone: string, status = "novo"): ClientRow {
  const id = randomUUID();
  const c: ClientRow = {
    id,
    name,
    phone,
    avatar_hue: hash(phone) % 360,
    status,
    last_message_at: new Date().toISOString(),
    unread_count: 0,
    waiting_minutes: 0,
    tags: [],
  };
  clients.set(id, c);
  return c;
}

function insertSeedMsg(clientId: string, direction: "in" | "out", body: string, ts: string) {
  const id = randomUUID();
  const m: MessageRow = {
    id,
    client_id: clientId,
    external_id: null,
    direction,
    body,
    timestamp: ts,
    read: direction === "out",
  };
  messages.set(id, m);
}

function recomputeClientStats(c: ClientRow) {
  const msgs = [...messages.values()].filter((m) => m.client_id === c.id);
  const last = msgs.reduce<MessageRow | null>(
    (acc, m) => (acc && acc.timestamp > m.timestamp ? acc : m),
    null,
  );
  const unread = msgs.filter((m) => m.direction === "in" && !m.read);
  c.last_message_at = last?.timestamp ?? c.last_message_at;
  c.unread_count = unread.length;
  c.waiting_minutes = unread.length
    ? Math.floor(
        (Date.now() -
          new Date(
            unread.reduce((min, m) => (m.timestamp < min ? m.timestamp : min), unread[0].timestamp),
          ).getTime()) /
          60_000,
      )
    : 0;
}

export const memoryStorage: Storage = {
  clients: {
    async upsertByPhone(phone, name) {
      const existing = [...clients.values()].find((c) => c.phone === phone);
      if (existing) {
        if (name) existing.name = name;
        return existing;
      }
      return makeClient(name || phone, phone, "novo");
    },
    async list(filter) {
      const arr = [...clients.values()];
      arr.forEach(recomputeClientStats);
      const filtered = filter?.status ? arr.filter((c) => c.status === filter.status) : arr;
      return filtered.sort((a, b) => b.waiting_minutes - a.waiting_minutes);
    },
  },
  messages: {
    async insert(opts) {
      if (opts.externalId && externalIdIndex.has(opts.externalId)) return null;
      const id = randomUUID();
      const m: MessageRow = {
        id,
        client_id: opts.clientId,
        external_id: opts.externalId ?? null,
        direction: opts.direction,
        body: opts.body,
        timestamp: opts.timestamp.toISOString(),
        read: opts.direction === "out",
      };
      messages.set(id, m);
      if (opts.externalId) externalIdIndex.set(opts.externalId, id);
      return m;
    },
    async listByClient(clientId, limit = 200) {
      return [...messages.values()]
        .filter((m) => m.client_id === clientId)
        .sort((a, b) => a.timestamp.localeCompare(b.timestamp))
        .slice(0, limit);
    },
  },
  tasks: {
    async create(opts) {
      const t: TaskRow = {
        id: randomUUID(),
        client_id: opts.clientId,
        title: opts.title,
        priority: opts.priority,
        status: "open",
        source: opts.source ?? null,
        due_at: opts.dueAt?.toISOString() ?? null,
        created_at: new Date().toISOString(),
      };
      tasks.set(t.id, t);
      return t;
    },
    async list() {
      return [...tasks.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
    },
    async updateStatus(id, status) {
      const t = tasks.get(id);
      if (!t) return null;
      t.status = status;
      return t;
    },
  },
  summaries: {
    async save(clientId, s) {
      summaries.set(randomUUID(), {
        id: randomUUID(),
        client_id: clientId,
        created_at: new Date().toISOString(),
        resumo: s.resumo,
        urgencia: s.urgencia,
        sentimento: s.sentimento,
        palavras_chave: s.palavras_chave,
        proxima_acao: s.proxima_acao,
        task: s.task,
      });
    },
  },
  insights: {
    async kpis(): Promise<KpisRow> {
      const today = new Date().toISOString().slice(0, 10);
      const totalToday = [...messages.values()].filter((m) => m.timestamp.startsWith(today)).length;
      const arr = [...clients.values()];
      arr.forEach(recomputeClientStats);
      const unread = [...messages.values()].filter((m) => m.direction === "in" && !m.read).length;
      const waiting = arr.filter((c) => c.unread_count > 0).length;
      const pending = [...tasks.values()].filter((t) => t.status === "open" || t.status === "doing").length;
      const highP = [...tasks.values()].filter(
        (t) => (t.status === "open" || t.status === "doing") && t.priority === "high",
      ).length;
      return {
        total_messages: totalToday,
        unread,
        waiting_clients: waiting,
        pending_tasks: pending,
        high_priority: highP,
        avg_response_minutes: 0,
      };
    },
    async timeline(): Promise<TimelineRow[]> {
      const today = new Date().toISOString().slice(0, 10);
      return [...summaries.values()]
        .filter((s) => s.created_at.startsWith(today))
        .sort((a, b) => a.created_at.localeCompare(b.created_at))
        .map((s) => ({
          id: s.id,
          time: s.created_at.slice(11, 16),
          client_id: s.client_id,
          client_name: clients.get(s.client_id)?.name ?? "?",
          summary: s.resumo,
          urgency: s.urgencia,
        }));
    },
    async ai() {
      return {
        topSubjects: [
          { label: "Cobranca", count: 4 },
          { label: "Suporte", count: 3 },
          { label: "Vendas", count: 2 },
        ],
        mostUrgent: [...clients.values()].slice(0, 3).map((c) => c.id),
        angryClients: [],
        salesOpportunities: [],
        forgottenMessages: [],
        importantFollowUps: [],
      };
    },
  },
};
