# Deploy

## 1. Local — Docker Compose (recomendado)

```bash
cp .env.example .env
# preencha ANTHROPIC_API_KEY e EVOLUTION_API_KEY

docker compose up -d
```

Acesse:

| Servico       | URL                       |
|---------------|---------------------------|
| Dashboard     | http://localhost:5173     |
| API           | http://localhost:4000/api |
| N8N           | http://localhost:5678     |
| Evolution API | http://localhost:8080     |
| Postgres      | localhost:5432            |

## 2. Importando os workflows N8N

1. Abra http://localhost:5678
2. Crie credenciais:
   - **Postgres** (`Postgres Zaplytics`) apontando para `postgres:5432/wad`
   - **Anthropic** (`Anthropic Zaplytics`) com `ANTHROPIC_API_KEY`
3. Importe os 4 JSONs de `n8n/workflows/`
4. Ative cada workflow

## 3. Conectando o WhatsApp na Evolution

```bash
curl -X POST http://localhost:8080/instance/create \
  -H "apikey: $EVOLUTION_API_KEY" \
  -H "content-type: application/json" \
  -d '{ "instanceName": "atendimento", "qrcode": true }'
```

Pegue o QR Code:

```bash
curl http://localhost:8080/instance/connect/atendimento \
  -H "apikey: $EVOLUTION_API_KEY"
```

Escaneie com o WhatsApp do celular.

## 4. Producao — duas opcoes

### A) Tudo em uma VPS

`docker compose -f docker-compose.yml up -d` em uma VPS Ubuntu.
Coloque um Caddy ou Nginx na frente para HTTPS.

### B) Separado

| Servico   | Sugestao                              |
|-----------|---------------------------------------|
| Web       | Vercel / Cloudflare Pages             |
| API       | Render / Fly.io / Railway             |
| Postgres  | Supabase / Neon / Render Postgres     |
| Evolution | VPS dedicada (precisa porta 80/443)   |
| N8N       | n8n.cloud ou self-hosted              |

## 5. Variaveis de ambiente

Ver `.env.example` na raiz.

## 6. Migracoes

Ao subir o Postgres a primeira vez via Compose, o arquivo
`db/migrations/0001_init.sql` eh executado automaticamente.

Em producao, execute manualmente:

```bash
psql "$DATABASE_URL" -f db/migrations/0001_init.sql
```
