"use client";

import Link, { useLinkStatus } from "next/link";
import { useState } from "react";
import { Check, LoaderCircle, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { MAX_SAVINGS_PERCENT, PLANS, formatINR, monthlyEquivalent, yearlySavings, type BillingInterval, type Plan } from "@/config/pricing";

/* ==========================================================================
   Billing toggle + three plan cards. All numbers come from config/pricing.ts.
   ========================================================================== */
export default function PricingPlans() {
  const [billing, setBilling] = useState<BillingInterval>("monthly");

  return (
    <>
      {/* ---------- Monthly / Yearly toggle ---------- */}
      <div className="mb-14 flex justify-center">
        <div role="radiogroup" aria-label="Billing interval" className="glass inline-flex rounded-full p-1.5">
          {(["monthly", "yearly"] as const).map((interval) => (
            <button
              key={interval}
              role="radio"
              aria-checked={billing === interval}
              onClick={() => setBilling(interval)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
                billing === interval ? "bg-brand text-white shadow-lg shadow-indigo-600/30" : "text-slate-400 hover:text-white"
              }`}
            >
              {interval}
              {interval === "yearly" && (
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-xs text-emerald-300">
                  Save {MAX_SAVINGS_PERCENT}%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ---------- Plan cards (equal height, centred) ---------- */}
      <div className="mx-auto grid max-w-md gap-6 lg:max-w-6xl lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.id} delay={i * 120} className="h-full">
            <PlanCard plan={plan} billing={billing} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

/* ---------- Single plan card ---------- */
function PlanCard({ plan, billing }: { plan: Plan; billing: BillingInterval }) {
  const isFree = plan.price.monthly === 0;
  const isYearly = billing === "yearly";
  const perMonth = isYearly ? monthlyEquivalent(plan) : plan.price.monthly;

  return (
    <div
      className={`relative h-full rounded-3xl p-px ${
        plan.popular
          ? // Gradient border only (not .bg-brand, which forces the dark palette on its children)
            "bg-[linear-gradient(135deg,var(--color-brand-blue),var(--color-brand-indigo)_50%,var(--color-brand-violet))] shadow-2xl shadow-indigo-600/30"
          : "bg-white/10"
      }`}
    >
      <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-ink-900 p-7 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">{plan.name}</h3>
          {plan.badge && (
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${plan.popular ? "bg-brand" : "bg-white/10 text-violet-200"}`}>
              {plan.badge}
            </span>
          )}
        </div>
        {/* min-height keeps prices aligned across cards */}
        <p className="mt-2 min-h-10 text-sm text-slate-400">{plan.audience}</p>

        {/* Price */}
        <div className="mt-8">
          <p className="flex items-end gap-1">
            {/* key forces a re-mount so the price animates when billing changes */}
            <span key={billing} className="animate-fade-up text-5xl font-extrabold tracking-tight text-white">
              {isFree ? "₹0" : formatINR(perMonth)}
            </span>
            <span className="mb-1.5 text-slate-400">/month</span>
          </p>
          {/* Actual amount charged is always shown clearly */}
          <p className="mt-2 h-10 text-sm text-slate-400">
            {isFree && "Free forever · no card required"}
            {!isFree && !isYearly && "Billed monthly · cancel anytime"}
            {!isFree && isYearly && (
              <>
                Billed {formatINR(plan.price.yearly)} yearly ·{" "}
                <span className="font-semibold text-emerald-300">Save {formatINR(yearlySavings(plan))}</span>
              </>
            )}
          </p>
        </div>

        <CheckoutLink plan={plan} billing={billing} />

        {/* Features */}
        <div className="mt-8 border-t border-white/10 pt-8">
          {plan.inherits && <p className="mb-4 text-sm font-semibold text-white">{plan.inherits}</p>}
          <ul className="space-y-3 text-sm">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-3 text-slate-300">
                <Check size={18} className="shrink-0 text-emerald-400" /> {f}
              </li>
            ))}
            {plan.limits?.map((f) => (
              <li key={f} className="flex gap-3 text-slate-500 line-through">
                <X size={18} className="shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Checkout CTA ----------
   No payment happens on the client. The button sends the user to sign up with
   the chosen plan; the backend will create the Cashfree order and only activate
   the subscription after a verified payment webhook. */
function CheckoutLink({ plan, billing }: { plan: Plan; billing: BillingInterval }) {
  return (
    <Link
      href={`/signup?plan=${plan.id}&billing=${billing}`}
      prefetch={false}
      className={`mt-8 flex items-center justify-center gap-2 rounded-xl py-3 font-semibold transition hover:-translate-y-0.5 ${
        plan.popular ? "bg-brand shadow-lg shadow-indigo-600/30" : "border border-white/15 bg-white/5 hover:bg-white/10"
      }`}
    >
      {plan.cta}
      <PendingSpinner />
    </Link>
  );
}

// Real loading state: visible only while the navigation is in flight
function PendingSpinner() {
  const { pending } = useLinkStatus();
  return <LoaderCircle size={18} aria-hidden className={`animate-spin transition-opacity ${pending ? "opacity-100" : "w-0 opacity-0"}`} />;
}
