"use client";

import { useState, useTransition } from "react";
import { moveOnAnyway } from "@/app/actions";

type Props = {
  /** The round that had symptoms. */
  week: number;
  attempt: number;
  /** The week that would unlock, or null if this is the last week. */
  nextWeek: number | null;
  /** Hide the full explanation once she's started the repeat. */
  started: boolean;
};

export default function RepeatBanner({ week, attempt, nextWeek, started }: Props) {
  const [confirmed, setConfirmed] = useState(started);
  const [asking, setAsking] = useState(false);
  const [pending, start] = useTransition();

  const moveOn = () => start(() => moveOnAnyway(week, attempt));
  const moveOnLabel = nextWeek ? `Move on to Week ${nextWeek} anyway` : `Finish Week ${week} anyway`;

  if (asking) {
    return (
      <div className="card mb-5 px-5 py-4" role="alertdialog" aria-label="Move on anyway?">
        <p className="font-cond text-2xl font-extrabold leading-tight">{nextWeek ? `Start Week ${nextWeek}?` : `Finish Week ${week}?`}</p>
        <p className="mt-1 text-lg">
          Symptoms showed up in Week {week}. Moving on is fine if they were a one-off. If they keep coming back, check in with
          your pelvic floor PT.
        </p>
        <div className="mt-4 flex flex-col gap-2.5">
          <button onClick={moveOn} disabled={pending} className="flash-btn bg-accent py-3 text-xl text-accent-text disabled:opacity-60">
            {pending ? "Saving…" : nextWeek ? `Yes, start Week ${nextWeek}` : "Yes, mark it done"}
          </button>
          <button onClick={() => setAsking(false)} className="flash-btn bg-surface-2 py-3 text-xl text-text">
            Keep repeating Week {week}
          </button>
        </div>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border-[3px] border-line bg-surface-2 px-4 py-2.5 text-text">
        <span className="font-cond text-lg font-bold">
          Repeating Week {week} · Round {attempt + 1}
        </span>
        <button onClick={() => setAsking(true)} className="text-base font-semibold underline">
          Move on anyway
        </button>
      </div>
    );
  }

  return (
    <div className="card mb-5 overflow-hidden">
      <div className="border-b-[3px] border-line bg-gold px-5 py-2.5 text-ink">
        <p className="font-cond text-lg font-extrabold uppercase tracking-wide">Symptoms logged in Week {week}</p>
      </div>
      <div className="px-5 py-4">
        <p className="text-lg leading-relaxed">
          {nextWeek ? `Week ${nextWeek} unlocks after a symptom-free week.` : "This week counts as done once it's symptom-free."} Repeating Week{" "}
          {week} gives the pelvic floor more time at this level.
        </p>
        <div className="mt-4 flex flex-col gap-2.5">
          <button onClick={() => setConfirmed(true)} className="flash-btn bg-accent py-3.5 text-xl text-accent-text">
            Repeat this week
          </button>
          <button onClick={() => setAsking(true)} className="py-1.5 text-lg font-semibold text-muted underline">
            {moveOnLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
