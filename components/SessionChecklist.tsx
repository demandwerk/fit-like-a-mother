"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Exercise } from "@/content/types";
import { finishSession, reopenSession, setExerciseDone, type CheckIn } from "@/app/actions";
import Check from "./Check";
import CheckInSheet from "./CheckInSheet";
import ExerciseSheet from "./ExerciseSheet";

type Props = {
  week: number;
  /** Round of the week (1 unless the week is being repeated). */
  attempt: number;
  slot: string;
  exercises: Exercise[];
  ticked: string[];
  finished: boolean;
  /** Where to go after "Done" (e.g. back to Today). */
  afterFinishHref?: string;
};

export default function SessionChecklist({ week, attempt, slot, exercises, ticked, finished, afterFinishHref }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [optimistic, setOptimistic] = useOptimistic(new Set(ticked), (s: Set<string>, [id, on]: [string, boolean]) => {
    const n = new Set(s);
    if (on) n.add(id);
    else n.delete(id);
    return n;
  });
  const [openId, setOpenId] = useState<string | null>(null);
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = (id: string, on: boolean) =>
    startTransition(async () => {
      setOptimistic([id, on]);
      try {
        setError(null);
        await setExerciseDone(week, attempt, slot, id, on);
      } catch {
        setError("Couldn't save that tick. Check your connection and try again.");
      }
    });

  const finish = async (checkIn: CheckIn | null) => {
    setSaving(true);
    try {
      await finishSession(week, attempt, slot, checkIn);
      setCheckInOpen(false);
      if (afterFinishHref) router.replace(afterFinishHref, { scroll: true });
      else router.refresh();
    } catch {
      setError("Couldn't save. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  const count = exercises.filter((e) => optimistic.has(e.id)).length;
  const allDone = count === exercises.length;
  const open = exercises.find((e) => e.id === openId) ?? null;

  return (
    <div>
      <ol className="space-y-3">
        {exercises.map((ex, i) => {
          const on = optimistic.has(ex.id);
          return (
            <li key={ex.id} className={`card flex items-stretch overflow-hidden transition-opacity ${on ? "opacity-80" : ""}`}>
              <button
                onClick={() => toggle(ex.id, !on)}
                aria-label={`${on ? "Untick" : "Tick"} ${ex.name}`}
                aria-pressed={on}
                className="flex items-center border-r-[3px] border-dashed border-line/25 px-3.5 active:bg-surface-2"
              >
                <Check checked={on} />
              </button>
              <button onClick={() => setOpenId(ex.id)} className="flex min-h-20 flex-1 items-center gap-3 px-4 py-3 text-left active:bg-surface-2">
                <div className="flex-1">
                  <div className={`font-cond text-[1.4rem] font-bold leading-snug ${on ? "line-through decoration-2" : ""}`}>
                    <span className="mr-1.5 text-muted">{i + 1}.</span>
                    {ex.name}
                  </div>
                  <div className="text-lg font-semibold text-red">{ex.dose}</div>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-[2.5px] border-line bg-teal text-on-teal" aria-hidden>
                  {ex.timer && ex.timer.kind !== "reps" ? <ClockIcon /> : <PlayIcon />}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {error && <p className="mt-3 rounded-xl bg-red px-4 py-3 text-lg font-semibold text-accent-text">{error}</p>}

      <div className="mt-6">
        {finished ? (
          <div className="card flex items-center justify-between gap-3 px-5 py-4">
            <div className="font-cond text-2xl font-extrabold uppercase">✓ Finished</div>
            <button onClick={() => startTransition(() => reopenSession(week, attempt, slot))} className="text-lg font-semibold text-muted underline">
              Reopen
            </button>
          </div>
        ) : (
          <button
            onClick={() => setCheckInOpen(true)}
            className={`flash-btn w-full py-5 text-3xl ${allDone ? "bg-accent text-accent-text" : "bg-surface text-text"}`}
          >
            Done {count < exercises.length && <span className="text-xl opacity-70">({count}/{exercises.length})</span>}
          </button>
        )}
      </div>

      <ExerciseSheet
        exercise={open}
        done={open ? optimistic.has(open.id) : false}
        onClose={() => setOpenId(null)}
        onDone={(d) => open && toggle(open.id, d)}
      />
      <CheckInSheet open={checkInOpen} onClose={() => setCheckInOpen(false)} onSubmit={finish} pending={saving} />
    </div>
  );
}

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2M9 2h6" />
  </svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);
