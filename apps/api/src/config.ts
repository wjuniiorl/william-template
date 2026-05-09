import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  storage: (process.env.STORAGE ?? "memory") as "memory" | "postgres",
  databaseUrl: process.env.DATABASE_URL ?? "postgres://wad:wad@localhost:5432/wad",
  anthropic: {
    apiKey: process.env.ANTHROPIC_API_KEY,
    model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-6",
  },
  evolution: {
    baseUrl: process.env.EVOLUTION_BASE_URL,
    apiKey: process.env.EVOLUTION_API_KEY,
    instance: process.env.EVOLUTION_INSTANCE,
    webhookToken: process.env.EVOLUTION_WEBHOOK_TOKEN ?? "change-me",
  },
  jwtSecret: process.env.JWT_SECRET ?? "dev-secret-change-me",
};
