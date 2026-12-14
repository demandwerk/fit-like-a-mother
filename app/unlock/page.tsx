"use client";

import { useActionState } from "react";
import { unlock } from "@/app/actions";
import TigerEmblem from "@/components/TigerEmblem";

export default function Unlock() {
  const [error, action, pending] = useActionState(unlock, null);
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-3xl leading-none text-on-bg">Fit Like a</p>
      <TigerEmblem className="my-3 size-48 drop-shadow-[4px_4px_0_var(--line)]" />
      <p className="font-display text-5xl leading-none text-on-bg">Mother</p>
      <form action={action} className="mt-10 w-full">
        <label htmlFor="passcode" className="font-cond text-lg font-bold uppercase tracking-[0.12em] text-on-bg">
          Household passcode
        </label>
        <input
          id="passcode"
          name="passcode"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          className="mt-2 w-full rounded-full border-[3px] border-line bg-surface px-5 py-4 text-center text-2xl text-text shadow-[3px_3px_0_var(--line)] focus:outline-none focus:ring-4 focus:ring-gold/70"
        />
        {error && <p className="mt-3 text-lg font-semibold text-on-bg">{error}</p>}
        <button disabled={pending} className="flash-btn mt-5 w-full bg-accent py-4 text-2xl text-accent-text disabled:opacity-60">
          {pending ? "Checking…" : "Let's go"}
        </button>
      </form>
    </main>
  );
}
