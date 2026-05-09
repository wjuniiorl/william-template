import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";

export type RealtimeEvent =
  | { type: "message.received"; payload: unknown }
  | { type: "message.sent"; payload: unknown }
  | { type: "client.updated"; payload: unknown }
  | { type: "task.created"; payload: unknown }
  | { type: "task.updated"; payload: unknown }
  | { type: "ai.summary"; payload: unknown }
  | { type: "ai.insight"; payload: unknown };

class Hub {
  private wss?: WebSocketServer;
  private clients = new Set<WebSocket>();

  attach(server: Server) {
    this.wss = new WebSocketServer({ server, path: "/ws" });
    this.wss.on("connection", (ws) => {
      this.clients.add(ws);
      ws.send(JSON.stringify({ type: "hello", payload: { ts: Date.now() } }));
      ws.on("close", () => this.clients.delete(ws));
    });
  }

  broadcast(event: RealtimeEvent) {
    const data = JSON.stringify(event);
    for (const ws of this.clients) {
      if (ws.readyState === ws.OPEN) ws.send(data);
    }
  }
}

export const hub = new Hub();
