import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { accessLogs, tickets, credentials, canAccess, accessTypeLabels, type AccessLog } from "@/data/mockData";
import { ScanLine, ScanFace, CheckCircle2, XCircle, QrCode } from "lucide-react";

export default function ControleAcesso() {
  const [logs, setLogs] = useState<AccessLog[]>(accessLogs.slice().reverse());
  const [scanInput, setScanInput] = useState("");
  const [lastResult, setLastResult] = useState<{ nome: string; foto: string; tipo: string; setor: string; result: "liberado" | "negado" } | null>(null);

  const handleScan = () => {
    const person = [...tickets, ...credentials].find(p => p.id === scanInput || p.nome.toLowerCase().includes(scanInput.toLowerCase()));
    if (!person) {
      setLastResult({ nome: "Desconhecido", foto: "", tipo: "", setor: "N/A", result: "negado" });
      return;
    }
    const setor = "Pista Central";
    const allowed = canAccess(person.tipoAcesso, setor);
    setLastResult({
      nome: person.nome,
      foto: person.foto,
      tipo: accessTypeLabels[person.tipoAcesso],
      setor,
      result: allowed ? "liberado" : "negado",
    });
    const newLog: AccessLog = {
      id: `LOG-${Date.now()}`,
      pessoaId: person.id,
      nome: person.nome,
      foto: person.foto,
      tipoAcesso: person.tipoAcesso,
      setorTentado: setor,
      resultado: allowed ? "liberado" : "negado",
      horario: new Date().toISOString(),
    };
    setLogs(prev => [newLog, ...prev]);
    setScanInput("");
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const allPeople = [...tickets, ...credentials];
      const person = allPeople[Math.floor(Math.random() * allPeople.length)];
      const setores = ["Pista Central", "Camarote Premium", "Backstage", "Área VIP", "Exposição"];
      const setor = setores[Math.floor(Math.random() * setores.length)];
      const allowed = canAccess(person.tipoAcesso, setor);
      const newLog: AccessLog = {
        id: `LOG-${Date.now()}`,
        pessoaId: person.id,
        nome: person.nome,
        foto: person.foto,
        tipoAcesso: person.tipoAcesso,
        setorTentado: setor,
        resultado: allowed ? "liberado" : "negado",
        horario: new Date().toISOString(),
      };
      setLogs(prev => [newLog, ...prev.slice(0, 99)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Controle de Acesso</h1>
        <p className="text-muted-foreground text-sm">Portaria — leitura de QR Code e reconhecimento facial</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="glass-card lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <ScanLine className="h-4 w-4 text-primary" /> Scanner
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input placeholder="ID ou nome do participante..." value={scanInput} onChange={e => setScanInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleScan()} />
              <Button onClick={handleScan}><QrCode className="h-4 w-4" /></Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 text-xs"><QrCode className="h-3 w-3 mr-1" /> QR Code</Button>
              <Button variant="outline" className="flex-1 text-xs"><ScanFace className="h-3 w-3 mr-1" /> Facial</Button>
            </div>

            {lastResult && (
              <div className={`p-6 rounded-xl text-center space-y-3 ${lastResult.result === "liberado" ? "bg-success/10 border-2 border-success/30" : "bg-destructive/10 border-2 border-destructive/30"}`}>
                {lastResult.result === "liberado" ? (
                  <CheckCircle2 className="h-16 w-16 mx-auto text-success" />
                ) : (
                  <XCircle className="h-16 w-16 mx-auto text-destructive" />
                )}
                {lastResult.foto && <img src={lastResult.foto} alt="" className="h-16 w-16 rounded-full mx-auto bg-muted" />}
                <p className="font-bold text-lg">{lastResult.nome}</p>
                <p className="text-sm text-muted-foreground">{lastResult.tipo} • {lastResult.setor}</p>
                <Badge className={`text-sm ${lastResult.result === "liberado" ? "status-granted" : "status-denied"}`}>
                  {lastResult.result === "liberado" ? "✅ ACESSO LIBERADO" : "❌ ACESSO NEGADO"}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              Log em Tempo Real
              <span className="h-2 w-2 rounded-full bg-success animate-pulse-success" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
              {logs.slice(0, 30).map(l => (
                <div key={l.id} className={`flex items-center gap-3 p-3 rounded-lg border ${l.resultado === "liberado" ? "border-success/10 bg-success/5" : "border-destructive/10 bg-destructive/5"}`}>
                  <img src={l.foto} alt="" className="h-8 w-8 rounded-full bg-muted shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{l.nome}</p>
                    <p className="text-xs text-muted-foreground">
                      {accessTypeLabels[l.tipoAcesso]} → {l.setorTentado}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge className={`text-[10px] ${l.resultado === "liberado" ? "status-granted" : "status-denied"}`}>
                      {l.resultado === "liberado" ? "Liberado" : "Negado"}
                    </Badge>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      {new Date(l.horario).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
