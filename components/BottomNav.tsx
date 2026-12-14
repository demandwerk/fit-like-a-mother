"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Today", match: (p: string) => p === "/" || p.startsWith("/session"), icon: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" },
  { href: "/week", label: "Week", match: (p: string) => p.startsWith("/week"), icon: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" },
  { href: "/guide", label: "Guide", match: (p: string) => p.startsWith("/guide"), icon: "M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11" },
  { href: "/readiness", label: "Ready", match: (p: string) => p.startsWith("/readiness"), icon: "M13 2L5 14h6l-1 8 8-12h-6z" },
  { href: "/log", label: "Log", match: (p: string) => p.startsWith("/log"), icon: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-line bg-surface pb-[env(safe-area-inset-bottom)] text-text">
      <ul className="mx-auto flex max-w-lg">
        {items.map((it) => {
          const active = it.match(path);
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 py-2 font-cond text-sm font-bold uppercase tracking-wide ${active ? "text-red" : "text-muted"}`}
              >
                <span className={`flex h-8 w-14 items-center justify-center rounded-full ${active ? "bg-gold/30" : ""}`}>
                  <svg viewBox="0 0 24 24" className="size-6" fill={active && it.label === "Today" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
                    <path d={it.icon} />
                  </svg>
                </span>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
