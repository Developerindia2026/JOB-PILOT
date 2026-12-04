"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import { PLANS, formatINR } from "@/config/pricing";

/* Shows the plan chosen on /pricing (?plan=pro&billing=yearly) above the signup form.
   Purely informational — payment happens after signup, on the backend. */
export default function SelectedPlan() {
  const params = useSearchParams();
  const plan = PLANS.find((p) => p.id === params.get("plan"));
  if (!plan || plan.price.monthly === 0) return null;

  const billing = params.get("billing") === "yearly" ? "yearly" : "monthly";

  return (
    <div className="glass mb-6 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm">
      <span className="flex items-center gap-2 text-slate-300">
        <Sparkles size={16} className="text-violet-300" />
        <span>
          <b className="text-white">{plan.name}</b> · {formatINR(plan.price[billing])}/{billing === "yearly" ? "year" : "month"}
        </span>
      </span>
      <Link href="/pricing" className="font-medium text-indigo-300 hover:text-white">
        Change
      </Link>
    </div>
  );
}
