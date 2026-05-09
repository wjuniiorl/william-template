import { KpiCard } from "@/components/whatsapp/KpiCard";
import { SectionHeader } from "@/components/whatsapp/SectionHeader";
import { TimelineEvent } from "@/components/whatsapp/TimelineEvent";
import { ClientCard } from "@/components/whatsapp/ClientCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageCircle,
  EyeOff,
  Hourglass,
  ListTodo,
  AlertTriangle,
  Timer,
  Sparkles,
  Flame,
  ArrowRight,
} from "lucide-react";
import {
  mockClients,
  mockKpis,
  mockTimeline,
  mockInsights,
  responseTimeSeries,
  messageVolumeSeries,
} from "@/data/mock";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Link } from "react-router-dom";
import { useAppStore } from "@/lib/store";

export default function Home() {
  const correria = useAppStore((s) => s.correria);
  const focusClients = mockClients
    .filter((c) =>
      correria
        ? c.ai.urgencia === "high" || c.unreadCount > 0
        : c.unreadCount > 0,
    )
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Bom dia, William 👋
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Seu dia, em uma olhada.
          </h1>
          <p className="text-sm text-muted-foreground">
            {mockKpis.unread} mensagens não lidas · {mockKpis.highPriority} prioridades altas
          </p>
        </div>
        {correria && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
            <Flame className="h-4 w-4" /> Modo correria ativo — só urgências e pendências.
          </div>
        )}
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard
          title="Mensagens hoje"
          value={mockKpis.totalMessages}
          icon={MessageCircle}
          trend={{ delta: 12, label: "vs. ontem" }}
        />
        <KpiCard
          title="Não lidas"
          value={mockKpis.unread}
          icon={EyeOff}
          tone="warning"
          hint="precisam de leitura"
        />
        <KpiCard
          title="Aguardando resposta"
          value={mockKpis.waitingClients}
          icon={Hourglass}
          tone="danger"
          hint="clientes esperando"
        />
        <KpiCard
          title="Tarefas pendentes"
          value={mockKpis.pendingTasks}
          icon={ListTodo}
        />
        <KpiCard
          title="Prioridade alta"
          value={mockKpis.highPriority}
          icon={AlertTriangle}
          tone="danger"
        />
        <KpiCard
          title="Tempo médio"
          value={`${mockKpis.avgResponseMinutes}m`}
          icon={Timer}
          hint="resposta hoje"
          trend={{ delta: -8, label: "vs. ontem" }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <SectionHeader
            title="Volume de mensagens"
            subtitle="Entrada vs. saída por hora"
          />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={messageVolumeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="in" fill="hsl(var(--chart-1))" radius={[6, 6, 0, 0]} name="Recebidas" />
                <Bar dataKey="out" fill="hsl(var(--chart-2))" radius={[6, 6, 0, 0]} name="Enviadas" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <SectionHeader title="Tempo médio de resposta" subtitle="em minutos" />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={responseTimeSeries}>
                <defs>
                  <linearGradient id="resp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="min" stroke="hsl(var(--chart-3))" fill="url(#resp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <SectionHeader
            title="Foco agora"
            subtitle={correria ? "filtrado para urgências" : "clientes com mensagens não lidas"}
            right={
              <Button asChild size="sm" variant="ghost">
                <Link to="/clientes">
                  Ver todos <ArrowRight className="h-3 w-3 ml-1" />
                </Link>
              </Button>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {focusClients.map((c) => (
              <ClientCard key={c.id} client={c} />
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <SectionHeader
            title="Linha do tempo"
            subtitle="resumido pela IA"
            right={
              <Button asChild size="sm" variant="ghost">
                <Link to="/resumo">
                  Abrir <ArrowRight className="h-3 w-3 ml-1" />
                </Link>
              </Button>
            }
          />
          <div className="-mt-2">
            {mockTimeline.slice(0, 5).map((e) => (
              <TimelineEvent key={e.id} entry={e} />
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-4 border-primary/30 bg-gradient-to-br from-primary/5 to-card">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-lg bg-primary/15 border border-primary/30 grid place-items-center">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Insight da IA</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              Hoje você tem <span className="text-foreground font-medium">{mockInsights.angryClients.length} clientes irritados</span>{" "}
              e <span className="text-foreground font-medium">{mockInsights.salesOpportunities.length} oportunidades de venda</span>{" "}
              esperando retorno. Recomendo começar por{" "}
              <span className="text-primary font-medium">Rodrigo Mendes</span> (SLA estourando).
            </p>
            <div className="mt-2">
              <Button asChild size="sm" variant="secondary">
                <Link to="/ia">
                  Ver Central IA <ArrowRight className="h-3 w-3 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
