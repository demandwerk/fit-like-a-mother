"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Device-local preferences (not workout data, so localStorage is fine here). */
const KEY = "flam:feedback";
type Prefs = { sound: boolean; haptics: boolean };
const defaults: Prefs = { sound: true, haptics: true };

export type Cue = "start" | "inhale" | "exhale" | "hold" | "relax" | "beat" | "rest" | "done";

const tones: Record<Cue, [number, number]> = {
  // [frequency Hz, duration s]: soft, low sine tones
  start: [440, 0.18],
  inhale: [392, 0.35],
  exhale: [523, 0.35],
  hold: [523, 0.3],
  relax: [392, 0.3],
  beat: [660, 0.06],
  rest: [330, 0.3],
  done: [587, 0.6],
};

let ctx: AudioContext | null = null;

function play(cue: Cue) {
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    const [freq, dur] = tones[cue];
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(cue === "beat" ? 0.08 : 0.14, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
    if (cue === "done") {
      const o2 = ctx.createOscillator();
      o2.type = "sine";
      o2.frequency.value = freq * 1.5;
      o2.connect(gain);
      o2.start(t + 0.15);
      o2.stop(t + dur + 0.05);
    }
  } catch {
    /* audio not available */
  }
}

export function useFeedback() {
  const [prefs, setPrefs] = useState<Prefs>(defaults);
  const prefsRef = useRef(prefs);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from device storage
      if (saved) setPrefs({ ...defaults, ...JSON.parse(saved) });
    } catch {}
  }, []);

  useEffect(() => {
    prefsRef.current = prefs;
  }, [prefs]);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((p) => {
      const next = { ...p, ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const cue = useCallback((c: Cue) => {
    const p = prefsRef.current;
    if (p.sound) play(c);
    if (p.haptics && "vibrate" in navigator) navigator.vibrate(c === "beat" ? 25 : c === "done" ? [80, 60, 80] : 60);
  }, []);

  return { prefs, update, cue };
}

/** Keeps the screen awake while a timer runs, where supported. */
export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    navigator.wakeLock
      .request("screen")
      .then((l) => {
        if (cancelled) void l.release();
        else lock = l;
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      void lock?.release();
    };
  }, [active]);
}
