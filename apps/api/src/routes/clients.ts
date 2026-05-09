import { Router } from "express";
import { listClients } from "../services/clients.js";
import { listMessagesByClient } from "../services/messages.js";

export const clientsRouter = Router();

clientsRouter.get("/", async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  const list = await listClients({ status });
  res.json({ data: list });
});

clientsRouter.get("/:id/messages", async (req, res) => {
  const data = await listMessagesByClient(req.params.id);
  res.json({ data });
});
