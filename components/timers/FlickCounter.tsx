"use client";

import { useCallback, useEffect } from "react";
import type { Cue } from "../feedback";
import { useWakeLock } from "../feedback";
import Controls from "./Controls";
import { useClock, useOnChange } from "./useClock";

type Props = { sets: number; reps: number; beatSec: number; restSec: number; cue: (c: Cue) => void; onComplete: () => void };

const LEAD_IN = 3;

export default function FlickCounter({ sets, reps, beatSec, restSec, cue, onComplete }: Props) {
  const { running, elapsed, start, pause, reset } = useClock();
  useWakeLock(running);

  const setLen = reps * beatSec;
  const total = LEAD_IN + sets * setLen + (sets - 1) * restSec;
  const finished = elapsed >= total;

  let t = elapsed - LEAD_IN;
  let set = 1;
  let state: "ready" | "flick" | "rest" | "done" = "ready";
  let count = 0;
  let restLeft = 0;
  let lift = false;
  if (finished) state = "done";
  else if (t >= 0) {
    while (true) {
      if (t < setLen) {
        state = "flick";
        count = Math.floor(t / beatSec) + 1;
        lift = t % beatSec < beatSec / 2;
        break;
      }
      t -= setLen;
      if (t < restSec) {
        state = "rest";
        restLeft = restSec - t;
        break;
      }
      t -= restSec;
      set++;
    }
  }

  const beatKey = state === "flick" ? `${set}-${count}` : state;
  useOnChange(beatKey, useCallback((k: string) => cue(k === "rest" ? "rest" : k === "done" ? "start" : "beat"), [cue]), running);

  useEffect(() => {
    if (running && finished) {
      pause();
      cue("done");
      onComplete();
    }
  }, [running, finished, pause, cue, onComplete]);

  return (
    <div className="text-center">
      <div className="mx-auto flex aspect-square w-52 items-center justify-center">
        <div
          className="flex size-full flex-col items-center justify-center rounded-full border-[4px] border-line transition-transform duration-100"
          style={{
            background: state === "flick" ? (lift ? "var(--red)" : "var(--surface-2)") : state === "rest" ? "var(--teal)" : "var(--surface-2)",
            transform: state === "flick" && lift ? "scale(0.9)" : "scale(1)",
            color: state === "flick" && lift ? "var(--accent-text)" : state === "rest" ? "var(--on-teal)" : "var(--text)",
          }}
        >
          {state === "flick" && (
            <>
              <div className="font-cond text-2xl font-extrabold uppercase tracking-wide">{lift ? "Lift" : "Release"}</div>
              <div className="font-cond text-7xl font-extrabold tabular-nums leading-none">{count}</div>
            </>
          )}
          {state === "rest" && (
            <>
              <div className="font-cond text-2xl font-extrabold uppercase tracking-wide">Rest</div>
              <div className="font-cond text-6xl font-extrabold tabular-nums leading-none">{Math.ceil(restLeft)}</div>
            </>
          )}
          {state === "ready" && (
            <div className="font-cond text-3xl font-extrabold uppercase tracking-wide">
              {elapsed > 0 ? `Ready… ${Math.ceil(LEAD_IN - elapsed)}` : "Ready"}
            </div>
          )}
          {state === "done" && <div className="font-cond text-3xl font-extrabold uppercase tracking-wide">Done</div>}
        </div>
      </div>
      <p className="mt-4 font-cond text-2xl font-bold">
        Set {Math.min(set, sets)} of {sets} · {reps} flicks
      </p>
      <Controls running={running} started={elapsed > 0} finished={finished} onStart={start} onPause={pause} onReset={reset} />
    </div>
  );
}
