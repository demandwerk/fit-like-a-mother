import "server-only";
import { and, desc, eq, like } from "drizzle-orm";
import { db } from "./db";
import { ensureSchema } from "./ensure-schema";
import { checklists, completions, sessionFinishes, symptomLogs } from "./schema";
import { computePlan, type Finish, type LogFlag, type Tick } from "./progress";

export async function getFinishes(): Promise<Finish[]> {
  await ensureSchema();
  const rows = await db.select().from(sessionFinishes);
  return rows.map((r) => ({
    week: r.week,
    attempt: r.attempt,
    session: r.session,
    finishedAt: r.finishedAt.toISOString(),
  }));
}

export async function getTicks(week: number, attempt: number, session?: string): Promise<Tick[]> {
  await ensureSchema();
  const conds = [eq(completions.week, week), eq(completions.attempt, attempt)];
  if (session) conds.push(eq(completions.session, session));
  return db
    .select({
      week: completions.week,
      attempt: completions.attempt,
      session: completions.session,
      exerciseId: completions.exerciseId,
    })
    .from(completions)
    .where(and(...conds));
}

export async function getLogs(limit?: number) {
  await ensureSchema();
  const q = db.select().from(symptomLogs).orderBy(desc(symptomLogs.createdAt));
  return limit ? q.limit(limit) : q;
}

async function getLogFlags(): Promise<LogFlag[]> {
  await ensureSchema();
  const rows = await db
    .select({
      week: symptomLogs.week,
      attempt: symptomLogs.attempt,
      leaking: symptomLogs.leaking,
      heaviness: symptomLogs.heaviness,
      doming: symptomLogs.doming,
      pain: symptomLogs.pain,
    })
    .from(symptomLogs);
  return rows.map((r) => ({
    week: r.week,
    attempt: r.attempt,
    symptomatic: r.leaking || r.heaviness || r.doming || r.pain,
  }));
}

async function getAdvanced(): Promise<Set<string>> {
  await ensureSchema();
  const rows = await db
    .select({ key: checklists.key })
    .from(checklists)
    .where(and(like(checklists.key, "advance:%"), eq(checklists.checked, true)));
  return new Set(rows.map((r) => r.key));
}

/** Everything needed to work out where she is. */
export async function getProgress() {
  await ensureSchema();
  const [finishes, logs, advanced] = await Promise.all([getFinishes(), getLogFlags(), getAdvanced()]);
  return { finishes, plan: computePlan(finishes, logs, advanced) };
}

export async function getChecklist(): Promise<Record<string, boolean>> {
  await ensureSchema();
  const rows = await db.select().from(checklists);
  return Object.fromEntries(rows.map((r) => [r.key, r.checked]));
}
