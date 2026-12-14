import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "./db";
import { checklists, completions, sessionFinishes, symptomLogs } from "./schema";
import type { Finish, Tick } from "./progress";

export async function getFinishes(): Promise<Finish[]> {
  const rows = await db.select().from(sessionFinishes);
  return rows.map((r) => ({ week: r.week, session: r.session, finishedAt: r.finishedAt.toISOString() }));
}

export async function getTicks(week: number, session?: string): Promise<Tick[]> {
  const where = session
    ? and(eq(completions.week, week), eq(completions.session, session))
    : eq(completions.week, week);
  const rows = await db
    .select({ week: completions.week, session: completions.session, exerciseId: completions.exerciseId })
    .from(completions)
    .where(where);
  return rows;
}

export async function getLogs(limit?: number) {
  const q = db.select().from(symptomLogs).orderBy(desc(symptomLogs.createdAt));
  return limit ? q.limit(limit) : q;
}

export async function getChecklist(): Promise<Record<string, boolean>> {
  const rows = await db.select().from(checklists);
  return Object.fromEntries(rows.map((r) => [r.key, r.checked]));
}
