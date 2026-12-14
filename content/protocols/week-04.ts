import type { Exercise, Protocol, Session } from "../types";
import {
  heelRaisesExhale,
  singleLegGluteBridge,
  squatQuickFlicks,
  standingBreathing360,
  standingLongHolds,
  stepUpExhale,
  theKnack,
} from "./exercises";

const holds: Exercise = {
  ...standingLongHolds,
  dose: "6 reps",
  howTo: "Lift and hold 10 sec, then fully relax for 10 sec.",
  timer: { kind: "hold", reps: 6, holdSec: 10, minHoldSec: 5, maxHoldSec: 10, relaxSec: 10 },
};

const session: Session = {
  exercises: [
    {
      ...standingBreathing360,
      dose: "1 min",
      howTo: "Same pattern; a shorter reset before the harder work.",
      timer: { kind: "breath", durationSec: 60, inhaleSec: 4, exhaleSec: 6 },
    },
    holds,
    theKnack,
    squatQuickFlicks,
    heelRaisesExhale,
    stepUpExhale,
    {
      ...singleLegGluteBridge,
      dose: "2 × 10 per side",
      howTo: "Exhale and lift, then raise the hips. Hold 2 sec at the top.",
      timer: { kind: "reps", sets: 2, reps: 10, perSide: true },
    },
  ],
};

const week04: Protocol = {
  week: 4,
  focus: "Training the pelvic floor to tighten automatically before effort and impact.",
  note: "Three pelvic floor sessions this week, done before training, plus the short set on off days. At the end of the week, try the readiness tests in the Guide.",
  sessions: [session, session, session],
  offDaySet: {
    title: "Off-day set (5 min)",
    exercises: [
      standingBreathing360,
      { ...holds, dose: "6 × 10 sec holds" },
      { ...theKnack, dose: "1 × 8", timer: { kind: "reps", sets: 1, reps: 8 } },
    ],
    count: 4,
  },
};

export default week04;
