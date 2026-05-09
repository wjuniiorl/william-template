import { Router } from "express";
import { query } from "../db/pool.js";

export const insightsRouter = Router();

insightsRouter.get("/kpis", async (_req, res) => {
  const r = await query<{
    total_messages: number;
    unread: number;
    waiting_clients: number;
    pending_tasks: number;
    high_priority: number;
    avg_response_minutes: number;
  }>(`select * from v_kpis_today`);
  res.json({ data: r.rows[0] ?? null });
});

insightsRouter.get("/timeline", async (_req, res) => {
  const r = await query(`
    select s.id,
           to_char(s.created_at, 'HH24:MI')          as time,
           c.id                                       as client_id,
           c.name                                     as client_name,
           s.resumo                                   as summary,
           s.urgencia                                 as urgency
    from ai_summaries s
    join clients c on c.id = s.client_id
    where s.created_at >= now()::date
    order by s.created_at
  `);
  res.json({ data: r.rows });
});

insightsRouter.get("/ai", async (_req, res) => {
  const top = await query<{ label: string; count: number }>(`
    select tag as label, count(*)::int as count
    from client_tags
    group by tag order by count desc limit 5
  `);
  res.json({
    data: {
      topSubjects: top.rows,
      mostUrgent: [],
      angryClients: [],
      salesOpportunities: [],
      forgottenMessages: [],
      importantFollowUps: [],
    },
  });
});
