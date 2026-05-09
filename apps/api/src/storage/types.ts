export interface ClientRow {
  id: string;
  name: string;
  phone: string;
  avatar_hue: number;
  status: string;
  last_message_at: string;
  unread_count: number;
  waiting_minutes: number;
  tags: string[];
}

export interface MessageRow {
  id: string;
  client_id: string;
  external_id: string | null;
  direction: "in" | "out";
  body: string;
  timestamp: string;
  read: boolean;
}

export interface TaskRow {
  id: string;
  client_id: string;
  title: string;
  priority: "high" | "medium" | "low" | "none";
  status: "open" | "doing" | "done" | "snoozed";
  source: string | null;
  due_at: string | null;
  created_at: string;
}

export interface AISummaryInput {
  resumo: string;
  palavras_chave: string[];
  urgencia: TaskRow["priority"];
  sentimento: "happy" | "neutral" | "frustrated" | "angry";
  proxima_acao: string;
  task: string;
}

export interface KpisRow {
  total_messages: number;
  unread: number;
  waiting_clients: number;
  pending_tasks: number;
  high_priority: number;
  avg_response_minutes: number;
}

export interface TimelineRow {
  id: string;
  time: string;
  client_id: string;
  client_name: string;
  summary: string;
  urgency: TaskRow["priority"];
}

export interface Storage {
  clients: {
    upsertByPhone(phone: string, name: string): Promise<ClientRow>;
    list(filter?: { status?: string }): Promise<ClientRow[]>;
  };
  messages: {
    insert(opts: {
      clientId: string;
      direction: "in" | "out";
      body: string;
      timestamp: Date;
      externalId?: string;
    }): Promise<MessageRow | null>;
    listByClient(clientId: string, limit?: number): Promise<MessageRow[]>;
  };
  tasks: {
    create(opts: {
      clientId: string;
      title: string;
      priority: TaskRow["priority"];
      source?: string;
      dueAt?: Date;
    }): Promise<TaskRow>;
    list(): Promise<TaskRow[]>;
    updateStatus(id: string, status: TaskRow["status"]): Promise<TaskRow | null>;
  };
  summaries: {
    save(clientId: string, s: AISummaryInput): Promise<void>;
  };
  insights: {
    kpis(): Promise<KpisRow>;
    timeline(): Promise<TimelineRow[]>;
    ai(): Promise<{
      topSubjects: { label: string; count: number }[];
      mostUrgent: string[];
      angryClients: string[];
      salesOpportunities: string[];
      forgottenMessages: string[];
      importantFollowUps: string[];
    }>;
  };
}
