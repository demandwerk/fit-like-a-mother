"use client";

import { useState } from "react";
import { symptoms, type SymptomKey } from "@/content/guide";
import type { CheckIn } from "@/app/actions";
import Sheet from "./Sheet";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (checkIn: CheckIn | null) => void;
  pending: boolean;
};

const localDate = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function CheckInSheet({ open, onClose, onSubmit, pending }: Props) {
  const [picked, setPicked] = useState<Record<SymptomKey, boolean>>({ leaking: false, heaviness: false, doming: false, pain: false });
  const [notes, setNotes] = useState("");
  const any = Object.values(picked).some(Boolean);

  const submit = () => onSubmit({ ...picked, notes, date: localDate() });

  return (
    <Sheet open={open} onClose={onClose} label="Symptom check-in">
      <h2 className="font-display text-3xl leading-tight">Quick check-in</h2>
      <p className="mt-1 text-lg text-muted">Notice any of these today? Tap all that apply.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {symptoms.map((s) => {
          const on = picked[s.key];
          return (
            <button
              key={s.key}
              onClick={() => setPicked((p) => ({ ...p, [s.key]: !p[s.key] }))}
              aria-pressed={on}
              className={`flash-btn min-h-16 px-3 py-3 text-xl ${on ? "bg-red text-accent-text" : "bg-surface-2 text-text"}`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
      <label className="mt-4 block">
        <span className="font-cond text-lg font-bold uppercase tracking-wide text-muted">Notes (optional)</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          placeholder="Anything worth remembering"
          className="mt-1 w-full rounded-2xl border-[3px] border-line bg-surface-2 px-4 py-3 text-lg text-text placeholder:text-muted/70 focus:outline-none focus:ring-4 focus:ring-gold/60"
        />
      </label>
      <button
        onClick={submit}
        disabled={pending}
        className="flash-btn mt-5 w-full bg-accent py-4 text-2xl text-accent-text disabled:opacity-60"
      >
        {pending ? "Saving…" : any ? "Save check-in" : "All good · Save"}
      </button>
      <button onClick={() => onSubmit(null)} disabled={pending} className="mt-3 w-full py-2 text-lg font-semibold text-muted underline">
        Skip check-in
      </button>
    </Sheet>
  );
}
