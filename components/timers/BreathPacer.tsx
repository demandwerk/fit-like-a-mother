"use client";

import { useCallback, useEffect } from "react";
import type { Cue } from "../feedback";
import { useWakeLock } from "../feedback";
import Controls from "./Controls";
import { fmt, useClock, useOnChange } from "./useClock";

type Props = {
  durationSec: number;
  inhaleSec: number;
  exhaleSec: number;
  cue: (c: Cue) => void;
  onComplete: () => void;
};

export default function BreathPacer({ durationSec, inhaleSec, exhaleSec, cue, onComplete }: Props) {
  const { running, elapsed, start, pause, reset } = useClock();
  const finished = elapsed >= durationSec;
  useWakeLock(running);

  const cycle = inhaleSec + exhaleSec;
  const inCycle = elapsed % cycle;
  const inhaling = inCycle < inhaleSec;
  // 0 → 1 while inhaling, 1 → 0 while exhaling, eased.
  const raw = inhaling ? inCycle / inhaleSec : 1 - (inCycle - inhaleSec) / exhaleSec;
  const eased = 0.5 - Math.cos(Math.PI * raw) / 2;
  const scale = elapsed === 0 || finished ? 0.62 : 0.55 + 0.45 * eased;

  useOnChange(inhaling, useCallback((v: boolean) => cue(v ? "inhale" : "exhale"), [cue]), running);

  useEffect(() => {
    if (running && finished) {
      pause();
      cue("done");
      onComplete();
    }
  }, [running, finished, pause, cue, onComplete]);

  const go = () => {
    if (elapsed === 0) cue("inhale");
    start();
  };

  const label = finished ? "Nice work" : elapsed === 0 ? "Ready" : inhaling ? "Inhale" : "Exhale + lift";
  const sub = finished ? `${durationSec >= 60 && durationSec % 60 === 0 ? `${durationSec / 60} minute${durationSec === 60 ? "" : "s"}` : `${durationSec} seconds`} done` : elapsed === 0 ? `${inhaleSec}s in · ${exhaleSec}s out` : inhaling ? "Expand belly, ribs, pelvic floor" : "Lift the pelvic floor, draw in";

  return (
    <div className="text-center">
      <div className="relative mx-auto flex aspect-square w-56 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-[3px] border-dashed border-line/40" />
        <div
          className="absolute inset-0 rounded-full border-[4px] border-line"
          style={{
            transform: `scale(${scale})`,
            background: inhaling || elapsed === 0 ? "var(--teal)" : "var(--gold)",
            boxShadow: "inset 0 0 0 10px rgba(255,255,255,.15)",
            transition: running ? "background-color 600ms" : "transform 300ms, background-color 600ms",
          }}
        />
        <div className="relative z-10">
          <div
            className="font-cond text-4xl font-extrabold uppercase tracking-wide text-cream"
            style={{ textShadow: "2px 2px 0 var(--ink)" }}
          >
            {label}
          </div>
        </div>
      </div>
      <p className="mt-3 text-lg font-medium text-muted">{sub}</p>
      <p className="mt-1 font-cond text-3xl font-bold tabular-nums">{fmt(durationSec - elapsed)}</p>
      <Controls
        running={running}
        started={elapsed > 0}
        finished={finished}
        onStart={go}
        onPause={pause}
        onReset={reset}
      />
    </div>
  );
}
