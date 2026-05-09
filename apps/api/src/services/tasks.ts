import { query } from "../db/pool.js";

export interface TaskRow {
  id: string;
  client_id: string;
  title: string;
  priority: "high" | "medium" | "low" | "none";
  status: "open" | "doing" | "done" | "snoozed";
  due_at: string | null;
  source: string | null;
  created_at: string;
}

export async function createTask(opts: {
  clientId: string;
  title: string;
  priority: TaskRow["priority"];
  source?: string;
  dueAt?: Date;
}) {
  const res = await query<TaskRow>(
    `insert into tasks (client_id, title, priority, source, due_at)
     values ($1, $2, $3, $4, $5) returning *`,
    [opts.clientId, opts.title, opts.priority, opts.source ?? null, opts.dueAt ?? null],
  );
  return res.rows[0];
}

export async function listTasks() {
  const res = await query<TaskRow>(`select * from tasks order by created_at desc`);
  return res.rows;
}

export async function updateTaskStatus(id: string, status: TaskRow["status"]) {
  const res = await query<TaskRow>(
    `update tasks set status = $2, updated_at = now() where id = $1 returning *`,
    [id, status],
  );
  return res.rows[0] ?? null;
}
