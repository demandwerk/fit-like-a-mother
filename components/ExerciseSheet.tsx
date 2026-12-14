"use client";

import type { Exercise } from "@/content/types";
import { useFeedback } from "./feedback";
import Sheet from "./Sheet";
import BreathPacer from "./timers/BreathPacer";
import FlickCounter from "./timers/FlickCounter";
import HoldTimer from "./timers/HoldTimer";
import RepCounter from "./timers/RepCounter";
import TimedHold from "./timers/TimedHold";
import { useCallback } from "react";

type Props = {
  exercise: Exercise | null;
  done: boolean;
  onClose: () => void;
  onDone: (done: boolean) => void;
};

export default function ExerciseSheet({ exercise, done, onClose, onDone }: Props) {
  const { prefs, update, cue } = useFeedback();
  const complete = useCallback(() => onDone(true), [onDone]);

  return (
    <Sheet open={!!exercise} onClose={onClose} label={exercise?.name ?? "Exercise"}>
      {exercise && (
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-cond text-[1.9rem] font-extrabold leading-tight">{exercise.name}</h2>
              <p className="mt-0.5 font-cond text-xl font-bold text-red">{exercise.dose}</p>
            </div>
            <button onClick={onClose} aria-label="Close" className="flash-btn size-11 shrink-0 bg-surface-2 text-xl text-text">
              ✕
            </button>
          </div>
          <p className="mt-3 text-lg leading-relaxed">{exercise.howTo}</p>

          <div className="my-4 border-t-[3px] border-dashed border-line/25" />

          <div key={`${exercise.id}:${exercise.dose}`}>
            {exercise.timer?.kind === "breath" && <BreathPacer {...exercise.timer} cue={cue} onComplete={complete} />}
            {exercise.timer?.kind === "hold" && (
              <HoldTimer {...exercise.timer} storageKey={`${exercise.id}:${exercise.timer.holdSec}`} cue={cue} onComplete={complete} />
            )}
            {exercise.timer?.kind === "timed" && <TimedHold {...exercise.timer} cue={cue} onComplete={complete} />}
            {exercise.timer?.kind === "flicks" && <FlickCounter {...exercise.timer} cue={cue} onComplete={complete} />}
            {exercise.timer?.kind === "reps" && <RepCounter {...exercise.timer} cue={cue} onComplete={complete} />}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              <Toggle on={prefs.sound} onClick={() => update({ sound: !prefs.sound })} label="Sound" />
              <Toggle on={prefs.haptics} onClick={() => update({ haptics: !prefs.haptics })} label="Buzz" />
            </div>
            <button
              onClick={() => {
                onDone(!done);
                if (!done) onClose();
              }}
              className={`flash-btn px-5 py-3 text-lg ${done ? "bg-surface-2 text-text" : "bg-accent text-accent-text"}`}
            >
              {done ? "Undo tick" : "Mark done"}
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`rounded-full border-[2.5px] border-line px-3 py-1.5 font-cond text-base font-bold uppercase tracking-wide ${
        on ? "bg-teal text-on-teal" : "bg-transparent text-muted line-through"
      }`}
    >
      {label}
    </button>
  );
}
