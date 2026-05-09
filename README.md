# Zaplytics — Dashboard inteligente de WhatsApp

Sistema operacional para quem recebe muitas mensagens no WhatsApp e precisa
**entender o dia inteiro em 2 minutos**: quem responder, quem esta esperando,
o que vender, o que resolver.

Stack: **N8N + Evolution API + Anthropic Claude + (Postgres opcional) + React (Vite) + Node**.
Sem Docker obrigatorio. Pensado para encaixar num setup Orion existente.

---

## O que ele entrega

- Captura todas as mensagens da sua instancia WhatsApp via Evolution API
- A IA gera, para cada cliente: resumo, palavras-chave, urgencia, sentimento, proxima acao, task
- Dashboard responsivo com 7 telas (Home, Resumo do dia, Tasks, Clientes, Conversas, Central IA, Configuracoes)
- **Modo "correria do dia"** filtra so urgencias e pendencias
- Tags automaticas: venda, suporte, cobranca, urgente, retorno, financeiro
- Resumo final do dia enviado por WhatsApp + email as 18h (workflow N8N)
- Follow-up automatico para clientes esperando ha mais de 3h
- Tudo em **realtime** via WebSocket

---

## 🚀 Rodar local em 30 segundos (sem Docker, sem Postgres, sem nada)

Pre-requisitos: **Node.js 20+** e **npm**.

```bash
# 1. clonar
git clone https://github.com/wjuniiorl/wjuniiorl_resumo.git zaplytics
cd zaplytics

# 2. instalar dependencias dos dois apps
npm install --workspaces

# 3. copiar env (ja vem em modo memory, sem precisar de banco)
cp .env.example .env

# 4. subir os dois servidores em paralelo
npm run dev
```

Abra **http://localhost:5173**.

- O dashboard ja vem com **dados de demonstracao em memoria** — clica em tudo
- A API roda em http://localhost:4000 (`STORAGE=memory`, sem Postgres)
- Para a IA funcionar, preencha `ANTHROPIC_API_KEY` no `.env` e reinicie

---

## 🔌 Conectar a Evolution e o N8N que voce ja tem

Voce ja tem o stack rodando no setup Orion (`n8n.escritoriowl.xyz`,
`evolution.escritoriowl.xyz`, etc.). Para o Zaplytics escutar mensagens reais,
faca em qualquer ordem:

### A) Importar os 4 workflows no seu N8N

1. Abra `https://n8n.escritoriowl.xyz`
2. Em **Settings → Variables** crie:
   - `ZAPLYTICS_API_URL` = URL onde a API esta rodando (ex.: `http://host.docker.internal:4000` se rodando local + N8N em Docker, ou `https://zaplytics.escritoriowl.xyz` quando estiver no VPS)
   - `ZAPLYTICS_WEBHOOK_TOKEN` = mesmo valor do `EVOLUTION_WEBHOOK_TOKEN` no `.env`
   - `EVOLUTION_BASE_URL`, `EVOLUTION_API_KEY`, `EVOLUTION_INSTANCE`, `OWNER_PHONE`, `OWNER_EMAIL`, `SMTP_FROM`
3. Crie credenciais (uma vez):
   - **Anthropic** com sua chave
   - **Postgres** apontando para seu banco (so se for usar workflows 02 e 03)
4. Importe os 4 JSONs de [`n8n/workflows/`](n8n/workflows) e ative cada um

### B) Apontar o webhook da Evolution para o N8N

Pelo painel da Evolution, configure o webhook global da instancia
para `https://n8n.escritoriowl.xyz/webhook/evolution-webhook` (rota do
workflow `01_capture_messages`).

### C) Para testar com sua maquina local

Como sua Evolution esta na nuvem e o Zaplytics no seu PC, voce precisa
de um tunel para a Evolution conseguir alcancar a API local:

```bash
# opcao 1: cloudflared
cloudflared tunnel --url http://localhost:4000

# opcao 2: ngrok
ngrok http 4000
```

Use a URL publica gerada no campo `ZAPLYTICS_API_URL` do N8N.

---

## 🖥️ Subir no seu VPS Orion (producao)

Pre-requisitos no VPS:
- Node 20+ instalado (`curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs`)
- Postgres acessivel (do swarm Orion ou local)
- Traefik ja rodando (vem do Orion)

```bash
# 1. clone no VPS
sudo git clone https://github.com/wjuniiorl/wjuniiorl_resumo.git /tmp/zaplytics
cd /tmp/zaplytics

# 2. setup completo (cria usuario + diretorio + builda + systemd)
sudo ./scripts/setup.sh

# 3. edite o .env com Postgres + chaves
sudo -u zaplytics nano /opt/zaplytics/.env
sudo systemctl restart zaplytics

# 4. exponha pelo Traefik (subdominio: zaplytics.escritoriowl.xyz)
sudo cp deploy/traefik/zaplytics.yml /opt/orion/traefik/dynamic/
# (ou onde seu Traefik le configuracao dinamica)
```

Detalhes em [`docs/DEPLOY.md`](docs/DEPLOY.md).

---

## Estrutura

```
apps/
  web/            React + Vite + Tailwind + shadcn-ui
  api/            Node + Express + WebSocket + Anthropic SDK
                  (storage memory | postgres, configurable via STORAGE env)
n8n/workflows/    4 workflows: capture, summary, daily, follow-up
db/migrations/    Schema Postgres (so se STORAGE=postgres)
deploy/
  systemd/        Unit para systemd (producao)
  traefik/        Snippet de roteamento para Traefik (Orion)
  caddy/          Caddyfile alternativo
docs/             Arquitetura, API, IA, Deploy
scripts/          setup.sh, update.sh
.env.example
```

---

## Documentacao

- [Arquitetura](docs/ARCHITECTURE.md)
- [API REST + WebSocket](docs/API.md)
- [Prompt da IA](docs/AI_PROMPT.md)
- [Deploy no VPS Orion](docs/DEPLOY.md)

---

## Licenca

MIT
