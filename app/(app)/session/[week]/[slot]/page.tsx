import Link from "next/link";
import { notFound } from "next/navigation";
import { getProtocol } from "@/content/protocols";
import { getProgress, getTicks } from "@/lib/data";
import { exercisesFor, finishedSet, isFinished, isOff, slotLabel } from "@/lib/progress";
import PageHeader from "@/components/PageHeader";
import SessionChecklist from "@/components/SessionChecklist";

export const dynamic = "force-dynamic";

export default async function SessionPage({
  params,
  searchParams,
}: {
  params: Promise<{ week: string; slot: string }>;
  searchParams: Promise<{ r?: string }>;
}) {
  const { week: w, slot } = await params;
  const week = Number(w);
  const protocol = getProtocol(week);
  const exercises = protocol && exercisesFor(protocol, slot);
  if (!protocol || !exercises) notFound();

  const { finishes, plan } = await getProgress();
  const rounds = plan.rounds.filter((r) => r.week === week).map((r) => r.attempt);
  if (rounds.length === 0) notFound(); // week still locked
  const requested = Number((await searchParams).r);
  const attempt = rounds.includes(requested) ? requested : rounds.at(-1)!;

  const ticks = await getTicks(week, attempt, slot);
  const finished = isFinished(finishedSet(finishes), week, attempt, slot);
  const back = `/week/${week}${attempt > 1 ? `?r=${attempt}` : ""}`;

  return (
    <>
      <Link href={back} className="mb-3 inline-block font-cond text-lg font-bold uppercase tracking-wide text-on-bg">
        ‹ Week {week}
      </Link>
      <PageHeader kicker={`Week ${week}${attempt > 1 ? ` · Round ${attempt}` : ""}`} title={slotLabel(slot)}>
        <p className="mt-1 text-lg font-medium">
          {isOff(slot) ? `${protocol.offDaySet.title}.${protocol.offDaySet.note ? ` ${protocol.offDaySet.note}` : ""}` : protocol.focus}
        </p>
      </PageHeader>
      <SessionChecklist
        key={`${week}-${attempt}-${slot}`}
        week={week}
        attempt={attempt}
        slot={slot}
        exercises={exercises}
        ticked={ticks.map((t) => t.exerciseId)}
        finished={finished}
      />
    </>
  );
}
