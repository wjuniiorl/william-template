import { Router, type Request, type Response } from "express";
import { config } from "../config.js";
import { extractText, normalizePhone, type EvolutionMessage } from "../evolution/client.js";
import { upsertClientByPhone } from "../services/clients.js";
import { insertMessage, listMessagesByClient } from "../services/messages.js";
import { summarizeConversation } from "../ai/anthropic.js";
import { saveSummary } from "../services/summaries.js";
import { hub } from "../realtime/hub.js";
import { createTask } from "../services/tasks.js";

export const evolutionRouter = Router();

evolutionRouter.post("/webhook", async (req: Request, res: Response) => {
  const token = req.header("x-webhook-token");
  if (token !== config.evolution.webhookToken) {
    return res.status(401).json({ error: "invalid token" });
  }

  const event = req.body as { event?: string; data?: EvolutionMessage };

  if (event.event !== "messages.upsert" || !event.data) {
    return res.json({ ok: true, ignored: true });
  }

  const m = event.data;
  const phone = normalizePhone(m.key.remoteJid);
  const body = extractText(m);
  if (!body) return res.json({ ok: true, empty: true });

  const client = await upsertClientByPhone(phone, m.pushName ?? phone);
  const msg = await insertMessage({
    clientId: client.id,
    direction: m.key.fromMe ? "out" : "in",
    body,
    timestamp: new Date(m.messageTimestamp * 1000),
    externalId: m.key.id,
  });

  if (msg) {
    hub.broadcast({ type: "message.received", payload: msg });
  }

  // fire-and-forget AI summary on every inbound message
  if (!m.key.fromMe) {
    void runSummary(client.id, client.name, phone);
  }

  res.json({ ok: true });
});

async function runSummary(clientId: string, name: string, phone: string) {
  try {
    const messages = await listMessagesByClient(clientId, 50);
    const summary = await summarizeConversation({
      clientName: name,
      phone,
      messages: messages.map((m) => ({
        from: m.direction,
        body: m.body,
        timestamp: m.timestamp,
      })),
    });
    await saveSummary(clientId, summary);
    hub.broadcast({ type: "ai.summary", payload: { clientId, summary } });

    if (summary.task && summary.task.trim().length > 0) {
      const task = await createTask({
        clientId,
        title: summary.task,
        priority: summary.urgencia,
        source: summary.resumo,
      });
      hub.broadcast({ type: "task.created", payload: task });
    }
  } catch (err) {
    console.error("[ai] summary failed", err);
  }
}
