import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { tickets, credentials, accessTypeLabels } from "@/data/mockData";
import { ScanFace, CheckCircle2, XCircle, Upload, Camera } from "lucide-react";

const allPeople = [...tickets.slice(0, 10), ...credentials.slice(0, 10)];

type FacialStatus = "validado" | "pendente" | "erro";

const facialData = allPeople.map((p, i) => ({
  ...p,
  facialStatus: (i < 12 ? "validado" : i < 16 ? "pendente" : "erro") as FacialStatus,
  confianca: i < 12 ? 92 + Math.floor(Math.random() * 8) : i < 16 ? 0 : Math.floor(Math.random() * 40),
}));

const statusIcon = (s: FacialStatus) => {
  if (s === "validado") return <CheckCircle2 className="h-5 w-5 text-success" />;
  if (s === "pendente") return <ScanFace className="h-5 w-5 text-warning" />;
  return <XCircle className="h-5 w-5 text-destructive" />;
};

export default function CadastroFacial() {
  const [simulating, setSimulating] = useState<string | null>(null);
  const [simResult, setSimResult] = useState<{ id: string; match: boolean } | null>(null);

  const simulate = (id: string) => {
    setSimulating(id);
    setSimResult(null);
    setTimeout(() => {
      setSimulating(null);
      setSimResult({ id, match: Math.random() > 0.2 });
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Cadastro Facial</h1>
        <p className="text-muted-foreground text-sm">Gestão de reconhecimento facial</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-card">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{facialData.filter(f => f.facialStatus === "validado").length}</p>
              <p className="text-xs text-muted-foreground">Rostos Validados</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <ScanFace className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{facialData.filter(f => f.facialStatus === "pendente").length}</p>
              <p className="text-xs text-muted-foreground">Pendentes</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <XCircle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold">{facialData.filter(f => f.facialStatus === "erro").length}</p>
              <p className="text-xs text-muted-foreground">Com Erro</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {facialData.map(p => (
          <Card key={p.id} className="glass-card overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <img src={p.foto} alt="" className="h-12 w-12 rounded-full bg-muted" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{p.nome}</p>
                  <p className="text-xs text-muted-foreground">{accessTypeLabels[p.tipoAcesso]}</p>
                </div>
                {statusIcon(p.facialStatus)}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Confiança</p>
                  <p className="text-sm font-bold">{p.confianca > 0 ? `${p.confianca}%` : "—"}</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" className="text-xs h-7">
                    <Upload className="h-3 w-3 mr-1" /> Foto
                  </Button>
                  <Button
                    size="sm"
                    className="text-xs h-7"
                    disabled={simulating === p.id}
                    onClick={() => simulate(p.id)}
                  >
                    {simulating === p.id ? (
                      <ScanFace className="h-3 w-3 mr-1 animate-pulse" />
                    ) : (
                      <Camera className="h-3 w-3 mr-1" />
                    )}
                    {simulating === p.id ? "Analisando..." : "Simular"}
                  </Button>
                </div>
              </div>
              {simResult?.id === p.id && (
                <div className={`mt-3 p-2 rounded text-center text-xs font-medium ${simResult.match ? "status-granted" : "status-denied"}`}>
                  {simResult.match ? "✅ Rosto reconhecido com sucesso" : "❌ Rosto não reconhecido"}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
