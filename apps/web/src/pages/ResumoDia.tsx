import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/whatsapp/SectionHeader";
import { TimelineEvent } from "@/components/whatsapp/TimelineEvent";
import { mockTimeline, mockInsights } from "@/data/mock";
import { Sparkles, Calendar, Send, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResumoDia() {
  return (
    <div className="space-y-6 max-w-5xl">
      <header>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">Resumo do dia</p>
        <h1 className="text-3xl font-bold tracking-tight">
          Tudo que aconteceu hoje, em 2 minutos.
        </h1>
        <p className="text-sm text-muted-foreground">
          Agrupado e resumido pela IA, em ordem cronológica.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <SectionHeader
            title="Linha do tempo"
            subtitle={`${mockTimeline.length} eventos resumidos`}
            right={
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {new Date().toLocaleDateString("pt-BR", {
                  weekday: "long",
                  day: "2-digit",
                  month: "long",
                })}
              </span>
            }
          />
          <div className="-mt-1">
            {mockTimeline.map((e) => (
              <TimelineEvent key={e.id} entry={e} />
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5 border-primary/30 bg-gradient-to-br from-primary/5 to-card">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Resumo executivo</h3>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">
              Hoje você atendeu <strong>8 clientes</strong>, com forte concentração em{" "}
              <strong>cobrança</strong> e <strong>suporte</strong>. <strong>5 conversas</strong>{" "}
              ainda exigem retorno e <strong>2 clientes</strong> demonstram irritação. A maior
              oportunidade do dia é a proposta de reforma do <strong>João Silva</strong>.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>• Resolver SLA do Rodrigo Mendes (app fora do ar)</li>
              <li>• Enviar 2ª via para Maria Souza</li>
              <li>• Refazer proposta da Fernanda Castro</li>
              <li>• Negociar com Ana Beatriz (plano anual)</li>
            </ul>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-semibold mb-3">Principais assuntos</h3>
            <div className="space-y-2">
              {mockInsights.topSubjects.map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="text-xs w-32 text-muted-foreground">{s.label}</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(s.count / 9) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground w-6 text-right">
                    {s.count}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-semibold mb-3">Distribuir resumo</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Envia o resumo final do dia automaticamente às 18h.
            </p>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" className="flex-1">
                <Send className="h-3.5 w-3.5 mr-1.5" /> WhatsApp
              </Button>
              <Button size="sm" variant="secondary" className="flex-1">
                <Mail className="h-3.5 w-3.5 mr-1.5" /> Email
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
