import Anthropic from "@anthropic-ai/sdk";
import { config } from "../config.js";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt.js";

export interface AISummaryResult {
  cliente: string;
  resumo: string;
  palavras_chave: string[];
  urgencia: "high" | "medium" | "low" | "none";
  sentimento: "happy" | "neutral" | "frustrated" | "angry";
  proxima_acao: string;
  task: string;
}

const client = config.anthropic.apiKey
  ? new Anthropic({ apiKey: config.anthropic.apiKey })
  : null;

export async function summarizeConversation(opts: {
  clientName: string;
  phone: string;
  messages: { from: "in" | "out"; body: string; timestamp: string }[];
}): Promise<AISummaryResult> {
  if (!client) {
    return {
      cliente: opts.clientName,
      resumo: "(IA desativada — configure ANTHROPIC_API_KEY)",
      palavras_chave: [],
      urgencia: "none",
      sentimento: "neutral",
      proxima_acao: "Configurar chave da IA",
      task: "",
    };
  }

  const response = await client.messages.create({
    model: config.anthropic.model,
    max_tokens: 600,
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [
      {
        role: "user",
        content: buildUserPrompt(opts),
      },
    ],
  });

  const text =
    response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim() || "{}";

  const json = extractJson(text);
  return JSON.parse(json) as AISummaryResult;
}

function extractJson(text: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) return "{}";
  return text.slice(start, end + 1);
}
