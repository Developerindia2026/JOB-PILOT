"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Check, Coins, LoaderCircle, ShieldCheck, Sparkles, X } from "lucide-react";
import Toast from "./Toast";
import { btnBrand, btnSecondary } from "./ui";
import { PLANS, formatINR, monthlyEquivalent, yearlySavings, type BillingInterval, type PlanId } from "@/config/pricing";

/* ==========================================================================
   Billing actions: Update plan + Purchase credits.
   Payments are simulated for now.
   TODO: create a Cashfree order on the backend and open its checkout here.
   ========================================================================== */

const CREDIT_PACKS = [
  { id: "c100", credits: 100, price: 99 },
  { id: "c250", credits: 250, price: 199, badge: "Best value" },
  { id: "c600", credits: 600, price: 399 },
];

type ToastState = { title: string; message?: string } | null;

/* Shared modal: bottom sheet on mobile, centred card on larger screens */
function Modal({ title, subtitle, onClose, children }: { title: string; subtitle: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="animate-fade-up relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-5 shadow-2xl sm:max-w-2xl sm:rounded-3xl sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">{title}</h2>
            <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function useFakePayment(onDone: () => void) {
  const [paying, setPaying] = useState(false);
  const pay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      onDone();
    }, 1200);
  };
  return { paying, pay };
}

