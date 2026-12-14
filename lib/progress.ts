import { getProtocol, protocols } from "@/content/protocols";
import type { Exercise, Protocol } from "@/content/types";

export type Slot = string; // "1" | "2" | "3" | "off-1" …
export type Finish = { week: number; attempt: number; session: Slot; finishedAt: string };
export type Tick = { week: number; attempt: number; session: Slot; exerciseId: string };
/** One symptom check-in, reduced to "were any symptoms ticked?". */
export type LogFlag = { week: number; attempt: number; symptomatic: boolean };

export const trainingSlots: Slot[] = ["1", "2", "3"];
export const offSlots = (p: Protocol): Slot[] =>
  Array.from({ length: p.offDaySet.count }, (_, i) => `off-${i + 1}`);

export const isOff = (slot: Slot) => slot.startsWith("off-");
export const MAX_ROUNDS = 20;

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

export const runKey = (week: number, attempt: number) => `${week}:${attempt}`;
const key = (week: number, attempt: number, slot: Slot) => `${week}:${attempt}:${slot}`;
export const advanceKey = (week: number, attempt: number) => `advance:${week}:${attempt}`;

export function finishedSet(finishes: Finish[]): Set<string> {
  return new Set(finishes.map((f) => key(f.week, f.attempt, f.session)));
}
export const isFinished = (done: Set<string>, week: number, attempt: number, slot: Slot) =>
  done.has(key(week, attempt, slot));

export type Plan = {
  /** The week + round she's on now. */
  week: number;
  attempt: number;
  /** Next unfinished training session in this round, or null if the round's 3 sessions are done. */
  nextSlot: Slot | null;
  /** Set when this round is a repeat because symptoms were logged in the previous round. */
  repeatingBecauseOf: { week: number; attempt: number } | null;
  /** All 3 sessions of the current round are done and it was symptom-free (or she moved on anyway), with no week after it. */
  allDone: boolean;
  /** Every round she's started, oldest first (for history views). */
  rounds: { week: number; attempt: number }[];
};

/**
 * Walks the protocol in order. A round is complete once its 3 training sessions are finished.
 * After a complete round: if any check-in in it had symptoms (and she hasn't chosen to move on
 * anyway), the same week repeats as a new round; otherwise the next week unlocks.
 */
export function computePlan(finishes: Finish[], logs: LogFlag[], advanced: Set<string>): Plan {
  const done = finishedSet(finishes);
  const symptomatic = new Set(logs.filter((l) => l.symptomatic).map((l) => runKey(l.week, l.attempt)));
  const rounds: Plan["rounds"] = [];
  let repeatingBecauseOf: Plan["repeatingBecauseOf"] = null;

  for (let i = 0; i < protocols.length; i++) {
    const week = protocols[i].week;
    for (let attempt = 1; attempt <= MAX_ROUNDS; attempt++) {
      rounds.push({ week, attempt });
      const nextSlot = trainingSlots.find((s) => !isFinished(done, week, attempt, s)) ?? null;
      if (nextSlot) return { week, attempt, nextSlot, repeatingBecauseOf, allDone: false, rounds };

      const mustRepeat = symptomatic.has(runKey(week, attempt)) && !advanced.has(advanceKey(week, attempt));
      if (mustRepeat && attempt < MAX_ROUNDS) {
        repeatingBecauseOf = { week, attempt };
        continue;
      }
      if (i === protocols.length - 1) {
        return { week, attempt, nextSlot: null, repeatingBecauseOf: null, allDone: true, rounds };
      }
      repeatingBecauseOf = null;
      break; // next week
    }
  }
  // Unreachable with at least one protocol; keeps TypeScript happy.
  const last = protocols[protocols.length - 1].week;
  return { week: last, attempt: 1, nextSlot: null, repeatingBecauseOf: null, allDone: true, rounds };
}

export function nextOff(finishes: Finish[], week: number, attempt: number): Slot | null {
  const p = getProtocol(week);
  if (!p) return null;
  const done = finishedSet(finishes);
  return offSlots(p).find((s) => !isFinished(done, week, attempt, s)) ?? null;
}

export function roundSummary(finishes: Finish[], week: number, attempt: number) {
  const p = getProtocol(week)!;
  const done = finishedSet(finishes);
  return {
    training: trainingSlots.filter((s) => isFinished(done, week, attempt, s)).length,
    off: offSlots(p).filter((s) => isFinished(done, week, attempt, s)).length,
    offTotal: p.offDaySet.count,
  };
}
