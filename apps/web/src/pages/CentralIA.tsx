import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/whatsapp/SectionHeader";
import { ClientCard } from "@/components/whatsapp/ClientCard";
import { mockClients, mockInsights } from "@/data/mock";
import {
  Flame,
  AlertTriangle,
  TrendingUp,
  EyeOff,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const sections = [
  { key: "mostUrgent", title: "Clientes mais urgentes", icon: Flame, tone: "destructive" },
  { key: "angryClients", title: "Clientes irritados", icon: AlertTriangle, tone: "destructive" },
  { key: "salesOpportunities", title: "Oportunidades de venda", icon: TrendingUp, tone: "success" },
  { key: "forgottenMessages", title: "Mensagens esquecidas", icon: EyeOff, tone: "warning" },
  { key: "importantFollowUps", title: "Follow-ups importantes", icon: RotateCcw, tone: "info" },
] as const;

const toneClass = {
  destructive: "border-destructive/30 bg-destructive/5 text-destructive",
  success: "border-success/30 bg-success/5 text-success",
  warning: "border-warning/30 bg-warning/5 text-warning",
  info: "border-info/30 bg-info/5 text-info",
};

export default function CentralIA() {
  const [q, setQ] = useState("");

  const getClients = (ids: string[]) =>
    ids.map((id) => mockClients.find((c) => c.id === id)).filter(Boolean);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">Central IA</p>
        <h1 className="text-3xl font-bold tracking-tight">
          Sua IA olhou tudo. Aqui está o que importa.
        </h1>
        <p className="text-sm text-muted-foreground">
          Insights gerados a partir de todas as conversas das últimas 24h.
        </p>
      </header>

      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Pergunte à IA</h3>
        </div>
        <div className="flex gap-2 mt-3">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ex.: 'qual cliente está esperando há mais tempo?'"
          />
          <Button>Perguntar</Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            "Quem é prioridade hoje?",
            "Resumo dos clientes irritados",
            "Quais vendas posso fechar essa semana?",
            "Mensagens esquecidas há mais de 4h",
          ].map((s) => (
            <Button key={s} size="sm" variant="secondary" onClick={() => setQ(s)}>
              {s}
            </Button>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => {
          const ids = mockInsights[s.key] as string[];
          const clients = getClients(ids);
          return (
            <Card key={s.key} className="p-4">
              <SectionHeader
                title={s.title}
                subtitle={`${clients.length} ${clients.length === 1 ? "cliente" : "clientes"}`}
                right={
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] border ${toneClass[s.tone]}`}
                  >
                    <s.icon className="h-3 w-3" /> IA
                  </span>
                }
              />
              <div className="space-y-3">
                {clients.length === 0 && (
                  <p className="text-xs text-muted-foreground py-3">Nenhum no momento.</p>
                )}
                {clients.map((c) => c && <ClientCard key={c.id} client={c} />)}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
