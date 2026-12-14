import "server-only";
import { sql } from "drizzle-orm";
import { db } from "./db";

/**
 * Brings the database up to date using the app's own connection, so updates can't land in the
 * wrong Neon branch. Every statement is idempotent: it only adds what's missing, never drops data.
 * Runs once per server instance.
 */
const steps = [
  // 0000: base tables (no-ops if they exist)
  sql`CREATE TABLE IF NOT EXISTS "checklists" ("key" text PRIMARY KEY NOT NULL, "checked" boolean DEFAULT false NOT NULL, "updated_at" timestamp with time zone DEFAULT now() NOT NULL)`,
  sql`CREATE TABLE IF NOT EXISTS "completions" ("week" integer NOT NULL, "session" text NOT NULL, "exercise_id" text NOT NULL, "completed_at" timestamp with time zone DEFAULT now() NOT NULL, CONSTRAINT "completions_week_session_exercise_id_pk" PRIMARY KEY("week","session","exercise_id"))`,
  sql`CREATE TABLE IF NOT EXISTS "session_finishes" ("week" integer NOT NULL, "session" text NOT NULL, "finished_at" timestamp with time zone DEFAULT now() NOT NULL, CONSTRAINT "session_finishes_week_session_pk" PRIMARY KEY("week","session"))`,
  sql`CREATE TABLE IF NOT EXISTS "symptom_logs" ("id" serial PRIMARY KEY NOT NULL, "date" date NOT NULL, "week" integer NOT NULL, "session" text NOT NULL, "leaking" boolean DEFAULT false NOT NULL, "heaviness" boolean DEFAULT false NOT NULL, "doming" boolean DEFAULT false NOT NULL, "pain" boolean DEFAULT false NOT NULL, "notes" text, "created_at" timestamp with time zone DEFAULT now() NOT NULL)`,
  // 0001: rounds
  sql`ALTER TABLE "completions" ADD COLUMN IF NOT EXISTS "attempt" integer DEFAULT 1 NOT NULL`,
  sql`ALTER TABLE "session_finishes" ADD COLUMN IF NOT EXISTS "attempt" integer DEFAULT 1 NOT NULL`,
  sql`ALTER TABLE "symptom_logs" ADD COLUMN IF NOT EXISTS "attempt" integer DEFAULT 1 NOT NULL`,
  sql`DO $$ BEGIN
    IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'completions_week_session_exercise_id_pk') THEN
      ALTER TABLE "completions" DROP CONSTRAINT "completions_week_session_exercise_id_pk";
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'completions_week_attempt_session_exercise_id_pk') THEN
      ALTER TABLE "completions" ADD CONSTRAINT "completions_week_attempt_session_exercise_id_pk" PRIMARY KEY ("week","attempt","session","exercise_id");
    END IF;
    IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'session_finishes_week_session_pk') THEN
      ALTER TABLE "session_finishes" DROP CONSTRAINT "session_finishes_week_session_pk";
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'session_finishes_week_attempt_session_pk') THEN
      ALTER TABLE "session_finishes" ADD CONSTRAINT "session_finishes_week_attempt_session_pk" PRIMARY KEY ("week","attempt","session");
    END IF;
  END $$`,
];

let ready: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  ready ??= (async () => {
    for (const step of steps) await db.execute(step);
  })().catch((err) => {
    ready = null; // retry on the next request
    throw err;
  });
  return ready;
}
