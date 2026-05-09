# API REST + WebSocket

Base URL local: `http://localhost:4000`

## Autenticacao

Em producao todas as rotas (exceto `/api/health` e `/api/evolution/webhook`)
exigem `Authorization: Bearer <jwt>`. O webhook usa `x-webhook-token`.

## Rotas

### Health
```
GET /api/health
→ { ok: true, ts: 1731240000000 }
```

### Webhook Evolution
```
POST /api/evolution/webhook
Headers: x-webhook-token: <token>
Body:    payload do evento Evolution (messages.upsert, etc.)
→ { ok: true }
```

### Clientes
```
GET /api/clients?status=aguardando_voce
→ { data: ClientWithStats[] }

GET /api/clients/:id/messages
→ { data: Message[] }
```

### Tarefas
```
GET /api/tasks
→ { data: Task[] }

POST /api/tasks
Body: { clientId, title, priority, source?, dueAt? }
→ { data: Task }

PATCH /api/tasks/:id
Body: { status: "open"|"doing"|"done"|"snoozed" }
→ { data: Task }
```

### Insights
```
GET /api/insights/kpis
→ { data: { total_messages, unread, waiting_clients, ... } }

GET /api/insights/timeline
→ { data: TimelineEntry[] }

GET /api/insights/ai
→ { data: { topSubjects, mostUrgent, angryClients, ... } }
```

## WebSocket

```
ws://localhost:4000/ws
```

Eventos:

| type              | payload                                |
|-------------------|----------------------------------------|
| hello             | { ts }                                 |
| message.received  | Message                                |
| message.sent      | Message                                |
| client.updated    | Client                                 |
| task.created      | Task                                   |
| task.updated      | Task                                   |
| ai.summary        | { clientId, summary }                  |
| ai.insight        | AIInsight                              |

## Exemplo de payload Evolution

```json
{
  "event": "messages.upsert",
  "data": {
    "key": { "id": "xxx", "remoteJid": "5511999998888@s.whatsapp.net", "fromMe": false },
    "pushName": "Joao Silva",
    "message": { "conversation": "Bom dia, consegue me passar o orcamento?" },
    "messageTimestamp": 1731240000
  }
}
```
