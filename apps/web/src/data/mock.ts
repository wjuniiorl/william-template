import type {
  AIInsights,
  Client,
  DailyKpis,
  Message,
  Task,
  TimelineEntry,
} from "@/types/whatsapp";

const today = new Date();
const iso = (h: number, m = 0) => {
  const d = new Date(today);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};

export const mockClients: Client[] = [
  {
    id: "c1",
    name: "João Silva",
    phone: "+55 11 98423-1188",
    avatarHue: 152,
    lastMessageAt: iso(11, 12),
    unreadCount: 4,
    waitingMinutes: 47,
    tags: ["venda", "urgente", "financeiro"],
    status: "aguardando_voce",
    ai: {
      resumo: "Pediu orçamento para reforma da casa, quer financiamento e retorno até amanhã.",
      palavrasChave: ["orçamento", "casa", "financiamento", "retorno amanhã"],
      urgencia: "high",
      sentimento: "neutral",
      proximaAcao: "Enviar proposta com 3 opções de financiamento.",
      task: "Enviar proposta de reforma para João Silva",
    },
  },
  {
    id: "c2",
    name: "Maria Souza",
    phone: "+55 21 99820-4422",
    avatarHue: 280,
    lastMessageAt: iso(10, 40),
    unreadCount: 2,
    waitingMinutes: 80,
    tags: ["cobranca", "urgente", "financeiro"],
    status: "aguardando_voce",
    ai: {
      resumo: "Boleto vencido há 3 dias. Cliente pede 2ª via e está irritada com cobrança automática.",
      palavrasChave: ["boleto atrasado", "2ª via", "cobrança automática"],
      urgencia: "high",
      sentimento: "angry",
      proximaAcao: "Enviar 2ª via com novo vencimento e pedir desculpas pela cobrança duplicada.",
      task: "Enviar 2ª via do boleto para Maria Souza",
    },
  },
  {
    id: "c3",
    name: "Carlos Pereira",
    phone: "+55 31 98712-7733",
    avatarHue: 211,
    lastMessageAt: iso(9, 15),
    unreadCount: 0,
    waitingMinutes: 0,
    tags: ["suporte"],
    status: "em_atendimento",
    ai: {
      resumo: "Sistema travando ao gerar relatório mensal. Já reiniciou. Pediu retorno do técnico.",
      palavrasChave: ["sistema travando", "relatório", "retorno técnico"],
      urgencia: "medium",
      sentimento: "frustrated",
      proximaAcao: "Abrir chamado N2 e agendar suporte remoto.",
      task: "Abrir chamado N2 para Carlos Pereira",
    },
  },
  {
    id: "c4",
    name: "Ana Beatriz",
    phone: "+55 41 99654-1100",
    avatarHue: 38,
    lastMessageAt: iso(8, 20),
    unreadCount: 1,
    waitingMinutes: 220,
    tags: ["venda", "retorno"],
    status: "aguardando_voce",
    ai: {
      resumo: "Tem interesse no plano anual mas pediu desconto de 15%.",
      palavrasChave: ["plano anual", "desconto", "interesse"],
      urgencia: "medium",
      sentimento: "happy",
      proximaAcao: "Oferecer 10% no plano anual + 1 mês grátis.",
      task: "Negociar desconto plano anual com Ana Beatriz",
    },
  },
  {
    id: "c5",
    name: "Rodrigo Mendes",
    phone: "+55 11 99100-9988",
    avatarHue: 0,
    lastMessageAt: iso(7, 50),
    unreadCount: 3,
    waitingMinutes: 250,
    tags: ["suporte", "urgente"],
    status: "aguardando_voce",
    ai: {
      resumo: "App fora do ar desde 7h. Cliente cobra SLA e pediu retorno do gerente de conta.",
      palavrasChave: ["app fora do ar", "SLA", "gerente de conta"],
      urgencia: "high",
      sentimento: "angry",
      proximaAcao: "Acionar plantão de infra e ligar para o cliente em até 15 min.",
      task: "Acionar plantão e ligar para Rodrigo Mendes",
    },
  },
  {
    id: "c6",
    name: "Patrícia Lima",
    phone: "+55 51 99432-2210",
    avatarHue: 320,
    lastMessageAt: iso(11, 5),
    unreadCount: 0,
    waitingMinutes: 0,
    tags: ["retorno"],
    status: "aguardando_cliente",
    ai: {
      resumo: "Confirmou reunião amanhã às 14h. Vai trazer contrato assinado.",
      palavrasChave: ["reunião amanhã 14h", "contrato assinado"],
      urgencia: "low",
      sentimento: "happy",
      proximaAcao: "Preparar pauta da reunião e enviar lembrete amanhã 9h.",
      task: "Preparar pauta da reunião com Patrícia Lima",
    },
  },
  {
    id: "c7",
    name: "Fernanda Castro",
    phone: "+55 11 98800-7711",
    avatarHue: 195,
    lastMessageAt: iso(6, 30),
    unreadCount: 1,
    waitingMinutes: 320,
    tags: ["venda", "retorno"],
    status: "aguardando_voce",
    ai: {
      resumo: "Pediu nova proposta com escopo reduzido. Aguarda há mais de 5h sem retorno.",
      palavrasChave: ["proposta", "escopo reduzido", "esquecida"],
      urgencia: "high",
      sentimento: "frustrated",
      proximaAcao: "Pedir desculpas pela demora e enviar nova proposta hoje.",
      task: "Refazer proposta com escopo reduzido — Fernanda Castro",
    },
  },
  {
    id: "c8",
    name: "Lucas Almeida",
    phone: "+55 11 98123-4501",
    avatarHue: 100,
    lastMessageAt: iso(10, 5),
    unreadCount: 0,
    waitingMinutes: 0,
    tags: ["suporte"],
    status: "resolvido",
    ai: {
      resumo: "Dúvida sobre integração via API resolvida com link da documentação.",
      palavrasChave: ["api", "documentação", "resolvido"],
      urgencia: "none",
      sentimento: "happy",
      proximaAcao: "Acompanhar em 48h para confirmar implementação.",
      task: "Follow-up de integração — Lucas Almeida",
    },
  },
];

