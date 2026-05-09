export type Urgency = "high" | "medium" | "low" | "none";
export type Sentiment = "happy" | "neutral" | "frustrated" | "angry";
export type TaskStatus = "open" | "doing" | "done" | "snoozed";
export type AutoTag =
  | "venda"
  | "suporte"
  | "cobranca"
  | "urgente"
  | "retorno"
  | "financeiro";

export interface Message {
  id: string;
  clientId: string;
  direction: "in" | "out";
  body: string;
  timestamp: string; // ISO
  read: boolean;
}

export interface AISummary {
  resumo: string;
  palavrasChave: string[];
  urgencia: Urgency;
  sentimento: Sentiment;
  proximaAcao: string;
  task?: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  avatarHue: number; // 0-360 for deterministic avatar color
  lastMessageAt: string;
  unreadCount: number;
  waitingMinutes: number; // minutes since last inbound without reply
  tags: AutoTag[];
  ai: AISummary;
  status: "novo" | "em_atendimento" | "aguardando_cliente" | "aguardando_voce" | "resolvido";
}

export interface Task {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  priority: Urgency;
  status: TaskStatus;
  dueAt?: string;
  notes?: string;
  source: string; // resumo da conversa de origem
  createdAt: string;
}

export interface TimelineEntry {
  id: string;
  time: string; // HH:mm
  clientId: string;
  clientName: string;
  summary: string;
  tags: AutoTag[];
  urgency: Urgency;
}

export interface DailyKpis {
  totalMessages: number;
  unread: number;
  waitingClients: number;
  pendingTasks: number;
  highPriority: number;
  avgResponseMinutes: number;
}

export interface AIInsights {
  topSubjects: { label: string; count: number }[];
  mostUrgent: string[]; // client ids
  angryClients: string[];
  salesOpportunities: string[];
  forgottenMessages: string[];
  importantFollowUps: string[];
}
