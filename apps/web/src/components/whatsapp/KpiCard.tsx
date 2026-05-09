import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  hint?: string;
  trend?: { delta: number; label: string };
  tone?: "default" | "danger" | "warning" | "success";
}

const toneClasses: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  default: "from-card to-card",
  danger: "from-destructive/10 to-card",
  warning: "from-warning/10 to-card",
  success: "from-success/10 to-card",
};

const iconTone: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  default: "bg-primary/10 text-primary border-primary/30",
  danger: "bg-destructive/10 text-destructive border-destructive/30",
  warning: "bg-warning/10 text-warning border-warning/30",
  success: "bg-success/10 text-success border-success/30",
};

export function KpiCard({ title, value, icon: Icon, hint, trend, tone = "default" }: KpiCardProps) {
  const positive = (trend?.delta ?? 0) >= 0;
  return (
    <Card className={cn("p-4 bg-gradient-to-br border-border/60", toneClasses[tone])}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {hint && <p className="text-xs text-muted-foreground mt-0.5">{hint}</p>}
        </div>
        <div className={cn("h-9 w-9 grid place-items-center rounded-lg border", iconTone[tone])}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1 text-xs">
          {positive ? (
            <ArrowUpRight className="h-3 w-3 text-success" />
          ) : (
            <ArrowDownRight className="h-3 w-3 text-destructive" />
          )}
          <span className={positive ? "text-success" : "text-destructive"}>
            {positive ? "+" : ""}
            {trend.delta}%
          </span>
          <span className="text-muted-foreground">{trend.label}</span>
        </div>
      )}
    </Card>
  );
}
