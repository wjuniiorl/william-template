import { query } from "../db/pool.js";

export interface ClientRow {
  id: string;
  name: string;
  phone: string;
  avatar_hue: number;
  last_message_at: string;
  unread_count: number;
  waiting_minutes: number;
  status: string;
  tags: string[];
}

export async function upsertClientByPhone(phone: string, name: string) {
  const hue = Math.abs(hash(phone)) % 360;
  const res = await query<ClientRow>(
    `insert into clients (phone, name, avatar_hue)
     values ($1, $2, $3)
     on conflict (phone) do update set name = excluded.name
     returning *`,
    [phone, name || phone, hue],
  );
  return res.rows[0];
}

export async function listClients(filter?: { status?: string }) {
  if (filter?.status) {
    return (
      await query<ClientRow>(
        `select * from v_clients_with_stats where status = $1 order by waiting_minutes desc`,
        [filter.status],
      )
    ).rows;
  }
  return (
    await query<ClientRow>(
      `select * from v_clients_with_stats order by waiting_minutes desc`,
    )
  ).rows;
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return h;
}
