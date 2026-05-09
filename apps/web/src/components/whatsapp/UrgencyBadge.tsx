import type { Urgency } from "@/types/whatsapp";
import { cn } from "@/lib/utils";

const labels: Record<Urgency, string> = {
  high: "Alta",
  medium: "Média",
  low: "Baixa",
  none: "—",
};

export function UrgencyBadge({ level, className }: { level: Urgency; className?: string }) {
  const cls =
    level === "high"
      ? "urgency-high"
      : level === "medium"
        ? "urgency-medium"
        : level === "low"
          ? "urgency-low"
          : "urgency-none";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
        cls,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", level === "high" ? "bg-destructive pulse-dot" : "bg-current")} />
      {labels[level]}
    </span>
  );
}
