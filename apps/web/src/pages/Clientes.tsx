import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClientCard } from "@/components/whatsapp/ClientCard";
import { mockClients } from "@/data/mock";
import { Search, Users } from "lucide-react";
import { useAppStore } from "@/lib/store";

const tabs = [
  { id: "all", label: "Todos" },
  { id: "waiting", label: "Aguardando você" },
  { id: "doing", label: "Em atendimento" },
  { id: "client", label: "Aguardando cliente" },
  { id: "resolved", label: "Resolvidos" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function Clientes() {
  const [tab, setTab] = useState<TabId>("all");
  const [q, setQ] = useState("");
  const correria = useAppStore((s) => s.correria);

  const list = useMemo(() => {
    return mockClients
      .filter((c) =>
        tab === "all"
          ? true
          : tab === "waiting"
            ? c.status === "aguardando_voce"
            : tab === "doing"
              ? c.status === "em_atendimento"
              : tab === "client"
                ? c.status === "aguardando_cliente"
                : c.status === "resolvido",
      )
      .filter((c) => (correria ? c.ai.urgencia === "high" : true))
      .filter((c) =>
        q
          ? `${c.name} ${c.phone} ${c.ai.resumo}`.toLowerCase().includes(q.toLowerCase())
          : true,
      )
      .sort((a, b) => b.waitingMinutes - a.waitingMinutes);
  }, [tab, q, correria]);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Clientes</p>
          <h1 className="text-3xl font-bold tracking-tight">
            Quem está esperando, em ordem de urgência.
          </h1>
          <p className="text-sm text-muted-foreground">
            <Users className="inline h-3.5 w-3.5 mr-1" />
            {list.length} clientes na visão atual
          </p>
        </div>
      </header>

      <Card className="p-3 flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar nome, telefone, assunto..."
            className="pl-9"
          />
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as TabId)}>
          <TabsList className="flex-wrap">
            {tabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {list.map((c) => (
          <ClientCard key={c.id} client={c} />
        ))}
      </div>
    </div>
  );
}
