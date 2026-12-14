"use client";

import { useCallback, useEffect, useState } from "react";
import type { Cue } from "../feedback";
import { useWakeLock } from "../feedback";
import Controls from "./Controls";
import Ring from "./Ring";
import { useClock, useOnChange } from "./useClock";

type Props = {
  reps: number;
  holdSec: number;
  minHoldSec: number;
  maxHoldSec: number;
  relaxSec: number;
  /** Remembers this device's chosen hold length per exercise + default. */
  storageKey: string;
  cue: (c: Cue) => void;
  onComplete: () => void;
};

const LEAD_IN = 3;

export default function HoldTimer({ reps, holdSec: defaultHold, minHoldSec, maxHoldSec, relaxSec, storageKey, cue, onComplete }: Props) {
  const HOLD_KEY = `flam:holdSec:${storageKey}`;
  const [hold, setHold] = useState(defaultHold);
  const { running, elapsed, start, pause, reset } = useClock();
  useWakeLock(running);

  useEffect(() => {
    const saved = Number(localStorage.getItem(HOLD_KEY));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore this device's last hold length
    if (saved >= minHoldSec && saved <= maxHoldSec) setHold(saved);
  }, [HOLD_KEY, minHoldSec, maxHoldSec]);

  const changeHold = (d: number) => {
    const v = Math.min(maxHoldSec, Math.max(minHoldSec, hold + d));
    setHold(v);
    localStorage.setItem(HOLD_KEY, String(v));
  };

  const per = hold + relaxSec;
  const total = LEAD_IN + reps * per;
  const finished = elapsed >= total;
  const t = elapsed - LEAD_IN;
  const rep = t < 0 ? 0 : Math.min(reps, Math.floor(t / per) + 1);
  const inRep = t < 0 ? 0 : t - (rep - 1) * per;
  const phase: "ready" | "hold" | "relax" | "done" = finished ? "done" : t < 0 ? "ready" : inRep < hold ? "hold" : "relax";
  const phaseLeft = phase === "ready" ? -t : phase === "hold" ? hold - inRep : phase === "relax" ? per - inRep : 0;
  const phaseLen = phase === "ready" ? LEAD_IN : phase === "hold" ? hold : relaxSec;

  useOnChange(
    phase,
    useCallback((p: string) => p !== "done" && cue(p === "hold" ? "hold" : p === "relax" ? "relax" : "start"), [cue]),
    running,
  );

  useEffect(() => {
    if (running && finished) {
      pause();
      cue("done");
      onComplete();
    }
  }, [running, finished, pause, cue, onComplete]);

  const label = { ready: "Get ready", hold: "Lift & hold", relax: "Relax fully", done: "All reps done" }[phase];
  const color = phase === "hold" ? "var(--red)" : phase === "relax" ? "var(--teal)" : "var(--gold)";

  return (
    <div className="text-center">
      {elapsed === 0 && (
        <div className="mb-5 flex items-center justify-center gap-4">
          <span className="font-cond text-lg font-bold uppercase tracking-wide text-muted">Hold</span>
          <button
            aria-label="Shorter hold"
            onClick={() => changeHold(-1)}
            disabled={hold <= minHoldSec}
            className="flash-btn size-12 bg-surface text-2xl text-text disabled:opacity-40"
          >
            −
          </button>
          <span className="w-16 font-cond text-3xl font-extrabold tabular-nums">{hold}s</span>
          <button
            aria-label="Longer hold"
            onClick={() => changeHold(1)}
            disabled={hold >= maxHoldSec}
            className="flash-btn size-12 bg-surface text-2xl text-text disabled:opacity-40"
          >
            +
          </button>
        </div>
      )}
      <Ring progress={phase === "done" ? 1 : elapsed === 0 ? 0 : 1 - phaseLeft / phaseLen} color={color}>
        <div className="font-cond text-3xl font-extrabold uppercase tracking-wide">{elapsed === 0 ? `${hold}s hold` : label}</div>
        {phase !== "done" && elapsed > 0 && (
          <div className="font-cond text-6xl font-extrabold tabular-nums leading-none">{Math.ceil(phaseLeft)}</div>
        )}
        <div className="mt-1 text-lg font-semibold text-muted">
          Rep {Math.max(rep, elapsed === 0 ? 0 : 1) || 1} of {reps}
        </div>
      </Ring>
      <p className="mt-3 text-base text-muted">
        {hold}s hold · {relaxSec}s relax · {reps} reps
      </p>
      <Controls running={running} started={elapsed > 0} finished={finished} onStart={start} onPause={pause} onReset={reset} />
    </div>
  );
}
