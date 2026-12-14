import { symptoms } from "@/content/guide";
import { getLogs } from "@/lib/data";
import { slotLabel } from "@/lib/progress";
import PageHeader from "@/components/PageHeader";
import DeleteLogButton from "@/components/DeleteLogButton";

export const dynamic = "force-dynamic";

export default async function Log() {
  const logs = await getLogs();
  const last3 = logs.slice(0, 3);
  const repeating = symptoms.filter((s) => last3.filter((l) => l[s.key]).length >= 2);

  return (
    <>
      <PageHeader kicker="Symptom check-ins" title="Log" />

      {repeating.length > 0 && (
        <div className="card mb-5 border-red! px-5 py-4" role="status">
          <p className="font-cond text-2xl font-extrabold">Symptoms are repeating.</p>
          <p className="mt-1 text-lg">Consider checking in with your pelvic floor PT.</p>
          <p className="mt-2 text-base text-muted">
            Seen in 2 of the last 3 check-ins: {repeating.map((s) => s.label.toLowerCase()).join(", ")}.
          </p>
        </div>
      )}

      {logs.length === 0 ? (
        <div className="card px-5 py-6 text-lg">No check-ins yet. Press Done at the end of a session to add one.</div>
      ) : (
        <ul className="space-y-3">
          {logs.map((l) => {
            const found = symptoms.filter((s) => l[s.key]);
            return (
              <li key={l.id} className="card px-4 py-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-cond text-xl font-bold">
                    {new Date(`${l.date}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                  </span>
                  <span className="text-base text-muted">
                    Wk {l.week}
                    {l.attempt > 1 ? ` · Round ${l.attempt}` : ""} · {slotLabel(l.session)}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {found.length === 0 ? (
                    <span className="rounded-full border-2 border-line bg-teal px-3 py-0.5 font-cond text-base font-bold uppercase text-on-teal">
                      All good
                    </span>
                  ) : (
                    found.map((s) => (
                      <span key={s.key} className="rounded-full border-2 border-line bg-red px-3 py-0.5 font-cond text-base font-bold uppercase text-accent-text">
                        {s.label}
                      </span>
                    ))
                  )}
                </div>
                {l.notes && <p className="mt-2 text-lg leading-relaxed">{l.notes}</p>}
                <DeleteLogButton id={l.id} />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
