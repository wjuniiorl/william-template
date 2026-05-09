import { config } from "../config.js";

export interface EvolutionMessage {
  key: { id: string; remoteJid: string; fromMe: boolean };
  pushName?: string;
  message?: { conversation?: string; extendedTextMessage?: { text?: string } };
  messageTimestamp: number;
}

export function extractText(m: EvolutionMessage): string {
  return (
    m.message?.conversation ??
    m.message?.extendedTextMessage?.text ??
    ""
  );
}

export function normalizePhone(remoteJid: string): string {
  return remoteJid.replace(/@.*$/, "");
}

export async function sendText(opts: { to: string; text: string }) {
  if (!config.evolution.baseUrl || !config.evolution.apiKey || !config.evolution.instance) {
    throw new Error("Evolution API not configured");
  }
  const url = `${config.evolution.baseUrl}/message/sendText/${config.evolution.instance}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      apikey: config.evolution.apiKey,
    },
    body: JSON.stringify({
      number: opts.to,
      text: opts.text,
    }),
  });
  if (!res.ok) throw new Error(`Evolution sendText failed: ${res.status}`);
  return res.json();
}
