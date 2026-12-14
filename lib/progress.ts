import { getProtocol, protocols } from "@/content/protocols";
import type { Exercise, Protocol } from "@/content/types";

export type Slot = string; // "1" | "2" | "3" | "off-1" …
export type Finish = { week: number; session: Slot; finishedAt: string };
export type Tick = { week: number; session: Slot; exerciseId: string };

export const trainingSlots: Slot[] = ["1", "2", "3"];
export const offSlots = (p: Protocol): Slot[] =>
  Array.from({ length: p.offDaySet.count }, (_, i) => `off-${i + 1}`);

export const isOff = (slot: Slot) => slot.startsWith("off-");

export function slotLabel(slot: Slot): string {
  return isOff(slot) ? `Off day ${slot.slice(4)}` : `Session ${slot}`;
}

export function exercisesFor(p: Protocol, slot: Slot): Exercise[] | undefined {
  if (isOff(slot)) {
    const n = Number(slot.slice(4));
    return n >= 1 && n <= p.offDaySet.count ? p.offDaySet.exercises : undefined;
  }
  const i = Number(slot) - 1;
  return p.sessions[i]?.exercises;
}

export function isValidSlot(week: number, slot: Slot): boolean {
  const p = getProtocol(week);
  return !!p && !!exercisesFor(p, slot);
}

const key = (week: number, slot: Slot) => `${week}:${slot}`;

export function finishedSet(finishes: Finish[]): Set<string> {
  return new Set(finishes.map((f) => key(f.week, f.session)));
}

/** The next training session that hasn't been finished, in protocol order. */
export function nextTraining(finishes: Finish[]): { week: number; slot: Slot } | null {
  const done = finishedSet(finishes);
  for (const p of protocols) {
    for (const s of trainingSlots) if (!done.has(key(p.week, s))) return { week: p.week, slot: s };
  }
  return null;
}

/** The week she's on: the week of the next training session, or the last week if all are done. */
export function currentWeek(finishes: Finish[]): number {
  return nextTraining(finishes)?.week ?? protocols[protocols.length - 1].week;
}

export function nextOff(finishes: Finish[], week: number): Slot | null {
  const p = getProtocol(week);
  if (!p) return null;
  const done = finishedSet(finishes);
  return offSlots(p).find((s) => !done.has(key(week, s))) ?? null;
}

export function weekSummary(finishes: Finish[], week: number) {
  const p = getProtocol(week)!;
  const done = finishedSet(finishes);
  return {
    training: trainingSlots.filter((s) => done.has(key(week, s))).length,
    off: offSlots(p).filter((s) => done.has(key(week, s))).length,
    offTotal: p.offDaySet.count,
  };
}
