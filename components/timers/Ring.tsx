/** Circular progress ring with content in the middle. */
export default function Ring({
  progress,
  color = "var(--red)",
  children,
}: {
  progress: number;
  color?: string;
  children: React.ReactNode;
}) {
  const r = 88;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative mx-auto aspect-square w-52">
      <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="14" />
        <circle
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, progress)))}
        />
        <circle cx="100" cy="100" r={r + 9} fill="none" stroke="var(--line)" strokeWidth="3" />
        <circle cx="100" cy="100" r={r - 9} fill="none" stroke="var(--line)" strokeWidth="3" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}
