"use client";

import { useTransition } from "react";
import { deleteLog } from "@/app/actions";

export default function DeleteLogButton({ id }: { id: number }) {
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => confirm("Delete this check-in?") && start(() => deleteLog(id))}
      className="mt-2 text-sm font-semibold text-muted underline disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
