"use client";

import { useState } from "react";

/* Accessible on/off switch. Local state only — persistence comes with the backend. */
export default function Toggle({ defaultOn = false, label }: { defaultOn?: boolean; label: string }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn(!on)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "bg-brand" : "bg-white/15"}`}
    >
      <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-[#fff] shadow transition ${on ? "translate-x-5" : ""}`} />
    </button>
  );
}
