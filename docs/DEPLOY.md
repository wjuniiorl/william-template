# Deploy

Sem Docker. O Zaplytics roda como **um unico servico Node** que ja serve a SPA
e a API juntas. Pensado para encaixar num setup Orion existente
(N8N + Evolution + Traefik no mesmo VPS).

---

## 1. Local — sem instalar nada alem de Node

```bash
npm install --workspaces
cp .env.example .env       # ja vem em STORAGE=memory
npm run dev
```

- Web em http://localhost:5173 (Vite, com proxy `/api` -> localhost:4000)
- API em http://localhost:4000 (storage em memoria, dados de demo carregados)

O dashboard local **nao precisa estar conectado** a Evolution/N8N pra
ser usado em desenvolvimento — ele ja vem com seed e roda 100%
isolado. Para a IA real, preencha `ANTHROPIC_API_KEY` e reinicie.

Quando quiser ver dados de mensagens reais, suba o Zaplytics no VPS
(secao 2) — eh tudo VPS-VPS, nao precisa de tunel/ngrok.

---

## 2. VPS Orion — passo a passo

Premissas:
- VPS Ubuntu 22+ com **Node 20**
- Stack Orion ja rodando (N8N, Evolution, Postgres, Traefik)
- Subdominio `zaplytics.escritoriowl.xyz` apontando para o IP do VPS

### 2.1. Instalar e iniciar

```bash
# clone fora de /opt (o setup.sh vai copiar pra /opt/zaplytics)
sudo git clone https://github.com/wjuniiorl/wjuniiorl_resumo.git /tmp/zaplytics
cd /tmp/zaplytics

sudo ./scripts/setup.sh
# cria usuario zaplytics, copia pra /opt/zaplytics, instala deps,
# builda web + api e habilita o servico systemd
```

### 2.2. Configurar `.env`

```bash
sudo -u zaplytics nano /opt/zaplytics/.env
```

Recomendado:

```bash
PORT=4000
STORAGE=postgres
DATABASE_URL=postgres://zaplytics:SENHA@127.0.0.1:5432/zaplytics
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-sonnet-4-6
EVOLUTION_BASE_URL=https://evolution.escritoriowl.xyz
EVOLUTION_API_KEY=...
EVOLUTION_INSTANCE=atendimento
EVOLUTION_WEBHOOK_TOKEN=GERE_UMA_STRING_LONGA
JWT_SECRET=GERE_OUTRA
```

Reinicie:

```bash
sudo systemctl restart zaplytics
sudo journalctl -u zaplytics -f   # acompanhar logs
```

### 2.3. Criar o banco (se STORAGE=postgres)

Conecte no Postgres do swarm Orion e rode:

```bash
sudo -u postgres psql -c "create user zaplytics with password 'SENHA';"
sudo -u postgres psql -c "create database zaplytics owner zaplytics;"
sudo -u postgres psql -d zaplytics -f /opt/zaplytics/db/migrations/0001_init.sql
```

(ou via container do swarm: `docker exec -i postgres psql -U user zaplytics < .../0001_init.sql`)

### 2.4. Expor pelo Traefik do Orion

```bash
sudo cp /opt/zaplytics/deploy/traefik/zaplytics.yml \
        /opt/orion/traefik/dynamic/zaplytics.yml
# (use o caminho onde o seu Traefik le config dinamica)
```

O Traefik recarrega sozinho. Ajuste o `certResolver` no YAML caso o seu Orion
use outro nome (geralmente `letsencrypt`).

Sem Traefik? Use o Caddy:

```bash
sudo apt install caddy
sudo cp /opt/zaplytics/deploy/caddy/Caddyfile /etc/caddy/Caddyfile
sudo systemctl restart caddy
```

### 2.5. Importar workflows no N8N

1. Abra `https://n8n.escritoriowl.xyz`
2. Settings -> Variables: configure `ZAPLYTICS_API_URL` (`https://zaplytics.escritoriowl.xyz`),
   `ZAPLYTICS_WEBHOOK_TOKEN` (mesmo do `.env`), e as outras citadas no README
3. Importe `n8n/workflows/01_*.json` ate `04_*.json`
4. Configure credenciais:
   - **Anthropic** (chave API)
   - **Postgres** (host, db, user, senha do mesmo banco)
5. Ative cada workflow

### 2.6. Apontar a Evolution para o webhook do N8N

Pelo painel da Evolution ou via API:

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

A URL `/webhook/zaplytics` eh exposta pelo workflow `01_capture_messages.json`
quando voce o ativa no N8N (ele tem `webhookId` fixo, entao a URL nao muda
entre import/exports).

---

## 3. Atualizar depois de um `git pull`

```bash
cd /tmp/zaplytics
git pull
sudo ./scripts/update.sh
```

O script faz `rsync`, builda e reinicia o servico.

---

## 4. Comandos uteis

```bash
sudo systemctl status zaplytics
sudo systemctl restart zaplytics
sudo journalctl -u zaplytics -f
sudo journalctl -u zaplytics --since '1 hour ago'

# health check
curl http://127.0.0.1:4000/api/health
```
