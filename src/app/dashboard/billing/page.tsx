import type { Metadata } from "next";
import { Coins, Download } from "lucide-react";
import { BuyCreditsButton, UpdatePlanButton } from "@/components/dashboard/BillingActions";
import CancelPlan from "@/components/dashboard/CancelPlan";
import { Badge, Card, PageHeader, Progress } from "@/components/dashboard/ui";
import { CREDIT_COSTS, PLANS, formatINR } from "@/config/pricing";

export const metadata: Metadata = { title: "Billing & credits" };

// No data source yet: these stay empty until they are loaded from the database
const USER = { plan: "pro" as const, credits: { available: 0, monthly: 0, resetsIn: "—" } };
const RESUMES: unknown[] = [];
const CREDIT_HISTORY: { id: string; operation: string; credits: number; balance: number; date: string }[] = [];
const INVOICES: { id: string; plan: string; amount: number; date: string; status: string }[] = [];

// Sample subscription record (comes from user_subscriptions later)
const SUBSCRIPTION = { status: "active", interval: "monthly" as const, nextBilling: "13 Dec 2026", periodEnd: "12 Dec 2026", method: "—" };

export default function BillingPage() {
  const plan = PLANS.find((p) => p.id === USER.plan)!;
  const { available, monthly, resetsIn } = USER.credits;

  // Usage vs plan limits
  const USAGE = [
    { label: "AI credits used", used: monthly - available, limit: monthly },
    { label: "Resume versions", used: RESUMES.length, limit: 5 },
    { label: "Saved jobs", used: 0, limit: null },
    { label: "Tracked applications", used: 0, limit: null },
  ];

  return (
    <>
      <PageHeader
        title="Billing & credits"
        description="Manage your subscription, AI credits and payment history."
        actions={
          <div className="flex flex-wrap gap-2">
            <BuyCreditsButton />
            <UpdatePlanButton currentPlan={plan.id} />
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* ---------- Current plan ---------- */}
        <Card className="relative overflow-hidden xl:col-span-2">
          <div className="bg-brand absolute -top-24 -right-24 size-64 rounded-full opacity-20 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm text-slate-400">Current plan</p>
              <p className="mt-1 flex items-center gap-3 text-3xl font-extrabold text-white">
                {plan.name} <Badge tone="green">Active</Badge>
              </p>
              <p className="mt-2 text-slate-400">
                {formatINR(plan.price[SUBSCRIPTION.interval])} / month · billed {SUBSCRIPTION.interval}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-4 text-sm sm:text-right">
              <div>
                <dt className="text-slate-500">Next billing date</dt>
                <dd className="font-semibold text-white">{SUBSCRIPTION.nextBilling}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Payment method</dt>
                <dd className="font-semibold text-white">{SUBSCRIPTION.method}</dd>
              </div>
            </dl>
          </div>
          <div className="relative mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">Save {formatINR(plan.price.monthly * 12 - plan.price.yearly)} a year by switching to yearly billing.</p>
            <div className="flex flex-wrap items-center gap-4">
              <CancelPlan periodEnd={SUBSCRIPTION.periodEnd} />
              <UpdatePlanButton currentPlan={plan.id} />
            </div>
          </div>
        </Card>

        {/* ---------- Credits ---------- */}
        <Card title="AI credits" action={<Coins size={20} className="text-amber-300" />}>
          <p className="text-4xl font-extrabold text-white">
            {available}
            <span className="text-lg font-medium text-slate-500"> / {monthly}</span>
          </p>
          <p className="mt-1 mb-4 text-sm text-slate-400">Resets in {resetsIn} · unused credits don&apos;t roll over</p>
          <Progress value={monthly > 0 ? (available / monthly) * 100 : 0} />
          <BuyCreditsButton className="mt-5 w-full" />
        </Card>

        {/* ---------- Usage & limits ---------- */}
        <Card title="Plan usage" className="xl:col-span-2">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {USAGE.map((u) => (
              <div key={u.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">{u.label}</span>
                  <span className="font-semibold text-white">
                    {u.used} / {u.limit ?? "Unlimited"}
                  </span>
                </div>
                <Progress value={u.limit ? (u.used / u.limit) * 100 : 100} />
              </div>
            ))}
          </div>
        </Card>

        {/* ---------- Credit costs ---------- */}
        <Card title="Credit costs">
          <ul className="space-y-2 text-sm">
            {CREDIT_COSTS.map((c) => (
              <li key={c.operation} className="flex justify-between">
                <span className="text-slate-400">{c.operation}</span>
                <span className="font-semibold text-white">{c.credits}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* ---------- Credit transactions ---------- */}
        <Card title="Credit history" className="xl:col-span-3">
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs tracking-wider text-slate-500 uppercase">
                <tr>
                  <th className="px-5 pb-3 font-medium sm:px-6">Operation</th>
                  <th className="px-5 pb-3 font-medium sm:px-6">Date</th>
                  <th className="px-5 pb-3 text-right font-medium sm:px-6">Credits</th>
                  <th className="px-5 pb-3 text-right font-medium sm:px-6">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {CREDIT_HISTORY.map((c) => (
                  <tr key={c.id}>
                    <td className="px-5 py-3 text-white sm:px-6">{c.operation}</td>
                    <td className="px-5 py-3 text-slate-400 sm:px-6">{c.date}</td>
                    <td className={`px-5 py-3 text-right font-semibold sm:px-6 ${c.credits > 0 ? "text-emerald-300" : "text-slate-300"}`}>
                      {c.credits > 0 ? `+${c.credits}` : c.credits}
                    </td>
                    <td className="px-5 py-3 text-right text-slate-400 sm:px-6">{c.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* ---------- Invoices ---------- */}
        <Card title="Billing history" description="Payments are processed securely by Cashfree" className="xl:col-span-3">
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="text-xs tracking-wider text-slate-500 uppercase">
                <tr>
                  <th className="px-5 pb-3 font-medium sm:px-6">Invoice</th>
                  <th className="px-5 pb-3 font-medium sm:px-6">Plan</th>
                  <th className="px-5 pb-3 font-medium sm:px-6">Date</th>
                  <th className="px-5 pb-3 font-medium sm:px-6">Amount</th>
                  <th className="px-5 pb-3 font-medium sm:px-6">Status</th>
                  <th className="px-5 pb-3 sm:px-6" />
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {INVOICES.map((inv) => (
                  <tr key={inv.id}>
                    <td className="px-5 py-3 font-medium text-white sm:px-6">{inv.id}</td>
                    <td className="px-5 py-3 text-slate-400 sm:px-6">{inv.plan}</td>
                    <td className="px-5 py-3 text-slate-400 sm:px-6">{inv.date}</td>
                    <td className="px-5 py-3 text-white sm:px-6">{formatINR(inv.amount)}</td>
                    <td className="px-5 py-3 sm:px-6">
                      <Badge tone={inv.status === "Paid" ? "green" : "rose"}>{inv.status}</Badge>
                    </td>
                    <td className="px-5 py-3 text-right sm:px-6">
                      {inv.status === "Paid" && (
                        <button aria-label={`Download ${inv.id}`} className="text-slate-400 hover:text-white">
                          <Download size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
