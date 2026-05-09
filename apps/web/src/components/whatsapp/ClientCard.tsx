import type { Client } from "@/types/whatsapp";
import { Card } from "@/components/ui/card";
import { ClientAvatar } from "./Avatar";
import { TagPill } from "./TagPill";
import { UrgencyBadge } from "./UrgencyBadge";
import { SentimentBadge } from "./SentimentBadge";
import { Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function formatWait(min: number) {
  if (min === 0) return "no fluxo";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function ClientCard({ client }: { client: Client }) {
  return (
    <Card className="p-4 hover:bg-card/95 transition-colors group">
      <div className="flex gap-3">
        <ClientAvatar name={client.name} hue={client.avatarHue} size={44} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold truncate">{client.name}</h3>
            {client.unreadCount > 0 && (
              <span className="ml-auto inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                {client.unreadCount}
              </span>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground">{client.phone}</p>
          <p className="text-xs text-foreground/90 mt-2 line-clamp-2">{client.ai.resumo}</p>

          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <UrgencyBadge level={client.ai.urgencia} />
            <SentimentBadge sentiment={client.ai.sentimento} />
            {client.tags.map((t) => (
              <TagPill key={t} tag={t} />
            ))}
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/60">
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Clock className="h-3 w-3" />
              {client.waitingMinutes > 0 ? `aguardando ${formatWait(client.waitingMinutes)}` : "em dia"}
            </span>
            <Link
              to={`/conversas?c=${client.id}`}
              className="text-[11px] text-primary inline-flex items-center gap-1 group-hover:underline"
            >
              abrir conversa <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
