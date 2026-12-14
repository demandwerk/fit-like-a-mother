import Link from "next/link";
import { getProtocol, protocols } from "@/content/protocols";
import { getProgress, getTicks } from "@/lib/data";
import { exercisesFor, nextOff, roundSummary, slotLabel } from "@/lib/progress";
import RepeatBanner from "@/components/RepeatBanner";
import SessionChecklist from "@/components/SessionChecklist";
import StatsBar from "@/components/StatsBar";
import TigerEmblem from "@/components/TigerEmblem";

export const dynamic = "force-dynamic";

export default async function Today({ searchParams }: { searchParams: Promise<{ mode?: string; done?: string }> }) {
  const { mode, done } = await searchParams;
  const { finishes, plan } = await getProgress();
  const { week, attempt } = plan;
  const protocol = getProtocol(week)!;
  const offSlot = nextOff(finishes, week, attempt);
  const summary = roundSummary(finishes, week, attempt);
  const nextWeek = protocols.find((p) => p.week > week)?.week ?? null;

  const offMode = mode === "off" || (!plan.nextSlot && mode !== "training");
  const slot = offMode ? offSlot : plan.nextSlot;
  const ticks = slot ? (await getTicks(week, attempt, slot)).map((t) => t.exerciseId) : [];
  const exercises = slot ? exercisesFor(protocol, slot)! : [];
  const justDone = done?.match(/^\d+-\d+-(.+)$/)?.[1] ?? null;
  const roundLabel = attempt > 1 ? ` · Round ${attempt}` : "";

  return (
    <>
      <header className="mb-5 flex items-center gap-3">
        <TigerEmblem className="size-[5.5rem] shrink-0 drop-shadow-[3px_3px_0_var(--line)]" />
        <div>
          <p className="font-display text-xl leading-none text-on-bg">Fit Like a</p>
          <p className="font-display text-[2.6rem] leading-[1.05] text-on-bg">Mother</p>
        </div>
      </header>

      {justDone && (
        <div className="card stamp mb-4 flex items-center gap-3 bg-gold! px-4 py-3 text-ink!">
          <span className="text-3xl">💪</span>
          <p className="font-cond text-xl font-bold">{slotLabel(justDone)} done. Nice work, Mama.</p>
        </div>
      )}

      {plan.repeatingBecauseOf && (
        <RepeatBanner
          key={`${week}-${attempt}`}
          week={plan.repeatingBecauseOf.week}
          attempt={plan.repeatingBecauseOf.attempt}
          nextWeek={nextWeek}
          started={summary.training > 0 || summary.off > 0}
        />
      )}

      <StatsBar finishes={finishes} />

      <div className="mt-5 flex rounded-full border-[3px] border-line bg-surface p-1 text-text shadow-[3px_3px_0_var(--line)]" role="tablist">
        <Tab href="/?mode=training" active={!offMode} label="Training day" />
        <Tab href="/?mode=off" active={offMode} label={`Off day · ${summary.off}/${summary.offTotal}`} />
      </div>

      <section className="mt-5">
        <div className="mb-3">
          <p className="font-cond text-lg font-bold uppercase tracking-[0.12em] text-on-bg-muted">
            Week {week}
            {roundLabel}
          </p>
          <h1 className="font-display text-[2.1rem] leading-tight text-on-bg">
            {slot ? (offMode ? `Off day ${slot.slice(4)}` : `Session ${slot}`) : offMode ? "Off days done" : "All caught up"}
          </h1>
          {slot && !offMode && <p className="mt-1 text-lg font-medium text-on-bg">{protocol.focus}</p>}
          {slot && offMode && (
            <p className="mt-1 text-lg font-medium text-on-bg">
              {protocol.offDaySet.title}.{protocol.offDaySet.note ? ` ${protocol.offDaySet.note}` : ""}
            </p>
          )}
        </div>

        {slot ? (
          <SessionChecklist
            key={`${week}-${attempt}-${slot}`}
            week={week}
            attempt={attempt}
            slot={slot}
            exercises={exercises}
            ticked={ticks}
            finished={false}
            afterFinishHref={`/?done=${week}-${attempt}-${slot}${offMode ? "&mode=off" : ""}`}
          />
        ) : (
          <div className="card px-5 py-6 text-lg">
            {offMode ? (
              <p>
                All {summary.offTotal} off-day sets are done for Week {week}
                {roundLabel}. 🎉
              </p>
            ) : (
              <p>Every week is done. 🎉 The next week will show up here as soon as it&apos;s added.</p>
            )}
            <Link href={`/week/${week}`} className="mt-3 inline-block font-semibold underline">
              See Week {week}
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

function Tab({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      replace
      role="tab"
      aria-selected={active}
      className={`flex-1 rounded-full py-2.5 text-center font-cond text-lg font-bold uppercase tracking-wide ${
        active ? "bg-teal text-on-teal" : "text-muted"
      }`}
    >
      {label}
    </Link>
  );
}
