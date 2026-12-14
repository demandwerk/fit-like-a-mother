export const exhaleRule = {
  title: "The one rule for every lift: exhale on the effort.",
  body: "On the hard part of each rep (standing up from a squat, pulling, jumping), breathe out and lift the pelvic floor. Holding the breath and bearing down is what overloads it.",
};

export const readiness = {
  title: "Ready for jumping and impact? (all symptom-free)",
  note: "These come from postpartum return-to-run guidelines.",
  items: [
    { key: "ready-walk-30", label: "Walk 30 minutes" },
    { key: "ready-balance", label: "Single-leg balance, 10 sec per side" },
    { key: "ready-sl-squat", label: "10 single-leg squats per side" },
    { key: "ready-sl-bridge", label: "20 single-leg glute bridges per side" },
    { key: "ready-calf-raise", label: "20 single-leg calf raises per side" },
    { key: "ready-jog", label: "Jog in place for 1 minute" },
    { key: "ready-hops", label: "10 hops in place per leg" },
  ],
};

export const backOff = {
  title: "Signs to back off",
  body: "Any of these during or after a workout (including the next day) means easing off jumping and heavy lifting for that session. If they keep coming back, see the PT rather than pushing harder.",
  signs: ["Leaking", "Heaviness or a dragging feeling in the pelvis", "Belly doming", "Pelvic or low back pain"],
};

export const symptoms = [
  { key: "leaking", label: "Leaking" },
  { key: "heaviness", label: "Heaviness" },
  { key: "doming", label: "Doming" },
  { key: "pain", label: "Pain" },
] as const;

export type SymptomKey = (typeof symptoms)[number]["key"];
