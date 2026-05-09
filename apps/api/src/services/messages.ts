import { query } from "../db/pool.js";

export interface MessageRow {
  id: string;
  client_id: string;
  direction: "in" | "out";
  body: string;
  timestamp: string;
  read: boolean;
  external_id: string | null;
}

export async function insertMessage(opts: {
  clientId: string;
  direction: "in" | "out";
  body: string;
  timestamp: Date;
  externalId?: string;
}) {
  const res = await query<MessageRow>(
    `insert into messages (client_id, direction, body, timestamp, read, external_id)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (external_id) do nothing
     returning *`,
    [
      opts.clientId,
      opts.direction,
      opts.body,
      opts.timestamp.toISOString(),
      opts.direction === "out",
      opts.externalId ?? null,
    ],
  );
  return res.rows[0] ?? null;
}

export async function listMessagesByClient(clientId: string, limit = 200) {
  const res = await query<MessageRow>(
    `select * from messages where client_id = $1 order by timestamp asc limit $2`,
    [clientId, limit],
  );
  return res.rows;
}
