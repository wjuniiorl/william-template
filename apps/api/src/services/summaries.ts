import { query } from "../db/pool.js";
import type { AISummaryResult } from "../ai/anthropic.js";

export async function saveSummary(clientId: string, s: AISummaryResult) {
  await query(
    `insert into ai_summaries (client_id, resumo, palavras_chave, urgencia, sentimento, proxima_acao, task_text)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [
      clientId,
      s.resumo,
      JSON.stringify(s.palavras_chave),
      s.urgencia,
      s.sentimento,
      s.proxima_acao,
      s.task,
    ],
  );
}
