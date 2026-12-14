import Link from "next/link";
import { notFound } from "next/navigation";
import { getProtocol } from "@/content/protocols";
import { getFinishes, getTicks } from "@/lib/data";
import { exercisesFor, finishedSet, isOff, slotLabel } from "@/lib/progress";
import PageHeader from "@/components/PageHeader";
import SessionChecklist from "@/components/SessionChecklist";

export const dynamic = "force-dynamic";

export default async function SessionPage({ params }: { params: Promise<{ week: string; slot: string }> }) {
  const { week: w, slot } = await params;
  const week = Number(w);
  const protocol = getProtocol(week);
  const exercises = protocol && exercisesFor(protocol, slot);
  if (!protocol || !exercises) notFound();

  const [finishes, ticks] = await Promise.all([getFinishes(), getTicks(week, slot)]);
  const finished = finishedSet(finishes).has(`${week}:${slot}`);

  return (
    <>
      <Link href={`/week/${week}`} className="mb-3 inline-block font-cond text-lg font-bold uppercase tracking-wide text-on-bg">
        ‹ Week {week}
      </Link>
      <PageHeader kicker={`Week ${week}`} title={slotLabel(slot)}>
        <p className="mt-1 text-lg font-medium">
          {isOff(slot) ? `${protocol.offDaySet.title}. ${protocol.offDaySet.note ?? ""}` : protocol.focus}
        </p>
      </PageHeader>
      <SessionChecklist
        key={`${week}-${slot}`}
        week={week}
        slot={slot}
        exercises={exercises}
        ticked={ticks.map((t) => t.exerciseId)}
        finished={finished}
      />
    </>
  );
}
