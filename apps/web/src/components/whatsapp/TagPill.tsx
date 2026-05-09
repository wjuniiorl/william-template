import type { AutoTag } from "@/types/whatsapp";
import { cn } from "@/lib/utils";

const labels: Record<AutoTag, string> = {
  venda: "venda",
  suporte: "suporte",
  cobranca: "cobrança",
  urgente: "urgente",
  retorno: "retorno",
  financeiro: "financeiro",
};

const cls: Record<AutoTag, string> = {
  venda: "tag-venda",
  suporte: "tag-suporte",
  cobranca: "tag-cobranca",
  urgente: "tag-urgente",
  retorno: "tag-retorno",
  financeiro: "tag-financeiro",
};

export function TagPill({ tag, className }: { tag: AutoTag; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] uppercase tracking-wide",
        cls[tag],
        className,
      )}
    >
      {labels[tag]}
    </span>
  );
}
