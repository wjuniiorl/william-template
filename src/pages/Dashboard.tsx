import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  dashboardStats, hourlyFlow, accessLogs, tickets, credentials,
  accessTypeLabels, sectors, accessTypeColors
} from "@/data/mockData";
import {
  Ticket, Users, DoorOpen, ShieldAlert, TrendingUp, Activity
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

const stats = [
  { label: "Ingressos Vendidos", value: dashboardStats.totalIngressos, icon: Ticket, color: "text-chart-1" },
  { label: "Acessos Hoje", value: dashboardStats.acessosHoje, icon: DoorOpen, color: "text-chart-2" },
  { label: "Tentativas Negadas", value: dashboardStats.tentativasNegadas, icon: ShieldAlert, color: "text-chart-5" },
  { label: "Credenciais Ativas", value: credentials.filter(c => c.status === "ativo").length, icon: Users, color: "text-chart-4" },
  { label: "Ocupação", value: `${Math.round(dashboardStats.ocupacaoTotal / dashboardStats.capacidadeTotal * 100)}%`, icon: TrendingUp, color: "text-chart-3" },
  { label: "Total Credenciais", value: dashboardStats.totalCredenciais, icon: Activity, color: "text-chart-1" },
];

const typeDistribution = (["pista", "camarote", "backstage", "vip", "expositores"] as const).map(t => ({
  name: accessTypeLabels[t],
  value: tickets.filter(tk => tk.tipoAcesso === t).length + credentials.filter(c => c.tipoAcesso === t).length,
}));

const PIE_COLORS = ["hsl(220,70%,50%)", "hsl(280,65%,60%)", "hsl(0,72%,51%)", "hsl(38,92%,50%)", "hsl(142,71%,45%)"];

const recentAlerts = accessLogs
  .filter(l => l.resultado === "negado")
  .slice(-5)
  .reverse();

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Visão geral do evento em tempo real</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map(s => (
          <Card key={s.label} className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Fluxo de Entrada por Hora</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={hourlyFlow}>
                <defs>
                  <linearGradient id="colorEntradas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(220,70%,50%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(220,70%,50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="hora" className="text-xs" tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(220,25%,10%)", border: "1px solid hsl(220,20%,18%)", borderRadius: 8, color: "#fff" }} />
                <Area type="monotone" dataKey="entradas" stroke="hsl(220,70%,50%)" fill="url(#colorEntradas)" strokeWidth={2} />
                <Area type="monotone" dataKey="negados" stroke="hsl(0,72%,51%)" fill="hsl(0,72%,51%)" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Por Tipo de Acesso</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={typeDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {typeDistribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(220,25%,10%)", border: "1px solid hsl(220,20%,18%)", borderRadius: 8, color: "#fff" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-2 justify-center">
              {typeDistribution.map((t, i) => (
                <span key={t.name} className="text-xs flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  {t.name}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ocupação por Setor</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={sectors} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis type="number" tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <YAxis dataKey="nome" type="category" width={120} tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(220,25%,10%)", border: "1px solid hsl(220,20%,18%)", borderRadius: 8, color: "#fff" }} />
                <Bar dataKey="ocupacaoAtual" fill="hsl(220,70%,50%)" radius={[0, 4, 4, 0]} name="Ocupação" />
                <Bar dataKey="capacidade" fill="hsl(220,15%,30%)" radius={[0, 4, 4, 0]} name="Capacidade" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-destructive" />
              Alertas Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.map(a => (
                <div key={a.id} className="flex items-center gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/10">
                  <img src={a.foto} alt="" className="h-8 w-8 rounded-full bg-muted" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{a.nome}</p>
                    <p className="text-xs text-muted-foreground">
                      Tentou acessar <span className="font-medium">{a.setorTentado}</span> • {new Date(a.horario).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <Badge variant="destructive" className="text-[10px] shrink-0">Negado</Badge>
                </div>
              ))}
              {recentAlerts.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">Nenhum alerta recente</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
