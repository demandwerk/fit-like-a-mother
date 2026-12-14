import { redirect } from "next/navigation";
import { getFinishes } from "@/lib/data";
import { currentWeek } from "@/lib/progress";

export const dynamic = "force-dynamic";

export default async function WeekIndex() {
  redirect(`/week/${currentWeek(await getFinishes())}`);
}
