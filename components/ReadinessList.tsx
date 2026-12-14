"use client";

import { useOptimistic, useTransition } from "react";
import { setChecklist } from "@/app/actions";
import Check from "./Check";

type Item = { key: string; label: string };

export default function ReadinessList({ items, checked }: { items: Item[]; checked: string[] }) {
  const [, start] = useTransition();
  const [state, set] = useOptimistic(new Set(checked), (s: Set<string>, [k, on]: [string, boolean]) => {
    const n = new Set(s);
    if (on) n.add(k);
    else n.delete(k);
    return n;
  });
  const count = items.filter((i) => state.has(i.key)).length;
  const all = count === items.length;

  return (
    <>
      <div className={`card mb-4 flex items-center justify-between px-5 py-4 ${all ? "bg-gold! text-ink!" : ""}`}>
        <span className="font-cond text-2xl font-extrabold uppercase">{all ? "Ready for impact 🐯" : "Progress"}</span>
        <span className="font-cond text-3xl font-extrabold tabular-nums">
          {count}/{items.length}
        </span>
      </div>
      <ul className="space-y-3">
        {items.map((i) => {
          const on = state.has(i.key);
          return (
            <li key={i.key}>
              <button
                onClick={() =>
                  start(async () => {
                    set([i.key, !on]);
                    await setChecklist(i.key, !on);
                  })
                }
                aria-pressed={on}
                className="card flex min-h-18 w-full items-center gap-4 px-4 py-3 text-left active:bg-surface-2"
              >
                <Check checked={on} />
                <span className={`font-cond text-[1.35rem] font-bold leading-snug ${on ? "line-through decoration-2 opacity-70" : ""}`}>{i.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
