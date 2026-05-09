import { Router } from "express";
import { z } from "zod";
import { storage } from "../storage/index.js";
import { hub } from "../realtime/hub.js";

export const tasksRouter = Router();

tasksRouter.get("/", async (_req, res) => {
  res.json({ data: await storage.tasks.list() });
});

const createSchema = z.object({
  clientId: z.string(),
  title: z.string().min(2),
  priority: z.enum(["high", "medium", "low", "none"]),
  source: z.string().optional(),
  dueAt: z.string().datetime().optional(),
});

tasksRouter.post("/", async (req, res) => {
  const body = createSchema.parse(req.body);
  const task = await storage.tasks.create({
    ...body,
    dueAt: body.dueAt ? new Date(body.dueAt) : undefined,
  });
  hub.broadcast({ type: "task.created", payload: task });
  res.status(201).json({ data: task });
});

const updateSchema = z.object({
  status: z.enum(["open", "doing", "done", "snoozed"]),
});

tasksRouter.patch("/:id", async (req, res) => {
  const body = updateSchema.parse(req.body);
  const task = await storage.tasks.updateStatus(req.params.id, body.status);
  if (!task) return res.status(404).json({ error: "not found" });
  hub.broadcast({ type: "task.updated", payload: task });
  res.json({ data: task });
});
