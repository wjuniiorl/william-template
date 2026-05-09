# Zaplytics — Dashboard inteligente de WhatsApp

Sistema operacional para quem recebe muitas mensagens no WhatsApp e precisa
**entender o dia inteiro em 2 minutos**: quem responder, quem esta esperando,
o que vender, o que resolver.

Stack: **N8N + Evolution API + Anthropic Claude + Postgres + React (Vite)**.

---

## O que ele entrega

- Captura todas as mensagens de uma instancia WhatsApp via Evolution API
- A IA gera, para cada cliente:
  - resumo curto, palavras-chave, urgencia, sentimento, proxima acao, task
- Dashboard responsivo com 7 telas:
  - Home (KPIs + foco do dia)
  - Resumo do dia (timeline + executivo)
  - Tasks (auto-geradas, kanban com prioridade)
  - Clientes (lista por urgencia + status)
  - Conversas (chat com painel de IA lateral)
  - Central IA (insights, mais urgentes, irritados, oportunidades)
  - Configuracoes (Evolution, IA, banco, equipe, notificacoes)
- **Modo "correria do dia"** filtra so urgencias e pendencias
- Tags automaticas: venda, suporte, cobranca, urgente, retorno, financeiro
- Resumo final do dia enviado por WhatsApp + email as 18h
- Follow-up automatico para clientes esperando ha mais de 3h
- Tudo em **realtime** via WebSocket

---

## Estrutura

```
apps/
  web/            React + Vite + Tailwind + shadcn-ui
  api/            Node + Express + ws + pg + Anthropic SDK
n8n/workflows/    4 workflows (capture, summary, daily, follow-up)
db/migrations/    Schema Postgres (uuid + jsonb + views)
docs/             Arquitetura, API, IA, Deploy
docker-compose.yml
.env.example
```

---

## Subir local

```bash
# 1. dependencias
npm install --workspaces

# 2. variaveis
cp .env.example .env

# 3a. opcao A — dev (web + api separados)
npm run dev

# 3b. opcao B — stack completa em Docker (Postgres, Evolution, N8N, API, Web)
docker compose up -d
```

| URL                       | Servico       |
|---------------------------|---------------|
| http://localhost:5173     | Dashboard     |
| http://localhost:4000/api | API           |
| http://localhost:5678     | N8N           |
| http://localhost:8080     | Evolution     |

---

## Documentacao

- [Arquitetura](docs/ARCHITECTURE.md)
- [API REST + WebSocket](docs/API.md)
- [Prompt da IA](docs/AI_PROMPT.md)
- [Deploy](docs/DEPLOY.md)

---

## Licenca

MIT
