import type { Protocol } from "../types";
import week01 from "./week-01";

/**
 * Every week, in order. To add a week: copy week-01.ts to week-02.ts,
 * edit it, then import it here and add it to the list.
 */
export const protocols: Protocol[] = [week01].sort((a, b) => a.week - b.week);

export function getProtocol(week: number): Protocol | undefined {
  return protocols.find((p) => p.week === week);
}

export const lastWeek = protocols[protocols.length - 1].week;
