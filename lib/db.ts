import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DB = PostgresJsDatabase<typeof schema>;
const globalForDb = globalThis as unknown as { db?: DB };

/** Connects lazily, so builds don't need DATABASE_URL. */
function getDb(): DB {
  if (globalForDb.db) return globalForDb.db;
  const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL is not set. Connect the Neon database to this Vercel project.");
  // prepare: false keeps it compatible with Neon's pooled (PgBouncer) URL.
  const sql = postgres(url, { prepare: false, max: 5 });
  globalForDb.db = drizzle(sql, { schema });
  return globalForDb.db;
}

export const db = new Proxy({} as DB, {
  get(_t, prop) {
    const real = getDb();
    const value = Reflect.get(real, prop);
    return typeof value === "function" ? value.bind(real) : value;
  },
});
