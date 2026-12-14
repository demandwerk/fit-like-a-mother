/** Guided timer configs. Every exercise gets one; "reps" is the simple counter. */
export type TimerConfig =
  | {
      kind: "breath";
      /** Total pacer length in seconds. */
      durationSec: number;
      inhaleSec: number;
      exhaleSec: number;
    }
  | {
      kind: "hold";
      reps: number;
      /** Default hold length; adjustable between minHoldSec and maxHoldSec. */
      holdSec: number;
      minHoldSec: number;
      maxHoldSec: number;
      relaxSec: number;
    }
  | {
      kind: "flicks";
      sets: number;
      reps: number;
      /** Seconds per flick (lift + release). */
      beatSec: number;
      restSec: number;
    }
  | {
      /** Count-down holds, e.g. a 20 sec side plank per side. */
      kind: "timed";
      sets: number;
      seconds: number;
      /** Hold each side in turn within a set. */
      perSide?: boolean;
      /** Rest between holds (side switches and sets). */
      restSec: number;
    }
  | {
      kind: "reps";
      sets: number;
      reps: number;
      /** Count reps for the left side, then the right, within each set. */
      perSide?: boolean;
    };

export type Exercise = {
  /** Stable id; used to store ticks. Don't change it once a week is in use. */
  id: string;
  name: string;
  /** Display string, e.g. "2 × 10". */
  dose: string;
  /** 1–2 sentences. */
  howTo: string;
  timer?: TimerConfig;
};

export type Session = {
  exercises: Exercise[];
};

export type Protocol = {
  week: number;
  focus: string;
  /** Optional extra line shown under the focus. */
  note?: string;
  /** Exactly 3 training-day sessions, in order. */
  sessions: [Session, Session, Session];
  offDaySet: {
    /** e.g. "Off-day set (5 min)" */
    title: string;
    note?: string;
    exercises: Exercise[];
    /** How many off days to track this week. */
    count: number;
  };
};
