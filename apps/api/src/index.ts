import express from "express";
import cors from "cors";
import http from "http";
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
