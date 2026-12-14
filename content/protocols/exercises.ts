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

/* ---------- Week 2 ---------- */

export const bridgeMarch: Exercise = {
  id: "bridge-march",
  name: "Bridge march",
  dose: "2 × 8 per side",
  howTo:
    "Hold a glute bridge, exhale and lift the pelvic floor, then raise one foot slightly. Keep the hips level.",
  timer: { kind: "reps", sets: 2, reps: 8, perSide: true },
};

export const clamshellExhale: Exercise = {
  id: "clamshell-exhale",
  name: "Side-lying clamshell with exhale",
  dose: "2 × 12 per side",
  howTo: "Exhale and lift the pelvic floor as the knee opens; inhale as it closes.",
  timer: { kind: "reps", sets: 2, reps: 12, perSide: true },
};

export const sitToStandExhale: Exercise = {
  id: "sit-to-stand-exhale",
  name: "Sit-to-stand with exhale",
  dose: "2 × 10",
  howTo: "From a chair or box, exhale and lift the pelvic floor just before standing up.",
  timer: { kind: "reps", sets: 2, reps: 10 },
};

/* ---------- Week 3 ---------- */

export const standingBreathing360: Exercise = {
  id: "standing-breathing-360",
  name: "Standing 360° breathing + lift",
  dose: "2 min",
  howTo: "Same breathing pattern, standing tall with ribs stacked over the pelvis.",
  timer: { kind: "breath", durationSec: 120, inhaleSec: 4, exhaleSec: 6 },
};

export const standingLongHolds: Exercise = {
  id: "standing-long-holds",
  name: "Standing long holds",
  dose: "8 reps",
  howTo:
    "Lift and hold 10 sec, then fully relax for 10 sec. Standing is harder, so expect the hold to feel weaker at first.",
  timer: { kind: "hold", reps: 8, holdSec: 10, minHoldSec: 5, maxHoldSec: 10, relaxSec: 10 },
};

export const standingQuickFlicks: Exercise = {
  id: "standing-quick-flicks",
  name: "Standing quick flicks",
  dose: "3 × 10",
  howTo: "Fast lift and full release each rep.",
  timer: { kind: "flicks", sets: 3, reps: 10, beatSec: 1, restSec: 15 },
};

export const gobletSquatExhale: Exercise = {
  id: "goblet-squat-exhale",
  name: "Goblet squat with exhale",
  dose: "2 × 10",
  howTo: "Light dumbbell. Inhale on the way down; exhale and lift the pelvic floor as she stands.",
  timer: { kind: "reps", sets: 2, reps: 10 },
};

export const splitSquatExhale: Exercise = {
  id: "split-squat-exhale",
  name: "Split squat with exhale",
  dose: "2 × 8 per side",
  howTo: "Bodyweight or light dumbbells. Exhale and lift on the way up.",
  timer: { kind: "reps", sets: 2, reps: 8, perSide: true },
};

export const sidePlankKnees: Exercise = {
  id: "side-plank-knees",
  name: "Side plank from knees",
  dose: "2 × 20 sec per side",
  howTo: "Breathe throughout and lift gently on each exhale. Stop if the belly domes.",
  timer: { kind: "timed", sets: 2, seconds: 20, perSide: true, restSec: 10 },
};

export const singleLegGluteBridge: Exercise = {
  id: "single-leg-glute-bridge",
  name: "Single-leg glute bridge",
  dose: "2 × 8 per side",
  howTo: "Exhale and lift the pelvic floor, then raise the hips on one leg.",
  timer: { kind: "reps", sets: 2, reps: 8, perSide: true },
};

/* ---------- Week 4 ---------- */

export const theKnack: Exercise = {
  id: "the-knack",
  name: "The knack",
  dose: "2 × 8",
  howTo:
    "Lift the pelvic floor a split second before a strong cough or sharp exhale. This is the reflex she needs before jumps.",
  timer: { kind: "reps", sets: 2, reps: 8 },
};

export const squatQuickFlicks: Exercise = {
  id: "squat-quick-flicks",
  name: "Quick flicks in a squat",
  dose: "3 × 10",
  howTo: "Hold a shallow squat and do fast lifts and releases.",
  timer: { kind: "flicks", sets: 3, reps: 10, beatSec: 1, restSec: 15 },
};

export const heelRaisesExhale: Exercise = {
  id: "heel-raises-exhale",
  name: "Heel raises with exhale",
  dose: "2 × 15",
  howTo: "Exhale and lift the pelvic floor as she rises onto her toes; lower slowly.",
  timer: { kind: "reps", sets: 2, reps: 15 },
};

export const stepUpExhale: Exercise = {
  id: "step-up-exhale",
  name: "Step-up with exhale",
  dose: "2 × 8 per side",
  howTo: "Low box. Exhale and lift just before driving up.",
  timer: { kind: "reps", sets: 2, reps: 8, perSide: true },
};
