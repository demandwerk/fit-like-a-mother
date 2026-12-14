import { getProtocol } from "@/content/protocols";
import { backOff, exhaleRule } from "@/content/guide";
import type { Exercise } from "@/content/types";
import { getFinishes } from "@/lib/data";
import { currentWeek } from "@/lib/progress";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export default async function Guide() {
  const week = currentWeek(await getFinishes());
  const p = getProtocol(week)!;
  const same = p.sessions.every((s) => s.exercises.map((e) => e.id).join() === p.sessions[0].exercises.map((e) => e.id).join());

  return (
    <>
      <PageHeader kicker="How it works" title="Guide" />

      <section className="card relative mb-6 px-5 pt-7 pb-5">
        <span className="absolute -top-4 left-4 rounded-full border-[3px] border-line bg-red px-3 py-0.5 font-cond text-base font-extrabold uppercase tracking-wider text-accent-text">
          The one rule
        </span>
        <h2 className="font-cond text-[1.75rem] font-extrabold leading-tight">Exhale on the effort.</h2>
        <p className="mt-2 text-lg leading-relaxed">{exhaleRule.body}</p>
      </section>

      <h2 className="mb-1 font-display text-2xl text-on-bg">Week {week} routine</h2>
      <p className="mb-3 text-lg font-medium">{p.focus} {p.note}</p>

      {same ? (
        <RoutineTable title="Each of Sessions 1–3" exercises={p.sessions[0].exercises} />
      ) : (
        p.sessions.map((s, i) => <RoutineTable key={i} title={`Session ${i + 1}`} exercises={s.exercises} />)
      )}
      <RoutineTable
        title={`${p.offDaySet.title}, ${p.offDaySet.count}× per week`}
        note={p.offDaySet.note}
        exercises={p.offDaySet.exercises}
      />

      <section className="card mt-6 px-5 py-5">
        <h2 className="font-display text-2xl">{backOff.title}</h2>
        <p className="mt-2 text-lg leading-relaxed">{backOff.body}</p>
        <ul className="mt-3 space-y-2">
          {backOff.signs.map((s) => (
            <li key={s} className="flex items-center gap-3 text-lg font-semibold">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-[2.5px] border-line bg-red text-sm text-accent-text" aria-hidden>
                !
              </span>
              {s}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function RoutineTable({ title, note, exercises }: { title: string; note?: string; exercises: Exercise[] }) {
  return (
    <section className="card mb-4 overflow-hidden">
      <div className="border-b-[3px] border-line bg-teal px-4 py-2.5 text-on-teal">
        <h3 className="font-cond text-xl font-extrabold uppercase tracking-wide">{title}</h3>
        {note && <p className="text-base">{note}</p>}
      </div>
      <ul className="divide-y-2 divide-dashed divide-line/20">
        {exercises.map((e) => (
          <li key={e.id} className="px-4 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-cond text-xl font-bold leading-snug">{e.name}</span>
              <span className="shrink-0 font-cond text-lg font-bold text-red">{e.dose}</span>
            </div>
            <p className="mt-0.5 text-base leading-relaxed text-muted">{e.howTo}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
