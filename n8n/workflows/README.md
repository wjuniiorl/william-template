# Workflows N8N — Zaplytics

Voce tem **duas opcoes** de organizacao no seu N8N. Escolha uma:

| Opcao | Arquivo | Quando usar |
|-------|---------|-------------|
| **All-in-one** *(recomendado)* | `00_all_in_one.json` | Importa **1 workflow so** que faz tudo: webhook + IA + tasks + follow-up + resumo do dia |
| **Modular** | `01_*` ate `04_*.json` | Importa **4 workflows** separados — mais facil de debugar/desativar peca a peca |

> Os dois fazem a mesma coisa. Nao importe os dois ao mesmo tempo (vao competir pelo mesmo path `/webhook/zaplytics`).

---

## Pre-requisitos no seu N8N

O `00_all_in_one.json` usa o **mesmo padrao de nodes** que voce ja usa no
workflow do Reef Tank. Antes de importar, garanta:

### Nodes da comunidade

- **`n8n-nodes-evolution-api`** — instalado em **Settings -> Community Nodes** (voce ja tem)

### Credenciais (os nomes precisam bater com os do JSON)

| Nome no N8N            | Tipo                | Para que serve                        |
|------------------------|---------------------|---------------------------------------|
| `Evolution account`    | Evolution API       | Enviar mensagens pela sua instancia (`escritorio-wl`) |
| `w.juniiorl`           | HTTP Header Auth    | Chave da Anthropic (header `x-api-key`) |
| `Postgres Zaplytics`   | Postgres            | Le e grava no banco do Zaplytics       |
| `SMTP Zaplytics`       | SMTP                | Resumo do dia por email                |

> Se voce ja tem `Evolution account` e `w.juniiorl` (do workflow do Reef),
> elas sao reaproveitadas — o N8N vai mapear pelo nome no momento do import.

### Variaveis (Settings -> Variables)

Sao usadas direto via `{{ $env.VAR }}` no workflow.

| Nome           | Exemplo                          | Onde eh usado                          |
|----------------|----------------------------------|----------------------------------------|
| `OWNER_PHONE`  | `5511999999999@s.whatsapp.net`   | Numero pra onde mandar follow-up + resumo do dia |
| `OWNER_EMAIL`  | `william@escritoriowl.xyz`       | Email do resumo do dia                 |
| `SMTP_FROM`    | `zaplytics@escritoriowl.xyz`     | Remetente do email                     |

> **Detalhe da Evolution**: o node usa `remoteJid` no formato completo
> (`5511999999999@s.whatsapp.net`). Se voce passar so o numero, geralmente
> tambem funciona — depende da versao do node.

### Banco

O Postgres precisa ter o schema do Zaplytics aplicado. Rode uma vez:

```bash
psql "$DATABASE_URL" -f db/migrations/0001_init.sql
```

---

## Importar e ativar

1. Abra `https://n8n.escritoriowl.xyz`
2. **Workflows -> Import from File** -> escolha `00_all_in_one.json`
3. **Ative** o workflow (toggle no topo direito)
4. A URL publica fica:
   ```
   https://n8n.escritoriowl.xyz/webhook/zaplytics
   ```

## Apontar a Evolution para o webhook

Pelo painel da Evolution ou via curl:

```bash
curl -X POST https://evolution.escritoriowl.xyz/webhook/set/escritorio-wl \
  -H "apikey: $EVOLUTION_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "url": "https://n8n.escritoriowl.xyz/webhook/zaplytics",
    "enabled": true,
    "events": ["MESSAGES_UPSERT"]
  }'
```

Pronto. Quando uma mensagem chegar:

```
WhatsApp -> Evolution -> N8N (00_all_in_one) -> Postgres + IA + tasks
                                                      |
                                       Dashboard le via Zaplytics API
```

---

## O que o all-in-one faz, em detalhe

### Trigger 1: Webhook (cada mensagem nova)

```
[Webhook] -> [Extrai Dados (Code)] -> [IF Validar Mensagem]
                                          |
                                          +-- (false: grupo, fromMe, vazio) -> [Response ignored]
                                          |
                                          +-- (true) -> [Postgres upsert client]
                                                         -> [Postgres insert message]
                                                         -> [Postgres historico]
                                                         -> [Monta Prompt (Code)]
                                                         -> [Claude API (HTTP Request)]
                                                         -> [Parse JSON IA (Code)]
                                                         -> [Postgres salvar resumo]
                                                         -> [IF tem task?]
                                                              +-- true: [Postgres criar task] -> [Response ok]
                                                              +-- false: [Response ok]
```

### Trigger 2: Cron a cada 30 min (follow-up)

```
[Cron 30min] -> [Postgres aguardando >3h]
                  +-- [Postgres task de follow-up]
                  +-- [WhatsApp notificar dono via Evolution]
```

### Trigger 3: Cron 18h Seg-Sex (resumo do dia)

```
[Cron 18h] -> [Postgres agregar dia] -> [Monta Prompt (Code)]
                                          -> [Claude API]
                                          -> [Extrai texto]
                                          -> [WhatsApp resumo do dia (Evolution)]
                                          -> [Email resumo do dia]
```

---

## Opcao B — Modular (4 workflows)

Se preferir 1 workflow por responsabilidade, importe `01_*` ate `04_*.json`.
No modo modular, o workflow 01 faz **forward** do payload pra API do
Zaplytics (`{{ $env.ZAPLYTICS_API_URL }}/api/evolution/webhook`), que entao
processa e persiste. Os crons 02/03/04 falam direto com Postgres + Anthropic
+ Evolution.

Use esse modo se voce quer separar "captura" de "processamento" — facilita
debug, e a Zaplytics API fica responsavel pela parte pesada.
