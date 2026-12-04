"use client";

import { useState } from "react";
import { btnSecondary } from "./ui";

/* Two-step cancel: nothing changes until the user confirms.
   TODO: call the cancel-subscription endpoint (cancel_at_period_end = true). */
export default function CancelPlan({ periodEnd }: { periodEnd: string }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming)
    return (
      <button onClick={() => setConfirming(true)} className="text-sm font-medium text-rose-300 hover:text-rose-200">
        Cancel subscription
      </button>
    );

  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-500/[0.06] p-4 text-sm">
      <p className="text-rose-100">
        Your plan stays active until <b>{periodEnd}</b>, then moves to Starter. Unused credits won&apos;t carry over.
      </p>
      <div className="mt-3 flex gap-3">
        <button onClick={() => setConfirming(false)} className={btnSecondary}>
          Keep plan
        </button>
        <button className="rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-400">Confirm cancellation</button>
      </div>
    </div>
  );
}
