import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { credentials, accessTypeLabels, accessTypeColors, type Credential } from "@/data/mockData";
import { Search, Plus, Eye, UserX, UserCheck } from "lucide-react";

export default function Credenciais() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Credential | null>(null);

  const filtered = credentials.filter(c =>
    !search || c.nome.toLowerCase().includes(search.toLowerCase()) || c.cpf.includes(search) || (c.empresa?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Credenciais</h1>
          <p className="text-muted-foreground text-sm">Cadastro e controle de credenciais</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Importar Lote</Button>
          <Button><Plus className="h-4 w-4 mr-1" /> Nova Credencial</Button>
        </div>
      </div>

      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar por nome, CPF ou empresa..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pessoa</TableHead>
                <TableHead>Empresa / Cargo</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Validade</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(c => (
                <TableRow key={c.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={c.foto} alt="" className="h-8 w-8 rounded-full bg-muted" />
                      <div>
                        <p className="font-medium text-sm">{c.nome}</p>
                        <p className="text-xs text-muted-foreground">{c.cpf}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">{c.empresa}</p>
                    <p className="text-xs text-muted-foreground">{c.cargo}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={`${accessTypeColors[c.tipoAcesso]} text-[10px] border-0`}>
                      {accessTypeLabels[c.tipoAcesso]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${c.status === "ativo" ? "status-active" : "status-suspended"} text-[10px] border-0`}>
                      {c.status === "ativo" ? "Ativo" : "Suspenso"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{c.validade}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSelected(c)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        {c.status === "ativo" ? <UserX className="h-4 w-4 text-warning" /> : <UserCheck className="h-4 w-4 text-success" />}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Detalhes da Credencial</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <img src={selected.foto} alt="" className="h-16 w-16 rounded-full bg-muted" />
                <div>
                  <p className="font-bold text-lg">{selected.nome}</p>
                  <p className="text-sm text-muted-foreground">{selected.empresa} • {selected.cargo}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-muted">
                  <p className="text-xs text-muted-foreground">CPF</p>
                  <p className="font-medium">{selected.cpf}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <p className="text-xs text-muted-foreground">Tipo de Acesso</p>
                  <p className="font-medium">{accessTypeLabels[selected.tipoAcesso]}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge className={`${selected.status === "ativo" ? "status-active" : "status-suspended"} text-[10px] border-0 mt-1`}>
                    {selected.status === "ativo" ? "Ativo" : "Suspenso"}
                  </Badge>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <p className="text-xs text-muted-foreground">Validade</p>
                  <p className="font-medium">{selected.validade}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
