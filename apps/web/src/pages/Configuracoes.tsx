import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Webhook, Sparkles, Database, Users, Bell } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Configuracoes() {
  return (
    <div className="space-y-6 max-w-4xl">
      <header>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">Configurações</p>
        <h1 className="text-3xl font-bold tracking-tight">Conecte sua operação.</h1>
        <p className="text-sm text-muted-foreground">
          Evolution API, modelo de IA, banco de dados e equipe.
        </p>
      </header>

      <Tabs defaultValue="evolution">
        <TabsList>
          <TabsTrigger value="evolution"><Webhook className="h-3.5 w-3.5 mr-1.5" /> Evolution API</TabsTrigger>
          <TabsTrigger value="ai"><Sparkles className="h-3.5 w-3.5 mr-1.5" /> IA</TabsTrigger>
          <TabsTrigger value="db"><Database className="h-3.5 w-3.5 mr-1.5" /> Banco</TabsTrigger>
          <TabsTrigger value="team"><Users className="h-3.5 w-3.5 mr-1.5" /> Equipe</TabsTrigger>
          <TabsTrigger value="notif"><Bell className="h-3.5 w-3.5 mr-1.5" /> Notificações</TabsTrigger>
        </TabsList>

        <TabsContent value="evolution" className="mt-4">
          <Card className="p-5 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold">Instância Evolution</h3>
                <p className="text-xs text-muted-foreground">Conexão atual com o WhatsApp Business via Evolution API.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-success">
                <CheckCircle2 className="h-3.5 w-3.5" /> Conectada
              </span>
            </div>
            <Separator />
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="URL do servidor" defaultValue="https://evolution.minhaempresa.com.br" />
              <Field label="API Key" defaultValue="evo_********************" type="password" />
              <Field label="Nome da instância" defaultValue="atendimento-comercial" />
              <Field label="Webhook (este dashboard)" defaultValue="https://app.zaplytics.io/api/evolution/webhook" />
            </div>
            <div className="flex gap-2">
              <Button>Salvar</Button>
              <Button variant="secondary">Testar conexão</Button>
              <Button variant="ghost">Reler QR Code</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="mt-4">
          <Card className="p-5 space-y-5">
            <h3 className="text-sm font-semibold">Modelo de IA</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Provedor</Label>
                <Select defaultValue="anthropic">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="anthropic">Anthropic (Claude)</SelectItem>
                    <SelectItem value="openai">OpenAI</SelectItem>
                    <SelectItem value="google">Google Gemini</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Modelo</Label>
                <Select defaultValue="claude-sonnet-4-6">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="claude-opus-4-7">claude-opus-4-7</SelectItem>
                    <SelectItem value="claude-sonnet-4-6">claude-sonnet-4-6</SelectItem>
                    <SelectItem value="claude-haiku-4-5">claude-haiku-4-5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Field label="API Key" defaultValue="sk-ant-********************" type="password" />
              <Field label="Limite mensal (tokens)" defaultValue="2000000" />
            </div>
            <Separator />
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Comportamento</h4>
              <ToggleRow label="Resumir conversas em tempo real" defaultChecked />
              <ToggleRow label="Detectar urgência e sentimento" defaultChecked />
              <ToggleRow label="Criar tasks automaticamente" defaultChecked />
              <ToggleRow label="Sugerir respostas ao operador" defaultChecked />
              <ToggleRow label="Responder cliente automaticamente" />
            </div>
            <div className="flex gap-2">
              <Button>Salvar</Button>
              <Button variant="secondary">Testar prompt</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="db" className="mt-4">
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-semibold">Banco de dados</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Tipo" defaultValue="PostgreSQL 16" />
              <Field label="Host" defaultValue="db.zaplytics.internal" />
              <Field label="Database" defaultValue="zaplytics" />
              <Field label="Retenção (dias)" defaultValue="365" />
            </div>
            <p className="text-xs text-muted-foreground">
              Schema disponível em <code className="text-foreground">db/migrations/0001_init.sql</code>.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="mt-4">
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-semibold">Atendentes</h3>
            <p className="text-xs text-muted-foreground">
              Convide a equipe e distribua conversas automaticamente.
            </p>
            <div className="space-y-2">
              {[
                { name: "William Júnior", role: "Owner", email: "william@empresa.com" },
                { name: "Beatriz Lima", role: "Atendente", email: "bia@empresa.com" },
                { name: "Diego Souza", role: "Atendente", email: "diego@empresa.com" },
              ].map((u) => (
                <div key={u.email} className="flex items-center justify-between p-3 rounded-lg border border-border/60">
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground">{u.role}</span>
                </div>
              ))}
            </div>
            <Button size="sm" variant="secondary">Convidar atendente</Button>
          </Card>
        </TabsContent>

        <TabsContent value="notif" className="mt-4">
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-semibold">Notificações</h3>
            <ToggleRow label="Notificação no navegador para mensagens urgentes" defaultChecked />
            <ToggleRow label="Resumo final do dia por WhatsApp às 18h" defaultChecked />
            <ToggleRow label="Resumo final do dia por email às 18h" />
            <ToggleRow label="Alerta quando cliente esperar mais de 30min" defaultChecked />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ label, defaultValue, type = "text" }: { label: string; defaultValue?: string; type?: string }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Input defaultValue={defaultValue} type={type} />
    </div>
  );
}

function ToggleRow({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center justify-between p-3 rounded-lg border border-border/60 cursor-pointer hover:bg-accent/30">
      <span className="text-sm">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </label>
  );
}
