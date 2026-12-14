"use client";

import { useCallback, useEffect } from "react";
import type { Cue } from "../feedback";
import { useWakeLock } from "../feedback";
import Controls from "./Controls";
import Ring from "./Ring";
import { useClock, useOnChange } from "./useClock";

type Props = {
  sets: number;
  seconds: number;
  perSide?: boolean;
  restSec: number;
  cue: (c: Cue) => void;
  onComplete: () => void;
};

const LEAD_IN = 3;

/** Count-down holds (e.g. side plank), optionally left then right, with rests between. */
export default function TimedHold({ sets, seconds, perSide, restSec, cue, onComplete }: Props) {
  const { running, elapsed, start, pause, reset } = useClock();
  useWakeLock(running);

  const sides = perSide ? 2 : 1;
  const holds = sets * sides;
  const total = LEAD_IN + holds * seconds + (holds - 1) * restSec;
  const finished = elapsed >= total;

  // Walk the timeline: lead-in, then hold / rest / hold …
  let phase: "ready" | "hold" | "rest" | "done" = "ready";
  let index = 0; // which hold (0-based)
  let left = LEAD_IN - elapsed;
  let len = LEAD_IN;
  if (finished) phase = "done";
  else if (elapsed >= LEAD_IN) {
    let t = elapsed - LEAD_IN;
    index = 0;
    while (true) {
      if (t < seconds) {
        phase = "hold";
        left = seconds - t;
        len = seconds;
        break;
      }
      t -= seconds;
      if (t < restSec) {
        phase = "rest";
        left = restSec - t;
        len = restSec;
        break;
      }
      t -= restSec;
      index++;
    }
  }

  const upcoming = phase === "rest" ? index + 1 : index;
  const set = Math.floor(upcoming / sides) + 1;
  const side = perSide ? (upcoming % 2 === 0 ? "Left" : "Right") : null;

  useOnChange(
    `${phase}-${index}`,
    useCallback((k: string) => !k.startsWith("done") && cue(k.startsWith("hold") ? "hold" : "relax"), [cue]),
    running,
  );

  useEffect(() => {
    if (running && finished) {
      pause();
      cue("done");
      onComplete();
    }
  }, [running, finished, pause, cue, onComplete]);

  const label = {
    ready: elapsed > 0 ? "Get ready" : `${seconds}s hold`,
    hold: "Hold",
    rest: side ? `Switch: ${side}` : "Rest",
    done: "All done",
  }[phase];

  return (
    <div className="text-center">
      <Ring
        progress={phase === "done" ? 1 : elapsed === 0 ? 0 : 1 - left / len}
        color={phase === "hold" ? "var(--red)" : phase === "rest" ? "var(--teal)" : "var(--gold)"}
      >
        <div className="font-cond text-3xl font-extrabold uppercase tracking-wide">{label}</div>
        {elapsed > 0 && phase !== "done" && (
          <div className="font-cond text-6xl font-extrabold tabular-nums leading-none">{Math.ceil(left)}</div>
        )}
        {phase !== "done" && (
          <div className="mt-1 text-base font-semibold text-muted">
            Set {Math.min(set, sets)} of {sets}
            {side ? ` · ${side}` : ""}
          </div>
        )}
      </Ring>
      <p className="mt-3 text-base text-muted">
        {seconds}s {perSide ? "per side" : "hold"} · {sets} sets · {restSec}s rest
      </p>
      <Controls running={running} started={elapsed > 0} finished={finished} onStart={start} onPause={pause} onReset={reset} />
    </div>
  );
}