export const mockMessages: Message[] = [
  // João
  { id: "m1", clientId: "c1", direction: "in", body: "Bom dia! Consegue me passar o orçamento da reforma?", timestamp: iso(8, 20), read: true },
  { id: "m2", clientId: "c1", direction: "out", body: "Bom dia João, claro! Posso enviar até o fim do dia?", timestamp: iso(8, 35), read: true },
  { id: "m3", clientId: "c1", direction: "in", body: "Preciso até amanhã pq vou apresentar pro banco", timestamp: iso(9, 10), read: true },
  { id: "m4", clientId: "c1", direction: "in", body: "Tem opção de financiamento também?", timestamp: iso(10, 50), read: false },
  { id: "m5", clientId: "c1", direction: "in", body: "Estou aguardando, urgente", timestamp: iso(11, 12), read: false },
  // Maria
  { id: "m6", clientId: "c2", direction: "in", body: "Recebi cobrança duplicada do boleto, isso é abusivo", timestamp: iso(9, 30), read: false },
  { id: "m7", clientId: "c2", direction: "in", body: "Quero a 2ª via agora!", timestamp: iso(10, 40), read: false },
  // Carlos
  { id: "m8", clientId: "c3", direction: "in", body: "O sistema trava toda vez que gero o relatório mensal", timestamp: iso(9, 0), read: true },
  { id: "m9", clientId: "c3", direction: "out", body: "Já tentou reiniciar?", timestamp: iso(9, 5), read: true },
  { id: "m10", clientId: "c3", direction: "in", body: "Sim, continua igual. Pode mandar técnico?", timestamp: iso(9, 15), read: true },
  // Rodrigo
  { id: "m11", clientId: "c5", direction: "in", body: "Pessoal o app está fora desde 7h", timestamp: iso(7, 5), read: false },
  { id: "m12", clientId: "c5", direction: "in", body: "Estamos perdendo vendas", timestamp: iso(7, 30), read: false },
  { id: "m13", clientId: "c5", direction: "in", body: "Quero falar com o gerente de conta agora", timestamp: iso(7, 50), read: false },
];

