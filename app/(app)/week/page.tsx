import { redirect } from "next/navigation";
import { getProgress } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function WeekIndex() {
  const { plan } = await getProgress();
  redirect(`/week/${plan.week}`);
}
