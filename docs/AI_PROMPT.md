# Prompt da IA — analise de conversa

A IA opera como um **gerente operacional de atendimento**. Ela le todo o
historico recente e devolve um JSON estrito, **sem** texto fora do JSON.

## System prompt (resumido)

```
Voce eh um gerente operacional de atendimento ao cliente.
- Resuma em poucas palavras (max 140 caracteres)
- Detecte urgencia: high | medium | low | none
- Detecte sentimento: happy | neutral | frustrated | angry
- Sugira UMA proxima acao objetiva (ate 120 caracteres)
- Quando fizer sentido, gere uma task curta no infinitivo
- Nunca invente informacao
- Responda apenas com o JSON
```

## Formato obrigatorio de saida

```json
{
  "cliente": "Joao Silva",
  "resumo": "Pediu orcamento de reforma e quer financiamento ate amanha",
  "palavras_chave": ["orcamento", "reforma", "financiamento", "urgente"],
  "urgencia": "high",
  "sentimento": "neutral",
  "proxima_acao": "Enviar 3 opcoes de financiamento ainda hoje",
  "task": "Enviar proposta de reforma para Joao Silva"
}
```

## Boas praticas

- **Use prompt caching** para o system (`cache_control: { type: "ephemeral" }`).
  O system mudou pouco, entao 90% dos tokens entram no cache.
- **Use o modelo certo para o trabalho**:
  - `claude-haiku-4-5` para resumo individual de mensagens (volume alto)
  - `claude-sonnet-4-6` para resumo final do dia (qualidade > custo)
- **Valide o JSON** com `zod` antes de persistir.
- **Faca fallback** quando a IA falhar: marque a sumarizacao como pendente
  e tente de novo no proximo ciclo (cron de 5 min).

## Implementacao de referencia

Veja `apps/api/src/ai/anthropic.ts` e `apps/api/src/ai/prompt.ts`.

## Exemplos reais

Entrada:
```
[09:30] Cliente: Recebi cobranca duplicada do boleto, isso eh abusivo
[10:40] Cliente: Quero a 2a via agora!
```

Saida esperada:
```json
{
  "cliente": "Maria Souza",
  "resumo": "Cobranca duplicada, exige 2a via imediatamente",
  "palavras_chave": ["boleto", "duplicado", "2a via"],
  "urgencia": "high",
  "sentimento": "angry",
  "proxima_acao": "Enviar 2a via com novo vencimento e pedir desculpas",
  "task": "Enviar 2a via do boleto para Maria Souza"
}
```
