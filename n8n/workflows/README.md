# Workflows N8N — Zaplytics

Importe estes 4 workflows no seu N8N (`https://n8n.escritoriowl.xyz`) e
configure as variaveis e credenciais uma unica vez.

## Variaveis (Settings -> Variables)

| Nome                      | Exemplo                                           |
|---------------------------|---------------------------------------------------|
| `ZAPLYTICS_API_URL`       | `https://zaplytics.escritoriowl.xyz`              |
| `ZAPLYTICS_WEBHOOK_TOKEN` | `<mesmo valor do .env do Zaplytics>`              |
| `EVOLUTION_BASE_URL`      | `https://evolution.escritoriowl.xyz`              |
| `EVOLUTION_API_KEY`       | `<sua chave>`                                     |
| `EVOLUTION_INSTANCE`      | `atendimento` (ou o nome que voce usa)            |
| `OWNER_PHONE`             | `5511999999999`                                   |
| `OWNER_EMAIL`             | `william@escritoriowl.xyz`                        |
| `SMTP_FROM`               | `zaplytics@escritoriowl.xyz`                      |

## Credenciais

| Tipo            | Para que serve                                |
|-----------------|-----------------------------------------------|
| Anthropic API   | Workflows 02 (resumo) e 03 (resumo do dia)    |
| Postgres        | Workflows 02, 03 e 04 (le e grava no banco)   |
| SMTP            | Workflow 03 (email do resumo do dia)          |

## Workflows

### 01_capture_messages.json — Webhook Evolution -> Zaplytics

- **URL publica gerada pelo N8N:**
  `https://n8n.escritoriowl.xyz/webhook/zaplytics`
- Recebe payload da Evolution (`messages.upsert`)
- Filtra eventos relevantes
- Forwarda para `${ZAPLYTICS_API_URL}/api/evolution/webhook` com header `x-webhook-token`

### 02_ai_summary.json — Resumo IA (cron 5min)

- A cada 5 min busca conversas com mensagens nao lidas das ultimas 6h
- Manda pra Anthropic (`claude-sonnet-4-6`) e salva em `ai_summaries`

### 03_daily_report.json — Resumo final do dia (18h)

- Cron `0 18 * * 1-5`
- Gera resumo executivo do dia
- Envia por WhatsApp (Evolution) e email (SMTP)

### 04_followup_inteligente.json — Follow-up automatico (cron 30min)

- Detecta clientes sem resposta ha mais de 3h
- Cria task com prioridade alta
- Notifica voce por WhatsApp

## Como conectar a Evolution ao webhook

Apos importar e ativar o workflow 01, configure a Evolution para mandar
eventos pro N8N:

```bash
curl -X POST https://evolution.escritoriowl.xyz/webhook/set/atendimento \
  -H "apikey: $EVOLUTION_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "url": "https://n8n.escritoriowl.xyz/webhook/zaplytics",
    "enabled": true,
    "events": ["MESSAGES_UPSERT"]
  }'
```

Ou pelo painel da Evolution: **Instances -> atendimento -> Webhooks -> URL**.

Pronto. Quando uma mensagem chegar no WhatsApp:

```
WhatsApp -> Evolution -> N8N (workflow 01) -> Zaplytics API -> Postgres + IA + WebSocket
                                                                      |
                                                              Dashboard atualiza em tempo real
```
