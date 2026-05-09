# Arquitetura — Zaplytics

```
┌──────────────┐    webhook     ┌──────────┐    HTTP    ┌─────────────┐
│ WhatsApp     │ ─────────────► │  N8N     │ ─────────► │  API Node   │
│ (Evolution)  │                │ workflows│            │  Express+WS │
└──────────────┘                └──────────┘            └─────────────┘
                                                              │  ▲
                                                              ▼  │ broadcast
                                                        ┌─────────────┐
                                                        │  Postgres   │
                                                        └─────────────┘
                                                              ▲
                                                              │ REST + WS
                                                        ┌─────────────┐
                                                        │   Web (SPA) │
                                                        │ React+Vite  │
                                                        └─────────────┘
```

## Fluxo de uma mensagem

1. Cliente envia mensagem no WhatsApp.
2. Evolution API entrega webhook para N8N (workflow `01_capture_messages`).
3. N8N normaliza e POSTa em `/api/evolution/webhook` da API com `x-webhook-token`.
4. API:
   - faz `upsert` do cliente em `clients`
   - persiste em `messages`
   - dispara, em background, sumarizacao via Anthropic
   - emite `message.received` no canal WebSocket
5. IA retorna JSON estruturado, persistido em `ai_summaries`. Se houver `task`, cria em `tasks`.
6. Web app, conectado ao `/ws`, atualiza KPIs, lista de clientes, timeline e tasks em tempo real.

## Componentes

| Camada      | Stack                                              |
|-------------|----------------------------------------------------|
| WhatsApp    | Evolution API (auto-hospedada via Docker)          |
| Orquestracao| N8N (4 workflows: capture, summary, daily, follow) |
| API         | Node 20 + Express 4 + ws + pg + zod                |
| IA          | Anthropic SDK 0.95+ com prompt caching             |
| DB          | PostgreSQL 16 (uuid + jsonb + views)               |
| Web         | React 18 + Vite 5 + Tailwind + shadcn-ui + recharts|
| Realtime    | WebSocket (`/ws`) com broadcast por evento         |
| Deploy      | Docker Compose (1 stack) ou Vercel + Render        |

## Eventos WebSocket

```ts
type RealtimeEvent =
  | { type: "message.received"; payload: Message }
  | { type: "message.sent";     payload: Message }
  | { type: "client.updated";   payload: Client }
  | { type: "task.created";     payload: Task }
  | { type: "task.updated";     payload: Task }
  | { type: "ai.summary";       payload: { clientId: string; summary: AISummary } }
  | { type: "ai.insight";       payload: AIInsight };
```

## Pastas

```
apps/
  web/            SPA React + Vite
  api/            Node + Express + WS + Postgres
n8n/workflows/    JSON exports (4 workflows)
db/migrations/    SQL schema
docs/             Documentacao
docker-compose.yml
```
