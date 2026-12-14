"use client";

import { useEffect } from "react";

/** Bottom sheet modal. */
export default function Sheet({
  open,
  onClose,
  children,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  label: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={label}>
      <div className="fade-in absolute inset-0 bg-black/55" onClick={onClose} />
      <div className="sheet-in relative max-h-[94dvh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] border-x-[3px] border-t-[3px] border-line bg-surface px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-text">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-line/30" />
        {children}
      </div>
    </div>
  );
}
