import type { Sentiment } from "@/types/whatsapp";
import { Smile, Meh, Frown, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const map: Record<Sentiment, { label: string; icon: typeof Smile; cls: string }> = {
  happy: { label: "Satisfeito", icon: Smile, cls: "sentiment-happy" },
  neutral: { label: "Neutro", icon: Meh, cls: "sentiment-neutral" },
  frustrated: { label: "Frustrado", icon: Frown, cls: "sentiment-frustrated" },
  angry: { label: "Irritado", icon: AlertTriangle, cls: "sentiment-angry" },
};

export function SentimentBadge({ sentiment, className }: { sentiment: Sentiment; className?: string }) {
  const { label, icon: Icon, cls } = map[sentiment];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium", cls, className)}>
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}
