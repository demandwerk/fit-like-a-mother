import { readiness } from "@/content/guide";
import { getChecklist } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import ReadinessList from "@/components/ReadinessList";

export const dynamic = "force-dynamic";

export default async function Readiness() {
  const state = await getChecklist();
  return (
    <>
      <PageHeader kicker="Return to impact" title="Ready to jump?">
        <p className="mt-2 text-lg font-medium">
          All symptom-free. {readiness.note}
        </p>
      </PageHeader>
      <ReadinessList items={readiness.items} checked={readiness.items.filter((i) => state[i.key]).map((i) => i.key)} />
    </>
  );
}
