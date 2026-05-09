import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ClientAvatar } from "@/components/whatsapp/Avatar";
import { TagPill } from "@/components/whatsapp/TagPill";
import { UrgencyBadge } from "@/components/whatsapp/UrgencyBadge";
import { SentimentBadge } from "@/components/whatsapp/SentimentBadge";
import { mockClients, messagesByClient } from "@/data/mock";
import { Search, Send, Sparkles, Phone, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Conversas() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("c") ?? mockClients[0].id;
  const [activeId, setActiveId] = useState(initial);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState("");

  const active = mockClients.find((c) => c.id === activeId)!;
  const msgs = messagesByClient(activeId);

  const filtered = useMemo(
    () =>
      mockClients
        .filter((c) =>
          q ? `${c.name} ${c.phone} ${c.ai.resumo}`.toLowerCase().includes(q.toLowerCase()) : true,
        )
        .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt)),
    [q],
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_320px] gap-4 h-[calc(100vh-7rem)]">
      <Card className="p-2 flex flex-col min-h-0">
        <div className="relative p-2">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar conversa..."
            className="pl-8"
          />
        </div>
        <div className="flex-1 overflow-auto scrollbar-thin">
          {filtered.map((c) => {
            const isActive = c.id === activeId;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveId(c.id);
                  setParams({ c: c.id });
                }}
                className={cn(
                  "w-full text-left flex items-start gap-2 px-2 py-2 rounded-lg hover:bg-accent/50 transition-colors",
                  isActive && "bg-accent/70",
                )}
              >
                <ClientAvatar name={c.name} hue={c.avatarHue} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{c.name}</p>
                    {c.unreadCount > 0 && (
                      <span className="ml-auto inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                        {c.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{c.ai.resumo}</p>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card className="flex flex-col min-h-0">
        <div className="px-4 py-3 border-b border-border/60 flex items-center gap-3">
          <ClientAvatar name={active.name} hue={active.avatarHue} size={40} />
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold">{active.name}</h2>
            <p className="text-xs text-muted-foreground">{active.phone}</p>
          </div>
          <Button variant="ghost" size="icon">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-2 scrollbar-thin">
          {msgs.map((m) => (
            <div
              key={m.id}
              className={cn(
                "max-w-[75%] rounded-2xl px-3 py-2 text-sm",
                m.direction === "in"
                  ? "bg-card border border-border/70 mr-auto rounded-bl-sm"
                  : "bg-primary/15 text-foreground border border-primary/20 ml-auto rounded-br-sm",
              )}
            >
              <p>{m.body}</p>
              <p className="text-[10px] text-muted-foreground mt-1 text-right font-mono">
                {new Date(m.timestamp).toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-border/60 p-3">
          <Card className="p-3 mb-2 border-primary/30 bg-primary/5">
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-primary mt-0.5" />
              <div className="text-sm flex-1">
                <p className="text-xs font-medium text-primary mb-1">Resposta sugerida pela IA</p>
                <p className="text-foreground/90">
                  {active.ai.proximaAcao}
                </p>
              </div>
              <Button size="sm" variant="secondary">Usar</Button>
            </div>
          </Card>
          <div className="flex gap-2">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escreva sua resposta..."
            />
            <Button>
              <Send className="h-4 w-4 mr-1.5" /> Enviar
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-4 overflow-auto scrollbar-thin">
        <h3 className="text-sm font-semibold mb-3">Análise IA</h3>
        <div className="space-y-3 text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Resumo</p>
            <p className="mt-1">{active.ai.resumo}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Palavras-chave</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {active.ai.palavrasChave.map((k) => (
                <span
                  key={k}
                  className="text-[11px] rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <UrgencyBadge level={active.ai.urgencia} />
            <SentimentBadge sentiment={active.ai.sentimento} />
            {active.tags.map((t) => (
              <TagPill key={t} tag={t} />
            ))}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Próxima ação</p>
            <p className="mt-1">{active.ai.proximaAcao}</p>
          </div>
          {active.ai.task && (
            <div>
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Task gerada</p>
              <p className="mt-1 text-primary">{active.ai.task}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
