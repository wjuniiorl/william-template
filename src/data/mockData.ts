export type AccessType = "pista" | "camarote" | "backstage" | "vip" | "expositores";

export type TicketStatus = "ativo" | "usado" | "bloqueado";
export type CredentialStatus = "ativo" | "suspenso";
export type AccessResult = "liberado" | "negado";

export interface Person {
  id: string;
  nome: string;
  cpf: string;
  foto: string;
  tipoAcesso: AccessType;
}

export interface Ticket extends Person {
  status: TicketStatus;
  qrCode: string;
  dataCompra: string;
  setor: string;
}

export interface Credential extends Person {
  status: CredentialStatus;
  empresa?: string;
  cargo?: string;
  validade: string;
}

export interface AccessLog {
  id: string;
  pessoaId: string;
  nome: string;
  foto: string;
  tipoAcesso: AccessType;
  setorTentado: string;
  resultado: AccessResult;
  horario: string;
  motivo?: string;
}

export interface Sector {
  id: string;
  nome: string;
  capacidade: number;
  ocupacaoAtual: number;
  acessosPermitidos: AccessType[];
}

const nomes = [
  "Lucas Oliveira", "Maria Silva", "João Santos", "Ana Costa", "Pedro Souza",
  "Carla Ferreira", "Rafael Lima", "Juliana Almeida", "Bruno Rodrigues", "Fernanda Martins",
  "Gustavo Pereira", "Camila Nascimento", "Diego Barbosa", "Patrícia Ribeiro", "Thiago Cardoso",
  "Vanessa Gomes", "André Mendes", "Larissa Araújo", "Felipe Castro", "Isabela Rocha",
  "Ricardo Dias", "Amanda Correia", "Marcos Teixeira", "Beatriz Lopes", "Daniel Moreira",
  "Natália Nunes", "Eduardo Vieira", "Renata Carvalho", "Gabriel Pinto", "Letícia Monteiro",
];

const empresas = ["TechCorp", "Agro Brasil", "Shows Live", "EventPro", "RodeoStar", "ExpoNorte", "Sul Events"];
const cargos = ["Diretor", "Produtor", "Técnico", "Fotógrafo", "Jornalista", "Patrocinador", "Assessor"];

const generateCPF = (i: number) => {
  const base = String(11100000000 + i * 11111111);
  return `${base.slice(0,3)}.${base.slice(3,6)}.${base.slice(6,9)}-${base.slice(9,11)}`;
};

