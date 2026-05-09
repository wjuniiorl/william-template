import { Router } from "express";
import { storage } from "../storage/index.js";

export const clientsRouter = Router();

clientsRouter.get("/", async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  res.json({ data: await storage.clients.list({ status }) });
});

clientsRouter.get("/:id/messages", async (req, res) => {
  res.json({ data: await storage.messages.listByClient(req.params.id) });
});
