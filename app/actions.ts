"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { checklists, completions, sessionFinishes, symptomLogs } from "@/lib/schema";
import { isValidSlot } from "@/lib/progress";
import { AUTH_COOKIE, passcodeToken, safeEqual } from "@/lib/auth";
import { readiness } from "@/content/guide";

function assertSlot(week: number, session: string) {
  if (!Number.isInteger(week) || !isValidSlot(week, session)) throw new Error("Unknown session");
}

export async function setExerciseDone(week: number, session: string, exerciseId: string, done: boolean) {
  assertSlot(week, session);
  if (done) {
    await db.insert(completions).values({ week, session, exerciseId }).onConflictDoNothing();
  } else {
    await db
      .delete(completions)
      .where(and(eq(completions.week, week), eq(completions.session, session), eq(completions.exerciseId, exerciseId)));
  }
  revalidatePath("/", "layout");
}

export type CheckIn = {
  leaking: boolean;
  heaviness: boolean;
  doming: boolean;
  pain: boolean;
  notes: string;
  /** Her local date, YYYY-MM-DD. */
  date: string;
};

export async function finishSession(week: number, session: string, checkIn: CheckIn | null) {
  assertSlot(week, session);
  await db.insert(sessionFinishes).values({ week, session }).onConflictDoNothing();
  if (checkIn) {
    const date = /^\d{4}-\d{2}-\d{2}$/.test(checkIn.date) ? checkIn.date : new Date().toISOString().slice(0, 10);
    await db.insert(symptomLogs).values({
      week,
      session,
      date,
      leaking: !!checkIn.leaking,
      heaviness: !!checkIn.heaviness,
      doming: !!checkIn.doming,
      pain: !!checkIn.pain,
      notes: checkIn.notes?.trim().slice(0, 2000) || null,
    });
  }
  revalidatePath("/", "layout");
}

export async function reopenSession(week: number, session: string) {
  assertSlot(week, session);
  await db.delete(sessionFinishes).where(and(eq(sessionFinishes.week, week), eq(sessionFinishes.session, session)));
  revalidatePath("/", "layout");
}

const checklistKeys = new Set(readiness.items.map((i) => i.key));

export async function setChecklist(key: string, checked: boolean) {
  if (!checklistKeys.has(key)) throw new Error("Unknown item");
  await db
    .insert(checklists)
    .values({ key, checked })
    .onConflictDoUpdate({ target: checklists.key, set: { checked, updatedAt: new Date() } });
  revalidatePath("/readiness");
}

export async function deleteLog(id: number) {
  await db.delete(symptomLogs).where(eq(symptomLogs.id, id));
  revalidatePath("/log");
}

export async function unlock(_prev: string | null, formData: FormData): Promise<string | null> {
  const expected = process.env.APP_PASSCODE;
  if (!expected) return "APP_PASSCODE isn't set on the server.";
  const given = String(formData.get("passcode") ?? "");
  if (!safeEqual(given, expected)) {
    await new Promise((r) => setTimeout(r, 800));
    return "That's not it. Try again.";
  }
  (await cookies()).set(AUTH_COOKIE, await passcodeToken(expected), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 400,
  });
  redirect("/");
}

