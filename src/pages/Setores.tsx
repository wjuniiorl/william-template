import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { sectors, accessTypeLabels } from "@/data/mockData";
import { MapPin, Plus, Edit, Users } from "lucide-react";

export default function Setores() {
  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestão de Setores</h1>
          <p className="text-muted-foreground text-sm">Cadastro e controle de setores do evento</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-1" /> Novo Setor</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sectors.map(s => {
          const pct = Math.round(s.ocupacaoAtual / s.capacidade * 100);
          const color = pct > 85 ? "text-destructive" : pct > 60 ? "text-warning" : "text-success";
          return (
            <Card key={s.id} className="glass-card">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    {s.nome}
                  </CardTitle>
                  <Button variant="ghost" size="icon" className="h-7 w-7"><Edit className="h-3 w-3" /></Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground flex items-center gap-1"><Users className="h-3 w-3" /> Ocupação</span>
                    <span className={`font-bold ${color}`}>{pct}%</span>
                  </div>
                  <Progress value={pct} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">{s.ocupacaoAtual.toLocaleString()} / {s.capacidade.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Acessos Permitidos</p>
                  <div className="flex flex-wrap gap-1">
                    {s.acessosPermitidos.map(a => (
                      <Badge key={a} variant="secondary" className="text-[10px]">
                        {accessTypeLabels[a]}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
