import type { Exercise } from "../types";

/**
 * Shared Week 1 exercise definitions. Later weeks can reuse these with
 * different doses via spread, e.g. { ...longHolds, dose: "8–10 reps" }.
 */

export const breathing360: Exercise = {
  id: "breathing-360",
  name: "360° breathing + pelvic floor lift",
  dose: "2 min",
  howTo:
    "Inhale: belly, ribs and pelvic floor expand. Exhale: gently lift the pelvic floor and draw in the lower belly.",
  timer: { kind: "breath", durationSec: 120, inhaleSec: 4, exhaleSec: 6 },
};

export const longHolds: Exercise = {
  id: "long-holds",
  name: "Long holds",
  dose: "6–8 reps",
  howTo:
    "Lift and hold 5–10 sec, then fully relax for 10 sec. Letting go matters as much as squeezing.",
  timer: { kind: "hold", reps: 8, holdSec: 10, minHoldSec: 5, maxHoldSec: 10, relaxSec: 10 },
};

export const quickFlicks: Exercise = {
  id: "quick-flicks",
  name: "Quick flicks",
  dose: "2 × 10",
  howTo: "Fast lift and release. Builds the reflex needed for jumping.",
  timer: { kind: "flicks", sets: 2, reps: 10, beatSec: 1, restSec: 15 },
};

export const gluteBridgeExhale: Exercise = {
  id: "glute-bridge-exhale",
  name: "Glute bridge with exhale",
  dose: "2 × 10",
  howTo: "Exhale and lift the pelvic floor, then raise the hips.",
  timer: { kind: "reps", sets: 2, reps: 10 },
};

export const deadBug: Exercise = {
  id: "dead-bug",
  name: "Dead bug",
  dose: "2 × 6 per side",
  howTo: "If the belly domes (a ridge down the middle), shorten the range.",
  timer: { kind: "reps", sets: 2, reps: 6, perSide: true },
};

export const bridgeBallSqueeze: Exercise = {
  id: "bridge-ball-squeeze",
  name: "Bridge with ball squeeze",
  dose: "2 × 10",
  howTo: "Squeeze a ball or pillow between the knees.",
  timer: { kind: "reps", sets: 2, reps: 10 },
};

export const birdDog: Exercise = {
  id: "bird-dog",
  name: "Bird dog",
  dose: "2 × 6 per side",
  howTo: "Slow and steady; keep the hips level.",
  timer: { kind: "reps", sets: 2, reps: 6, perSide: true },
};