export const mockTasks: Task[] = [
  {
    id: "t1",
    title: "Enviar proposta de reforma",
    clientId: "c1",
    clientName: "João Silva",
    priority: "high",
    status: "open",
    dueAt: iso(18, 0),
    source: "Pediu orçamento e financiamento, retorno amanhã.",
    createdAt: iso(11, 12),
  },
  {
    id: "t2",
    title: "Enviar 2ª via do boleto",
    clientId: "c2",
    clientName: "Maria Souza",
    priority: "high",
    status: "open",
    dueAt: iso(13, 0),
    source: "Cobrança duplicada, cliente irritada.",
    createdAt: iso(10, 40),
  },
  {
    id: "t3",
    title: "Abrir chamado N2 — sistema travando",
    clientId: "c3",
    clientName: "Carlos Pereira",
    priority: "medium",
    status: "doing",
    dueAt: iso(17, 0),
    source: "Travamento na geração de relatório.",
    createdAt: iso(9, 15),
  },
  {
    id: "t4",
    title: "Negociar desconto plano anual",
    clientId: "c4",
    clientName: "Ana Beatriz",
    priority: "medium",
    status: "open",
    source: "Pediu 15% de desconto.",
    createdAt: iso(8, 20),
  },
  {
    id: "t5",
    title: "Acionar plantão e ligar",
    clientId: "c5",
    clientName: "Rodrigo Mendes",
    priority: "high",
    status: "open",
    dueAt: iso(12, 0),
    source: "App fora do ar, SLA estourando.",
    createdAt: iso(7, 50),
  },
  {
    id: "t6",
    title: "Refazer proposta com escopo reduzido",
    clientId: "c7",
    clientName: "Fernanda Castro",
    priority: "high",
    status: "open",
    dueAt: iso(19, 0),
    source: "Mensagem de 5h sem resposta.",
    createdAt: iso(6, 30),
  },
  {
    id: "t7",
    title: "Preparar pauta da reunião",
    clientId: "c6",
    clientName: "Patrícia Lima",
    priority: "low",
    status: "open",
    dueAt: iso(20, 0),
    source: "Reunião amanhã 14h, contrato assinado.",
    createdAt: iso(11, 5),
  },
  {
    id: "t8",
    title: "Follow-up integração API",
    clientId: "c8",
    clientName: "Lucas Almeida",
    priority: "low",
    status: "snoozed",
    source: "Dúvida resolvida, confirmar em 48h.",
    createdAt: iso(10, 5),
  },
];

export const mockTimeline: TimelineEntry[] = [
  { id: "tl1", time: "06:30", clientId: "c7", clientName: "Fernanda Castro", summary: "Pediu nova proposta com escopo reduzido", tags: ["venda", "retorno"], urgency: "high" },
  { id: "tl2", time: "07:50", clientId: "c5", clientName: "Rodrigo Mendes", summary: "App fora do ar — exige gerente de conta", tags: ["suporte", "urgente"], urgency: "high" },
  { id: "tl3", time: "08:20", clientId: "c1", clientName: "João Silva", summary: "Quer orçamento de reforma com financiamento", tags: ["venda", "financeiro"], urgency: "high" },
  { id: "tl4", time: "09:15", clientId: "c3", clientName: "Carlos Pereira", summary: "Sistema travando ao gerar relatório", tags: ["suporte"], urgency: "medium" },
  { id: "tl5", time: "10:40", clientId: "c2", clientName: "Maria Souza", summary: "Cobrança duplicada, exige 2ª via agora", tags: ["cobranca", "urgente"], urgency: "high" },
  { id: "tl6", time: "11:05", clientId: "c6", clientName: "Patrícia Lima", summary: "Confirmou reunião amanhã 14h", tags: ["retorno"], urgency: "low" },
];

export const mockKpis: DailyKpis = {
  totalMessages: 127,
  unread: 11,
  waitingClients: 5,
  pendingTasks: 7,
  highPriority: 4,
  avgResponseMinutes: 38,
};

export const mockInsights: AIInsights = {
  topSubjects: [
    { label: "Cobrança", count: 9 },
    { label: "Suporte técnico", count: 7 },
    { label: "Vendas / Orçamentos", count: 6 },
    { label: "Renovações", count: 4 },
    { label: "Reuniões", count: 3 },
  ],
  mostUrgent: ["c5", "c2", "c1", "c7"],
  angryClients: ["c2", "c5"],
  salesOpportunities: ["c1", "c4", "c7"],
  forgottenMessages: ["c7", "c5"],
  importantFollowUps: ["c6", "c8", "c4"],
};

export const messagesByClient = (clientId: string): Message[] =>
  mockMessages
    .filter((m) => m.clientId === clientId)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

export const clientById = (id: string) => mockClients.find((c) => c.id === id);

export const responseTimeSeries = [
  { hour: "07h", min: 12 },
  { hour: "08h", min: 25 },
  { hour: "09h", min: 18 },
  { hour: "10h", min: 47 },
  { hour: "11h", min: 38 },
  { hour: "12h", min: 22 },
];

export const messageVolumeSeries = [
  { hour: "07h", in: 14, out: 10 },
  { hour: "08h", in: 22, out: 18 },
  { hour: "09h", in: 19, out: 17 },
  { hour: "10h", in: 28, out: 12 },
  { hour: "11h", in: 31, out: 19 },
  { hour: "12h", in: 13, out: 9 },
];
