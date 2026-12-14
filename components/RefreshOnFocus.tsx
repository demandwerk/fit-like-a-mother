"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Pulls fresh data when the app comes back to the foreground, so both phones stay in sync. */
export default function RefreshOnFocus() {
  const router = useRouter();
  useEffect(() => {
    const onVis = () => document.visibilityState === "visible" && router.refresh();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [router]);
  return null;
}
