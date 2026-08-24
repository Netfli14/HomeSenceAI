import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export async function getDb() {
  // Keep the Cloudflare-only module out of the Node/Vercel module graph.
  // Sites still resolves it at request time, while Vercel can render the
  // public, device-local demo without requiring a D1 binding.
  const loadRuntimeModule = new Function(
    "specifier",
    "return import(specifier)",
  ) as (specifier: string) => Promise<{ env: { DB?: D1Database } }>;
  const { env } = await loadRuntimeModule("cloudflare:workers");

  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable. Set the `d1` field in .openai/hosting.json to `DB` or let your control plane inject the real binding values before using the database."
    );
  }

  return drizzle(env.DB, { schema });
}