const accessTypes: AccessType[] = ["pista", "camarote", "backstage", "vip", "expositores"];
const avatarUrl = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}`;

export const tickets: Ticket[] = nomes.slice(0, 20).map((nome, i) => ({
  id: `TKT-${String(i + 1).padStart(4, "0")}`,
  nome,
  cpf: generateCPF(i),
  foto: avatarUrl(nome),
  tipoAcesso: accessTypes[i % 5],
  status: i < 14 ? "ativo" : i < 18 ? "usado" : "bloqueado",
  qrCode: `QR-${String(i + 1).padStart(6, "0")}`,
  dataCompra: new Date(2026, 3, Math.max(1, 7 - Math.floor(i / 3)), 10 + i).toISOString(),
  setor: ["Pista Central", "Camarote Premium", "Backstage", "Área VIP", "Exposição"][i % 5],
}));

export const credentials: Credential[] = nomes.slice(10, 30).map((nome, i) => ({
  id: `CRD-${String(i + 1).padStart(4, "0")}`,
  nome,
  cpf: generateCPF(i + 10),
  foto: avatarUrl(nome),
  tipoAcesso: accessTypes[i % 5],
  status: i < 16 ? "ativo" : "suspenso",
  empresa: empresas[i % empresas.length],
  cargo: cargos[i % cargos.length],
  validade: "2026-04-10",
}));

const setorNomes = ["Pista Central", "Camarote Premium", "Backstage", "Área VIP", "Exposição", "Arena Principal"];

export const sectors: Sector[] = [
  { id: "S1", nome: "Pista Central", capacidade: 5000, ocupacaoAtual: 3420, acessosPermitidos: ["pista", "camarote", "backstage", "vip"] },
  { id: "S2", nome: "Camarote Premium", capacidade: 500, ocupacaoAtual: 312, acessosPermitidos: ["camarote", "backstage", "vip"] },
  { id: "S3", nome: "Backstage", capacidade: 100, ocupacaoAtual: 45, acessosPermitidos: ["backstage", "vip"] },
  { id: "S4", nome: "Área VIP", capacidade: 300, ocupacaoAtual: 187, acessosPermitidos: ["vip", "backstage"] },
  { id: "S5", nome: "Exposição", capacidade: 2000, ocupacaoAtual: 1230, acessosPermitidos: ["expositores", "vip", "backstage"] },
  { id: "S6", nome: "Arena Principal", capacidade: 8000, ocupacaoAtual: 5600, acessosPermitidos: ["pista", "camarote", "backstage", "vip"] },
];

const accessPermissions: Record<AccessType, string[]> = {
  pista: ["Pista Central", "Arena Principal"],
  camarote: ["Pista Central", "Camarote Premium", "Arena Principal"],
  backstage: ["Pista Central", "Camarote Premium", "Backstage", "Área VIP", "Exposição", "Arena Principal"],
  vip: ["Pista Central", "Camarote Premium", "Backstage", "Área VIP", "Exposição", "Arena Principal"],
  expositores: ["Exposição"],
};

export const canAccess = (tipo: AccessType, setor: string): boolean =>
  accessPermissions[tipo]?.includes(setor) ?? false;

const hours = Array.from({ length: 14 }, (_, i) => i + 8);

export const accessLogs: AccessLog[] = [];
let logId = 1;
for (const h of hours) {
  const count = Math.floor(3 + Math.random() * 5);
  for (let j = 0; j < count; j++) {
    const person = [...tickets, ...credentials.slice(0, 10)][Math.floor(Math.random() * 25)];
    const setor = setorNomes[Math.floor(Math.random() * setorNomes.length)];
    const allowed = canAccess(person.tipoAcesso, setor);
    const min = String(Math.floor(Math.random() * 60)).padStart(2, "0");
    accessLogs.push({
      id: `LOG-${String(logId++).padStart(5, "0")}`,
      pessoaId: person.id,
      nome: person.nome,
      foto: person.foto,
      tipoAcesso: person.tipoAcesso,
      setorTentado: setor,
      resultado: allowed ? "liberado" : "negado",
      horario: `2026-04-07T${String(h).padStart(2, "0")}:${min}:00`,
      motivo: allowed ? undefined : "Acesso não permitido para este setor",
    });
  }
}

export const accessTypeLabels: Record<AccessType, string> = {
  pista: "Pista",
  camarote: "Camarote",
  backstage: "Backstage",
  vip: "VIP",
  expositores: "Expositores",
};

export const accessTypeColors: Record<AccessType, string> = {
  pista: "bg-chart-1/10 text-chart-1",
  camarote: "bg-chart-4/10 text-chart-4",
  backstage: "bg-chart-5/10 text-chart-5",
  vip: "bg-chart-3/10 text-chart-3",
  expositores: "bg-chart-2/10 text-chart-2",
};

export const hourlyFlow = hours.map(h => ({
  hora: `${String(h).padStart(2, "0")}:00`,
  entradas: accessLogs.filter(l => l.horario.includes(`T${String(h).padStart(2, "0")}:`) && l.resultado === "liberado").length,
  negados: accessLogs.filter(l => l.horario.includes(`T${String(h).padStart(2, "0")}:`) && l.resultado === "negado").length,
}));

export const dashboardStats = {
  totalIngressos: tickets.length,
  ingressosUsados: tickets.filter(t => t.status === "usado").length,
  totalCredenciais: credentials.length,
  acessosHoje: accessLogs.filter(l => l.resultado === "liberado").length,
  tentativasNegadas: accessLogs.filter(l => l.resultado === "negado").length,
  ocupacaoTotal: sectors.reduce((a, s) => a + s.ocupacaoAtual, 0),
  capacidadeTotal: sectors.reduce((a, s) => a + s.capacidade, 0),
};
