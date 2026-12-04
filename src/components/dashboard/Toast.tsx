"use client";

import { useEffect } from "react";
import { CircleCheck, X } from "lucide-react";

/* Success toast: bottom-right on desktop, full-width bottom bar on mobile.
   Closes itself after `duration` ms or with the × button. */
export default function Toast({
  title,
  message,
  onClose,
  duration = 4000,
}: {
  title: string;
  message?: string;
  onClose: () => void;
  duration?: number;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-up fixed inset-x-4 bottom-4 z-[60] flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-ink-900 p-4 shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
        <CircleCheck size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white">{title}</p>
        {message && <p className="mt-0.5 text-sm text-slate-400">{message}</p>}
      </div>
      <button type="button" onClick={onClose} aria-label="Dismiss" className="rounded-lg p-1 text-slate-500 transition hover:bg-white/5 hover:text-white">
        <X size={16} />
      </button>
      {/* Time-left bar */}
      <span
        style={{ animationDuration: `${duration}ms` }}
        className="animate-toast-timer absolute inset-x-4 bottom-0 h-0.5 origin-left rounded-full bg-emerald-400/60"
      />
    </div>
  );
}
