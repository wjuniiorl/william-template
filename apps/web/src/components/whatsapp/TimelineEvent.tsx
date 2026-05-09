import type { TimelineEntry } from "@/types/whatsapp";
import { TagPill } from "./TagPill";
import { UrgencyBadge } from "./UrgencyBadge";
import { Link } from "react-router-dom";

export function TimelineEvent({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="relative pl-10 pb-5 last:pb-0">
      <span className="absolute left-3 top-1.5 h-2 w-2 rounded-full bg-primary ring-4 ring-primary/15" />
      <span className="absolute left-[15px] top-4 bottom-0 w-px bg-border/70" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-muted-foreground font-mono">{entry.time}</p>
          <Link to={`/conversas?c=${entry.clientId}`} className="text-sm font-medium hover:text-primary">
            {entry.clientName}
          </Link>
          <p className="text-sm text-foreground/90">{entry.summary}</p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            {entry.tags.map((t) => (
              <TagPill key={t} tag={t} />
            ))}
          </div>
        </div>
        <UrgencyBadge level={entry.urgency} />
      </div>
    </div>
  );
}