/* ---------------------------------------------------------------- Update plan */
export function UpdatePlanButton({ currentPlan, className = "" }: { currentPlan: PlanId; className?: string }) {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<PlanId>(currentPlan);
  const [active, setActive] = useState<PlanId>(currentPlan);
  const [interval, setInterval] = useState<BillingInterval>("monthly");
  const [toast, setToast] = useState<ToastState>(null);
  const close = useCallback(() => setOpen(false), []);
  const closeToast = useCallback(() => setToast(null), []);

  const chosen = PLANS.find((p) => p.id === plan)!;
  const isCurrent = plan === active;
  const { paying, pay } = useFakePayment(() => {
    setActive(plan);
    setOpen(false);
    setToast({ title: `You're now on ${chosen.name}`, message: chosen.price.monthly ? `Billed ${interval}. Your new credits are ready.` : "Your plan changes at the end of this billing period." });
  });

  return (
    <>
      <button onClick={() => setOpen(true)} className={`${btnBrand} ${className}`}>
        <Sparkles size={16} /> Update plan
      </button>

      {open && (
        <Modal title="Update your plan" subtitle="Pick the plan that fits your job search. Change or cancel anytime." onClose={close}>
          {/* Monthly / yearly */}
          <div className="mb-4 flex w-fit rounded-xl border border-white/10 p-1">
            {(["monthly", "yearly"] as const).map((i) => (
              <button
                key={i}
                onClick={() => setInterval(i)}
                aria-pressed={interval === i}
                className={`rounded-lg px-4 py-1.5 text-sm font-medium capitalize transition ${interval === i ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}
              >
                {i}
                {i === "yearly" && <span className="ml-1.5 text-xs normal-case text-emerald-400">Save more</span>}
              </button>
            ))}
          </div>

          {/* Plans */}
          <div className="grid gap-3 sm:grid-cols-3">
            {PLANS.map((p) => {
              const selected = plan === p.id;
              const price = interval === "yearly" ? monthlyEquivalent(p) : p.price.monthly;
              return (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  aria-pressed={selected}
                  className={`relative flex flex-col rounded-2xl border p-4 text-left transition ${
                    selected ? "border-indigo-400 bg-indigo-500/10 ring-1 ring-indigo-400/40" : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">{p.name}</span>
                    <span className={`grid size-5 place-items-center rounded-full border ${selected ? "bg-brand border-transparent text-white" : "border-white/20"}`}>
                      {selected && <Check size={12} />}
                    </span>
                  </span>
                  <span className="mt-2 text-2xl font-extrabold text-white">
                    {price ? formatINR(price) : "Free"}
                    {price > 0 && <span className="text-sm font-medium text-slate-500"> /mo</span>}
                  </span>
                  <span className="mt-1 text-xs text-slate-400">{p.aiCredits} AI credits / month</span>
                  {interval === "yearly" && yearlySavings(p) > 0 && (
                    <span className="mt-1 text-xs text-emerald-400">Save {formatINR(yearlySavings(p))} a year</span>
                  )}
                  {p.id === active && <span className="mt-3 w-fit rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-300">Current plan</span>}
                </button>
              );
            })}
          </div>

          {/* Summary + pay */}
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              {isCurrent ? (
                "This is your current plan."
              ) : (
                <>
                  <span className="text-white">{chosen.name}</span> ·{" "}
                  {chosen.price.monthly ? `${formatINR(chosen.price[interval])} billed ${interval}` : "No payment needed"}
                </>
              )}
            </p>
            <div className="flex gap-2">
              <button onClick={close} className={`${btnSecondary} flex-1 sm:flex-none`}>
                Cancel
              </button>
              <button onClick={pay} disabled={isCurrent || paying} className={`${btnBrand} flex-1 sm:flex-none`}>
                {paying && <LoaderCircle size={16} className="animate-spin" />}
                {paying ? "Processing…" : chosen.price.monthly ? `Pay ${formatINR(chosen.price[interval])}` : "Switch plan"}
              </button>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck size={13} className="text-emerald-400" /> Secure payment via Cashfree · UPI, cards and net banking
          </p>
        </Modal>
      )}

      {toast && <Toast title={toast.title} message={toast.message} onClose={closeToast} />}
    </>
  );
}

/* ------------------------------------------------------------ Purchase credits */
export function BuyCreditsButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState(CREDIT_PACKS[1].id);
  const [toast, setToast] = useState<ToastState>(null);
  const close = useCallback(() => setOpen(false), []);
  const closeToast = useCallback(() => setToast(null), []);

  const chosen = CREDIT_PACKS.find((p) => p.id === pack)!;
  const { paying, pay } = useFakePayment(() => {
    setOpen(false);
    setToast({ title: `${chosen.credits} credits added`, message: "Top-up credits never expire." });
  });

  return (
    <>
      <button onClick={() => setOpen(true)} className={`${btnSecondary} ${className}`}>
        <Coins size={16} className="text-amber-300" /> Purchase credits
      </button>

      {open && (
        <Modal title="Purchase AI credits" subtitle="Top up anytime. Purchased credits never expire." onClose={close}>
          <div className="grid gap-3 sm:grid-cols-3">
            {CREDIT_PACKS.map((p) => {
              const selected = pack === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPack(p.id)}
                  aria-pressed={selected}
                  className={`relative rounded-2xl border p-4 text-left transition ${
                    selected ? "border-amber-400/70 bg-amber-500/10 ring-1 ring-amber-400/30" : "border-white/10 hover:border-white/20"
                  }`}
                >
                  {p.badge && (
                    <span className="absolute -top-2.5 right-3 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-ink-950">{p.badge}</span>
                  )}
                  <span className="flex items-center gap-2 text-2xl font-extrabold text-white">
                    <Coins size={20} className="text-amber-300" /> {p.credits}
                  </span>
                  <span className="mt-1 block text-sm text-slate-400">credits</span>
                  <span className="mt-3 block text-lg font-bold text-white">{formatINR(p.price)}</span>
                  <span className="text-xs text-slate-500">₹{(p.price / p.credits).toFixed(2)} per credit</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              <span className="text-white">{chosen.credits} credits</span> for {formatINR(chosen.price)}
            </p>
            <div className="flex gap-2">
              <button onClick={close} className={`${btnSecondary} flex-1 sm:flex-none`}>
                Cancel
              </button>
              <button onClick={pay} disabled={paying} className={`${btnBrand} flex-1 sm:flex-none`}>
                {paying && <LoaderCircle size={16} className="animate-spin" />}
                {paying ? "Processing…" : `Pay ${formatINR(chosen.price)}`}
              </button>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck size={13} className="text-emerald-400" /> Secure payment via Cashfree · UPI, cards and net banking
          </p>
        </Modal>
      )}

      {toast && <Toast title={toast.title} message={toast.message} onClose={closeToast} />}
    </>
  );
}
