"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** A pausable stopwatch driven by requestAnimationFrame. Returns elapsed seconds. */
export function useClock() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const base = useRef(0); // elapsed before the current run
  const startedAt = useRef(0);
  const resetting = useRef(false);

  useEffect(() => {
    if (!running) return;
    startedAt.current = performance.now();
    let raf = 0;
    const tick = () => {
      setElapsed(base.current + (performance.now() - startedAt.current) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (resetting.current) resetting.current = false;
      else base.current += (performance.now() - startedAt.current) / 1000;
    };
  }, [running]);

  const start = useCallback(() => setRunning(true), []);
  const pause = useCallback(() => setRunning(false), []);
  const reset = useCallback(() => {
    setRunning((r) => {
      if (r) resetting.current = true;
      return false;
    });
    base.current = 0;
    setElapsed(0);
  }, []);

  return { running, elapsed, start, pause, reset };
}

/** Fires `onChange` whenever `value` changes while running (used for phase cues). */
export function useOnChange<T>(value: T, onChange: (v: T) => void, enabled: boolean) {
  const prev = useRef(value);
  useEffect(() => {
    if (enabled && prev.current !== value) onChange(value);
    prev.current = value;
  }, [value, onChange, enabled]);
}

export const fmt = (s: number) => {
  const t = Math.max(0, Math.ceil(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};
