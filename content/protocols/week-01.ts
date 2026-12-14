import type { Protocol, Session } from "../types";
import {
  birdDog,
  breathing360,
  bridgeBallSqueeze,
  deadBug,
  gluteBridgeExhale,
  longHolds,
  quickFlicks,
} from "./exercises";

const session: Session = {
  exercises: [
    breathing360,
    longHolds,
    quickFlicks,
    gluteBridgeExhale,
    deadBug,
    bridgeBallSqueeze,
    birdDog,
  ],
};

const week01: Protocol = {
  week: 1,
  focus: "Learn the breathing and lift pattern, with full relaxation between reps.",
  note: "Three pelvic floor sessions this week, done before training, plus the short set on off days.",
  sessions: [session, session, session],
  offDaySet: {
    title: "Off-day set (5 min)",
    note: "Easy to do while feeding the baby.",
    exercises: [breathing360, longHolds, quickFlicks],
    count: 4,
  },
};

export default week01;
