import express from "express";
import cors from "cors";
import http from "http";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { config } from "./config.js";
import { evolutionRouter } from "./routes/evolution.js";
import { clientsRouter } from "./routes/clients.js";
import { tasksRouter } from "./routes/tasks.js";
import { insightsRouter } from "./routes/insights.js";
import { hub } from "./realtime/hub.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true, ts: Date.now() }));
app.use("/api/evolution", evolutionRouter);
app.use("/api/clients", clientsRouter);
app.use("/api/tasks", tasksRouter);
app.use("/api/insights", insightsRouter);

// Em producao, servimos a SPA buildada (apps/web/dist).
// O caminho eh resolvido a partir do dist/ do api: ../../web/dist
const here = path.dirname(fileURLToPath(import.meta.url));
const webDist =
  process.env.WEB_DIST ?? path.resolve(here, "..", "..", "web", "dist");

if (fs.existsSync(webDist)) {
  app.use(express.static(webDist, { index: false, maxAge: "1h" }));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/ws")) return next();
    res.sendFile(path.join(webDist, "index.html"));
  });
  console.log(`[web] serving SPA from ${webDist}`);
} else {
  console.log(`[web] SPA not found at ${webDist} (dev mode)`);
}

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[api] error", err);
  res.status(500).json({ error: "internal_error" });
});

const server = http.createServer(app);
hub.attach(server);

server.listen(config.port, () => {
  console.log(`[api] listening on http://localhost:${config.port}`);
  console.log(`[ws]  listening on ws://localhost:${config.port}/ws`);
});
