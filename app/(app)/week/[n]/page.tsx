import Link from "next/link";
import { notFound } from "next/navigation";
import { getProtocol, protocols } from "@/content/protocols";
import { getFinishes, getTicks } from "@/lib/data";
import { currentWeek, exercisesFor, finishedSet, offSlots, trainingSlots, weekSummary } from "@/lib/progress";
import PageHeader from "@/components/PageHeader";
import Check from "@/components/Check";

export const dynamic = "force-dynamic";

export default async function WeekPage({ params }: { params: Promise<{ n: string }> }) {
  const week = Number((await params).n);
  const protocol = getProtocol(week);
  if (!protocol) notFound();

  const [finishes, ticks] = await Promise.all([getFinishes(), getTicks(week)]);
  const done = finishedSet(finishes);
  const now = currentWeek(finishes);
  const summary = weekSummary(finishes, week);
  const tickCount = (slot: string) => ticks.filter((t) => t.session === slot).length;
  const offTotal = protocol.offDaySet.exercises.length;

  return (
    <>
      <PageHeader kicker={week === now ? "This week" : week < now ? "Past week" : "Coming up"} title={`Week ${week}`}>
        <p className="mt-1 text-lg font-medium">{protocol.focus}</p>
      </PageHeader>

      {protocols.length > 1 && (
        <nav className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Weeks">
          {protocols.map((p) => (
            <Link
              key={p.week}
              href={`/week/${p.week}`}
              aria-current={p.week === week ? "page" : undefined}
              className={`flash-btn shrink-0 px-4 py-1.5 text-lg ${p.week === week ? "bg-teal text-on-teal" : "bg-surface text-text"}`}
            >
              Wk {p.week}
            </Link>
          ))}
        </nav>
      )}

      <div className="card mb-5 grid grid-cols-2 divide-x-[3px] divide-dashed divide-line/25">
        <Progress label="Sessions" value={summary.training} total={3} />
        <Progress label="Off days" value={summary.off} total={summary.offTotal} />
      </div>

      <h2 className="mb-2 font-cond text-xl font-bold uppercase tracking-[0.12em]">Training days</h2>
      <ul className="space-y-3">
        {trainingSlots.map((slot) => {
          const isDone = done.has(`${week}:${slot}`);
          const total = exercisesFor(protocol, slot)!.length;
          return (
            <li key={slot}>
              <Link href={`/session/${week}/${slot}`} className="card flex min-h-20 items-center gap-4 px-4 py-3 active:bg-surface-2">
                <Check checked={isDone} />
                <div className="flex-1">
                  <div className="font-cond text-2xl font-bold">Session {slot}</div>
                  <div className="text-lg text-muted">{isDone ? "Finished" : `${tickCount(slot)}/${total} exercises`}</div>
                </div>
                <span className="text-2xl text-muted" aria-hidden>›</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-6 mb-2 font-cond text-xl font-bold uppercase tracking-[0.12em]">Off days</h2>
      <p className="mb-3 text-lg">{protocol.offDaySet.title}: {protocol.offDaySet.exercises.map((e) => e.name.split(" +")[0]).join(", ")}.</p>
      <ul className="grid grid-cols-4 gap-2.5">
        {offSlots(protocol).map((slot) => {
          const isDone = done.has(`${week}:${slot}`);
          return (
            <li key={slot}>
              <Link href={`/session/${week}/${slot}`} className="card flex flex-col items-center gap-1 py-3 active:bg-surface-2">
                <Check checked={isDone} size="md" />
                <span className="font-cond text-lg font-bold">Day {slot.slice(4)}</span>
                {!isDone && tickCount(slot) > 0 && (
                  <span className="text-sm text-muted">
                    {tickCount(slot)}/{offTotal}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Progress({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div className="px-4 py-3">
      <div className="font-cond text-4xl font-extrabold tabular-nums">
        {value}
        <span className="text-2xl text-muted">/{total}</span>
      </div>
      <div className="font-cond text-base font-bold uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-2 flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-2.5 flex-1 rounded-full border-2 border-line ${i < value ? "bg-red" : "bg-surface-2"}`} />
        ))}
      </div>
    </div>
  );
}
