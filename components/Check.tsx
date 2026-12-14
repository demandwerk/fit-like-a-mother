/** A big stamped tick, flash-tattoo style. */
export default function Check({ checked, size = "lg" }: { checked: boolean; size?: "lg" | "md" }) {
  const box = size === "lg" ? "size-11" : "size-9";
  return (
    <span
      className={`${box} flex shrink-0 items-center justify-center rounded-full border-[3px] border-line ${
        checked ? "bg-gold" : "bg-surface-2"
      }`}
    >
      {checked && (
        <svg viewBox="0 0 24 24" className="stamp size-[70%]" aria-hidden>
          <path d="M4 12.5l5 5L20 6" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}
