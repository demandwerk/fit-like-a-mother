import type { Protocol, Session } from "../types";
import {
  gobletSquatExhale,
  sidePlankKnees,
  singleLegGluteBridge,
  splitSquatExhale,
  standingBreathing360,
  standingLongHolds,
  standingQuickFlicks,
} from "./exercises";

const session: Session = {
  exercises: [
    standingBreathing360,
    standingLongHolds,
    standingQuickFlicks,
    gobletSquatExhale,
    splitSquatExhale,
    sidePlankKnees,
    singleLegGluteBridge,
  ],
};

const week03: Protocol = {
  week: 3,
  focus: "The same work standing and half-kneeling, closer to how she trains.",
  note: "Three pelvic floor sessions this week, done before training, plus the short set on off days.",
  sessions: [session, session, session],
  offDaySet: {
    title: "Off-day set (5 min)",
    exercises: [standingBreathing360, { ...standingLongHolds, dose: "10 sec holds" }, standingQuickFlicks],
    count: 4,
  },
};

export default week03;
