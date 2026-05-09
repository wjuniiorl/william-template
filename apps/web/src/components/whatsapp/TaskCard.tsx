import type { Task } from "@/types/whatsapp";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { UrgencyBadge } from "./UrgencyBadge";
import { Clock, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";

function formatDue(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function TaskCard({ task }: { task: Task }) {
  const [done, setDone] = useState(task.status === "done");
  return (
    <Card className={cn("p-3 flex items-start gap-3 transition-opacity", done && "opacity-60")}>
      <Checkbox
        className="mt-1"
        checked={done}
        onCheckedChange={(v) => setDone(Boolean(v))}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <p className={cn("text-sm font-medium", done && "line-through")}>{task.title}</p>
          <UrgencyBadge level={task.priority} />
        </div>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{task.source}</p>
        <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
          <Link to={`/conversas?c=${task.clientId}`} className="inline-flex items-center gap-1 hover:text-primary">
            <MessageSquare className="h-3 w-3" /> {task.clientName}
          </Link>
          {task.dueAt && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> até {formatDue(task.dueAt)}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
