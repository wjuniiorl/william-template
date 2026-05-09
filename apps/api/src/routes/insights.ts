import { Router } from "express";
import { storage } from "../storage/index.js";

export const insightsRouter = Router();

insightsRouter.get("/kpis", async (_req, res) => {
  res.json({ data: await storage.insights.kpis() });
});

insightsRouter.get("/timeline", async (_req, res) => {
  res.json({ data: await storage.insights.timeline() });
});

insightsRouter.get("/ai", async (_req, res) => {
  res.json({ data: await storage.insights.ai() });
});
