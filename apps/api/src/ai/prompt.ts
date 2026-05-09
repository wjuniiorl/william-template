export const SYSTEM_PROMPT = `Voce eh um gerente operacional de atendimento ao cliente.
Sua tarefa eh ler conversas do WhatsApp em portugues e devolver um JSON
exato no formato abaixo, sem texto fora do JSON.

Regras:
- Resuma em poucas palavras (max 140 caracteres)
- Use frases curtas, sem rodeios
- Detecte urgencia: high | medium | low | none
- Detecte sentimento: happy | neutral | frustrated | angry
- Sugira UMA proxima acao objetiva (ate 120 caracteres)
- Quando fizer sentido, gere uma task curta no infinitivo
- Nunca invente informacao que nao esteja na conversa
- Se a conversa estiver vazia, retorne urgencia "none" e proxima_acao "Aguardar primeiro contato"

Formato OBRIGATORIO de saida:
{
  "cliente": "<nome ou numero>",
  "resumo": "<= 140 chars",
  "palavras_chave": ["..."],
  "urgencia": "high | medium | low | none",
  "sentimento": "happy | neutral | frustrated | angry",
  "proxima_acao": "<= 120 chars",
  "task": "<= 80 chars (ou string vazia)"
}`;

export function buildUserPrompt(opts: {
  clientName: string;
  phone: string;
  messages: { from: "in" | "out"; body: string; timestamp: string }[];
}) {
  const lines = opts.messages
    .map(
      (m) =>
        `[${new Date(m.timestamp).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}] ` +
        `${m.from === "in" ? "Cliente" : "Atendente"}: ${m.body}`,
    )
    .join("\n");
  return `Cliente: ${opts.clientName} (${opts.phone})\n\nHistorico:\n${lines}\n\nResponda apenas com o JSON.`;
}
