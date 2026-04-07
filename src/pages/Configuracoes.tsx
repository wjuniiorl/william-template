import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { accessTypeLabels } from "@/data/mockData";
import { Settings as SettingsIcon, Shield, Link2, Users, Bell } from "lucide-react";

const accessRules = [
  { tipo: "pista", setores: ["Pista Central", "Arena Principal"] },
  { tipo: "camarote", setores: ["Pista Central", "Camarote Premium", "Arena Principal"] },
  { tipo: "backstage", setores: ["Todos os setores"] },
  { tipo: "vip", setores: ["Todos os setores"] },
  { tipo: "expositores", setores: ["Exposição"] },
] as const;

export default function Configuracoes() {
  return (
    <div className="space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
        <p className="text-muted-foreground text-sm">Configurações gerais do sistema</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" /> Regras de Acesso
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {accessRules.map(r => (
              <div key={r.tipo} className="p-3 rounded-lg bg-muted">
                <p className="font-medium text-sm mb-1">{accessTypeLabels[r.tipo as keyof typeof accessTypeLabels]}</p>
                <div className="flex flex-wrap gap-1">
                  {r.setores.map(s => (
                    <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <SettingsIcon className="h-4 w-4 text-primary" /> Funcionalidades
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Reconhecimento Facial", desc: "Habilitar validação por face", on: true },
                { label: "QR Code", desc: "Leitura de QR Code na portaria", on: true },
                { label: "Alertas em Tempo Real", desc: "Notificações de acessos negados", on: true },
                { label: "Modo Offline", desc: "Funcionar sem internet", on: false },
              ].map(f => (
                <div key={f.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{f.label}</p>
                    <p className="text-xs text-muted-foreground">{f.desc}</p>
                  </div>
                  <Switch defaultChecked={f.on} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Link2 className="h-4 w-4 text-primary" /> Integrações
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "API REST", status: "Ativo" },
                { name: "n8n / Zapier", status: "Configurável" },
                { name: "Webhook", status: "Inativo" },
              ].map(i => (
                <div key={i.name} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <p className="text-sm font-medium">{i.name}</p>
                  <Badge variant={i.status === "Ativo" ? "default" : "secondary"} className="text-[10px]">
                    {i.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> Permissões
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { role: "Administrador", users: 2, color: "text-chart-5" },
                { role: "Operador", users: 8, color: "text-chart-1" },
                { role: "Visualizador", users: 5, color: "text-chart-2" },
              ].map(r => (
                <div key={r.role} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <div>
                    <p className={`text-sm font-medium ${r.color}`}>{r.role}</p>
                    <p className="text-xs text-muted-foreground">{r.users} usuários</p>
                  </div>
                  <Button variant="outline" size="sm" className="text-xs">Gerenciar</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
