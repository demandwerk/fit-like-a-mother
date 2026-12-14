import type { Exercise, Protocol, Session } from "../types";
import {
  breathing360,
  bridgeMarch,
  clamshellExhale,
  deadBug,
  longHolds,
  quickFlicks,
  sitToStandExhale,
} from "./exercises";

const holds: Exercise = {
  ...longHolds,
  dose: "8–10 reps",
  howTo: "Lift and hold 8–10 sec, then fully relax for 10 sec. If the hold fades early, shorten it.",
  timer: { kind: "hold", reps: 10, holdSec: 8, minHoldSec: 5, maxHoldSec: 10, relaxSec: 10 },
};

const flicks: Exercise = {
  ...quickFlicks,
  dose: "3 × 10",
  howTo: "Fast lift and full release each rep.",
  timer: { kind: "flicks", sets: 3, reps: 10, beatSec: 1, restSec: 15 },
};

const session: Session = {
  exercises: [
    breathing360,
    holds,
    flicks,
    bridgeMarch,
    {
      ...deadBug,
      dose: "2 × 8 per side",
      howTo: "Exhale as the arm and leg reach. If the belly domes, shorten the range.",
      timer: { kind: "reps", sets: 2, reps: 8, perSide: true },
    },
    clamshellExhale,
    sitToStandExhale,
  ],
};

const week02: Protocol = {
  week: 2,
  focus: "Longer holds and more reps, still lying down.",
  note: "Three pelvic floor sessions this week, done before training, plus the short set on off days.",
  sessions: [session, session, session],
  offDaySet: {
    title: "Off-day set (5 min)",
    exercises: [breathing360, { ...holds, dose: "8–10 sec holds" }, flicks],
    count: 4,
  },
};

export default week02;
