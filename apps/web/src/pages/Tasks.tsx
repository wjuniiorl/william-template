import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TaskCard } from "@/components/whatsapp/TaskCard";
import { mockTasks } from "@/data/mock";
import { Plus, Search, Sparkles } from "lucide-react";
import type { Urgency } from "@/types/whatsapp";

const filters: { id: "all" | Urgency; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "high", label: "Alta" },
  { id: "medium", label: "Média" },
  { id: "low", label: "Baixa" },
];

export default function Tasks() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [q, setQ] = useState("");

  const tasks = useMemo(() => {
    return mockTasks
      .filter((t) => (filter === "all" ? true : t.priority === filter))
      .filter((t) =>
        q
          ? `${t.title} ${t.clientName} ${t.source}`.toLowerCase().includes(q.toLowerCase())
          : true,
      );
  }, [filter, q]);

  const grouped = useMemo(() => {
    return {
      open: tasks.filter((t) => t.status === "open"),
      doing: tasks.filter((t) => t.status === "doing"),
      done: tasks.filter((t) => t.status === "done"),
      snoozed: tasks.filter((t) => t.status === "snoozed"),
    };
  }, [tasks]);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Tasks</p>
          <h1 className="text-3xl font-bold tracking-tight">O que precisa ser feito.</h1>
          <p className="text-sm text-muted-foreground">
            Tarefas geradas automaticamente pela IA a partir das conversas.
          </p>
        </div>
        <Button size="sm" variant="secondary">
          <Plus className="h-4 w-4 mr-1.5" /> Nova task manual
        </Button>
      </header>

      <Card className="p-3 flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por cliente, título ou conteúdo..."
            className="pl-9"
          />
        </div>
        <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
          <TabsList>
            {filters.map((f) => (
              <TabsTrigger key={f.id} value={f.id}>
                {f.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Column title="A fazer" count={grouped.open.length} accent="primary" tasks={grouped.open} />
        <Column title="Em andamento" count={grouped.doing.length} accent="warning" tasks={grouped.doing} />
        <Column title="Feitas" count={grouped.done.length} accent="success" tasks={grouped.done} />
        <Column title="Adiadas" count={grouped.snoozed.length} accent="muted" tasks={grouped.snoozed} />
      </div>

      <Card className="p-4 border-primary/30 bg-gradient-to-br from-primary/5 to-card">
        <div className="flex items-start gap-3">
          <Sparkles className="h-4 w-4 text-primary mt-1" />
          <div>
            <h3 className="text-sm font-semibold">Sugestão da IA</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              4 tarefas estão sem prazo. Quer que eu sugira prazos com base na urgência das conversas?
            </p>
            <div className="mt-2">
              <Button size="sm" variant="secondary">Sugerir prazos</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Column({
  title,
  count,
  accent,
  tasks,
}: {
  title: string;
  count: number;
  accent: "primary" | "warning" | "success" | "muted";
  tasks: typeof mockTasks;
}) {
  const dot = {
    primary: "bg-primary",
    warning: "bg-warning",
    success: "bg-success",
    muted: "bg-muted-foreground",
  }[accent];
  return (
    <Card className="p-3 flex flex-col gap-2 bg-card/60 min-h-[200px]">
      <div className="flex items-center gap-2 px-1 mb-1">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="ml-auto text-xs text-muted-foreground">{count}</span>
      </div>
      {tasks.length === 0 ? (
        <p className="text-xs text-muted-foreground px-1 py-3">Nada por aqui.</p>
      ) : (
        tasks.map((t) => <TaskCard key={t.id} task={t} />)
      )}
    </Card>
  );
}
