"use client";

type Props = {
  running: boolean;
  started: boolean;
  finished: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
};

export default function Controls({ running, started, finished, onStart, onPause, onReset }: Props) {
  return (
    <div className="mt-6 flex items-center justify-center gap-3">
      {!finished &&
        (running ? (
          <button onClick={onPause} className="flash-btn min-w-36 bg-surface-2 px-6 py-3 text-xl text-text">
            Pause
          </button>
        ) : (
          <button onClick={onStart} className="flash-btn min-w-36 bg-gold px-6 py-3 text-xl text-ink">
            {started ? "Resume" : "Start"}
          </button>
        ))}
      {started && (
        <button onClick={onReset} className="flash-btn bg-surface px-5 py-3 text-lg text-text">
          Reset
        </button>
      )}
    </div>
  );
}
