import Link from "next/link";
import { notFound } from "next/navigation";
import { getProtocol, protocols } from "@/content/protocols";
import { getProgress, getTicks } from "@/lib/data";
import { exercisesFor, finishedSet, isFinished, offSlots, roundSummary, trainingSlots } from "@/lib/progress";
import PageHeader from "@/components/PageHeader";
import Check from "@/components/Check";

export const dynamic = "force-dynamic";

export default async function WeekPage({
  params,
  searchParams,
}: {
  params: Promise<{ n: string }>;
  searchParams: Promise<{ r?: string }>;
}) {
  const week = Number((await params).n);
  const protocol = getProtocol(week);
  if (!protocol) notFound();

  const { finishes, plan } = await getProgress();
  const rounds = plan.rounds.filter((r) => r.week === week).map((r) => r.attempt);
  const unlocked = rounds.length > 0;
  const requested = Number((await searchParams).r);
  const attempt = rounds.includes(requested) ? requested : (rounds.at(-1) ?? 1);

  const ticks = unlocked ? await getTicks(week, attempt) : [];
  const done = finishedSet(finishes);
  const summary = roundSummary(finishes, week, attempt);
  const tickCount = (slot: string) => ticks.filter((t) => t.session === slot).length;
  const offTotal = protocol.offDaySet.exercises.length;
  const isCurrent = week === plan.week && attempt === plan.attempt;
  const reachedWeeks = new Set(plan.rounds.map((r) => r.week));
  const q = attempt > 1 ? `?r=${attempt}` : "";

  return (
    <>
      <PageHeader
        kicker={!unlocked ? "Locked" : isCurrent ? "This week" : "Past week"}
        title={`Week ${week}`}
      >
        <p className="mt-1 text-lg font-medium">{protocol.focus}</p>
      </PageHeader>

      <nav className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Weeks">
        {protocols.map((p) =>
          reachedWeeks.has(p.week) ? (
            <Link
              key={p.week}
              href={`/week/${p.week}`}
              aria-current={p.week === week ? "page" : undefined}
              className={`flash-btn shrink-0 px-4 py-1.5 text-lg ${p.week === week ? "bg-teal text-on-teal" : "bg-surface text-text"}`}
            >
              Wk {p.week}
            </Link>
          ) : (
            <span
              key={p.week}
              aria-disabled
              className="shrink-0 rounded-full border-[3px] border-dashed border-line/50 px-4 py-1.5 font-cond text-lg font-extrabold uppercase tracking-wide text-on-bg-muted"
            >
              🔒 Wk {p.week}
            </span>
          ),
        )}
      </nav>

      {rounds.length > 1 && (
        <nav className="mb-4 flex gap-2" aria-label="Rounds">
          {rounds.map((r) => (
            <Link
              key={r}
              href={`/week/${week}${r > 1 ? `?r=${r}` : ""}`}
              aria-current={r === attempt ? "page" : undefined}
              className={`rounded-full border-[2.5px] border-line px-3 py-1 font-cond text-base font-bold uppercase ${
                r === attempt ? "bg-gold text-ink" : "bg-surface text-text"
              }`}
            >
              Round {r}
            </Link>
          ))}
        </nav>
      )}

      {!unlocked ? (
        <div className="card px-5 py-6 text-lg">
          Week {week} unlocks after a symptom-free Week {week - 1}. Its routine is in the list below so you can see what&apos;s coming.
          <ul className="mt-4 space-y-1.5">
            {protocol.sessions[0].exercises.map((e) => (
              <li key={e.id} className="flex justify-between gap-3">
                <span className="font-semibold">{e.name}</span>
                <span className="shrink-0 text-muted">{e.dose}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <div className="card mb-5 grid grid-cols-2 divide-x-[3px] divide-dashed divide-line/25">
            <Progress label="Sessions" value={summary.training} total={3} />
            <Progress label="Off days" value={summary.off} total={summary.offTotal} />
          </div>

          <h2 className="mb-2 font-cond text-xl font-bold uppercase tracking-[0.12em]">Training days</h2>
          <ul className="space-y-3">
            {trainingSlots.map((slot) => {
              const isDone = isFinished(done, week, attempt, slot);
              const total = exercisesFor(protocol, slot)!.length;
              return (
                <li key={slot}>
                  <Link href={`/session/${week}/${slot}${q}`} className="card flex min-h-20 items-center gap-4 px-4 py-3 active:bg-surface-2">
                    <Check checked={isDone} />
                    <div className="flex-1">
                      <div className="font-cond text-2xl font-bold">Session {slot}</div>
                      <div className="text-lg text-muted">{isDone ? "Finished" : `${tickCount(slot)}/${total} exercises`}</div>
                    </div>
                    <span className="text-2xl text-muted" aria-hidden>
                      ›
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <h2 className="mt-6 mb-2 font-cond text-xl font-bold uppercase tracking-[0.12em]">Off days</h2>
          <p className="mb-3 text-lg">
            {protocol.offDaySet.title}: {protocol.offDaySet.exercises.map((e) => e.name.split(" +")[0]).join(", ")}.
          </p>
          <ul className="grid grid-cols-4 gap-2.5">
            {offSlots(protocol).map((slot) => {
              const isDone = isFinished(done, week, attempt, slot);
              return (
                <li key={slot}>
                  <Link href={`/session/${week}/${slot}${q}`} className="card flex flex-col items-center gap-1 py-3 active:bg-surface-2">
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
      )}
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
