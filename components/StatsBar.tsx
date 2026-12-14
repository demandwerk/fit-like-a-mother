"use client";

import { useSyncExternalStore } from "react";

type Finish = { session: string; finishedAt: string };

/** Monday 00:00 local time of the week containing d. */
function weekStart(d: Date) {
  const s = new Date(d);
  s.setHours(0, 0, 0, 0);
  s.setDate(s.getDate() - ((s.getDay() + 6) % 7));
  return s;
}

const subscribe = () => () => {};

export default function StatsBar({ finishes }: { finishes: Finish[] }) {
  // Stats depend on her local timezone, so compute them on the client only.
  const now = useSyncExternalStore(subscribe, () => Date.now(), () => 0);

  let thisWeek: number | string = "–";
  let streak: number | string = "–";
  const total = finishes.filter((f) => !f.session.startsWith("off-")).length;

  if (now) {
    const start = weekStart(new Date(now)).getTime();
    thisWeek = finishes.filter((f) => new Date(f.finishedAt).getTime() >= start).length;
    // Week streak: consecutive calendar weeks with all 3 training sessions done.
    const perWeek = new Map<number, number>();
    for (const f of finishes) {
      if (f.session.startsWith("off-")) continue;
      const k = weekStart(new Date(f.finishedAt)).getTime();
      perWeek.set(k, (perWeek.get(k) ?? 0) + 1);
    }
    const cursor = new Date(start);
    if ((perWeek.get(start) ?? 0) < 3) cursor.setDate(cursor.getDate() - 7); // this week still in progress
    let n = 0;
    while ((perWeek.get(cursor.getTime()) ?? 0) >= 3) {
      n++;
      cursor.setDate(cursor.getDate() - 7);
    }
    streak = n;
  }

  return (
    <dl className="grid grid-cols-3 gap-2.5">
      <Stat label="This week" value={thisWeek} />
      <Stat label="Total sessions" value={total} />
      <Stat label="Week streak" value={streak} flame />
    </dl>
  );
}

function Stat({ label, value, flame }: { label: string; value: number | string; flame?: boolean }) {
  return (
    <div className="card px-2 py-2.5 text-center">
      <dd className="font-cond text-4xl font-extrabold leading-none tabular-nums">
        {value}
        {flame && typeof value === "number" && value > 0 && <span className="ml-0.5 text-2xl">🔥</span>}
      </dd>
      <dt className="mt-1 font-cond text-sm font-bold uppercase tracking-wide text-muted">{label}</dt>
    </div>
  );
}
