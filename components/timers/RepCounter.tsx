"use client";

import { useState } from "react";
import type { Cue } from "../feedback";

type Props = { sets: number; reps: number; perSide?: boolean; cue: (c: Cue) => void; onComplete: () => void };

export default function RepCounter({ sets, reps, perSide, cue, onComplete }: Props) {
  const sides = perSide ? 2 : 1;
  const totalSteps = sets * sides; // one "step" = reps on one side of one set
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  const done = step >= totalSteps;
  const set = Math.floor(step / sides) + 1;
  const side = perSide ? (step % 2 === 0 ? "Left" : "Right") : null;

  const tap = () => {
    if (done) return;
    const next = count + 1;
    if (next >= reps) {
      const nextStep = step + 1;
      setStep(nextStep);
      setCount(0);
      if (nextStep >= totalSteps) {
        cue("done");
        onComplete();
      } else cue(perSide && nextStep % 2 === 1 ? "relax" : "rest");
    } else {
      setCount(next);
      cue("beat");
    }
  };

  const undo = () => {
    if (count > 0) setCount(count - 1);
    else if (step > 0) {
      setStep(step - 1);
      setCount(reps - 1);
    }
  };

  return (
    <div className="text-center">
      <p className="mb-4 font-cond text-2xl font-bold">
        {done ? "All sets done" : `Set ${set} of ${sets}${side ? ` · ${side} side` : ""}`}
      </p>
      <button
        onClick={tap}
        disabled={done}
        aria-label="Count a rep"
        className="mx-auto flex aspect-square w-56 flex-col items-center justify-center rounded-full border-[4px] border-line bg-gold text-ink shadow-[5px_5px_0_var(--line)] transition-transform active:translate-x-[5px] active:translate-y-[5px] active:shadow-none disabled:bg-teal disabled:text-on-teal"
      >
        <span className="font-cond text-8xl font-extrabold tabular-nums leading-none">{done ? "✓" : count}</span>
        {!done && <span className="font-cond text-xl font-bold uppercase tracking-wide">of {reps} · tap</span>}
      </button>
      <div className="mt-5 flex justify-center gap-3">
        <button onClick={undo} disabled={step === 0 && count === 0} className="flash-btn bg-surface px-5 py-2.5 text-lg text-text disabled:opacity-40">
          Undo
        </button>
        {(step > 0 || count > 0) && (
          <button
            onClick={() => {
              setStep(0);
              setCount(0);
            }}
            className="flash-btn bg-surface px-5 py-2.5 text-lg text-text"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
