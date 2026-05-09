import { config } from "../config.js";
import { memoryStorage } from "./memory.js";
import { postgresStorage } from "./postgres.js";
import type { Storage } from "./types.js";

export const storage: Storage =
  config.storage === "memory" ? memoryStorage : postgresStorage;

export type { Storage };

if (config.storage === "memory") {
  console.log("[storage] using in-memory storage (dev). Set STORAGE=postgres to persist.");
} else {
  console.log("[storage] using postgres at", maskUrl(config.databaseUrl));
}

function maskUrl(u: string) {
  return u.replace(/:[^:@/]+@/, ":***@");
}
