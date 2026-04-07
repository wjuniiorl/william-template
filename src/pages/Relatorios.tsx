import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { accessLogs, sectors, hourlyFlow, accessTypeLabels } from "@/data/mockData";
import { Download, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const accessBySetor = sectors.map(s => ({
  setor: s.nome,
  acessos: accessLogs.filter(l => l.setorTentado === s.nome && l.resultado === "liberado").length,
  negados: accessLogs.filter(l => l.setorTentado === s.nome && l.resultado === "negado").length,
}));

const salesByType = (["pista", "camarote", "backstage", "vip", "expositores"] as const).map(t => ({
  tipo: accessTypeLabels[t],
  vendas: Math.floor(50 + Math.random() * 200),
  receita: Math.floor(5000 + Math.random() * 50000),
}));

export default function Relatorios() {
  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground text-sm">Analytics e exportações</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="h-4 w-4 mr-1" /> CSV</Button>
          <Button variant="outline"><FileText className="h-4 w-4 mr-1" /> PDF</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Acessos por Setor</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={accessBySetor}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="setor" tick={{ fill: "hsl(220,10%,45%)", fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(220,25%,10%)", border: "1px solid hsl(220,20%,18%)", borderRadius: 8, color: "#fff" }} />
                <Bar dataKey="acessos" fill="hsl(142,71%,45%)" radius={[4, 4, 0, 0]} name="Liberados" />
                <Bar dataKey="negados" fill="hsl(0,72%,51%)" radius={[4, 4, 0, 0]} name="Negados" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Horários de Pico</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyFlow}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="hora" tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(220,10%,45%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(220,25%,10%)", border: "1px solid hsl(220,20%,18%)", borderRadius: 8, color: "#fff" }} />
                <Line type="monotone" dataKey="entradas" stroke="hsl(220,70%,50%)" strokeWidth={2} dot={{ r: 3 }} name="Entradas" />
                <Line type="monotone" dataKey="negados" stroke="hsl(0,72%,51%)" strokeWidth={2} dot={{ r: 3 }} name="Negados" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Vendas por Tipo de Acesso</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {salesByType.map(s => (
                <div key={s.tipo} className="p-4 rounded-lg bg-muted text-center">
                  <p className="text-sm font-medium">{s.tipo}</p>
                  <p className="text-2xl font-bold mt-1">{s.vendas}</p>
                  <p className="text-xs text-muted-foreground">R$ {s.receita.toLocaleString("pt-BR")}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
