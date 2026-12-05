import type { LucideIcon } from "lucide-react";

/* ==========================================================================
   Small shared building blocks for every dashboard page.
   ========================================================================== */

/* ---------- Shared class strings ---------- */
export const inputClass =
  "w-full rounded-xl border border-white/10 bg-ink-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20";
export const labelClass = "mb-1.5 block text-sm font-medium text-slate-300";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50";
export const btnBrand =
  "bg-brand inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50";

/* ---------- Page title row ---------- */
export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-400 sm:text-base">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

/* ---------- Card with optional header ---------- */
export function Card({
  title,
  description,
  action,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-white/10 bg-ink-900/60 p-5 sm:p-6 ${className}`}>
      {title && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-semibold text-white">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-slate-400">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/* ---------- KPI tile ---------- */
export function StatCard({ label, value, hint, icon: Icon }: { label: string; value: React.ReactNode; hint?: string; icon: LucideIcon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{label}</p>
        <span className="grid size-9 place-items-center rounded-xl bg-indigo-500/10 text-indigo-300">
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold text-white">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

/* ---------- Coloured pill ---------- */
const TONES = {
  slate: "bg-white/5 text-slate-300",
  indigo: "bg-indigo-500/15 text-indigo-200",
  violet: "bg-violet-500/15 text-violet-200",
  sky: "bg-sky-500/15 text-sky-200",
  green: "bg-emerald-500/15 text-emerald-300",
  amber: "bg-amber-500/15 text-amber-300",
  rose: "bg-rose-500/15 text-rose-300",
};
export type Tone = keyof typeof TONES;

export function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: Tone }) {
  return <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap ${TONES[tone]}`}>{children}</span>;
}

/* ---------- Compatibility score pill (strong / good / fair) ---------- */
export const scoreTone = (score: number): Tone => (score >= 85 ? "green" : score >= 75 ? "indigo" : "amber");

export function ScoreBadge({ score }: { score: number }) {
  return (
    <Badge tone={scoreTone(score)}>
      <span className="font-bold">{score}%</span> match
    </Badge>
  );
}

/* ---------- Progress bar ---------- */
export function Progress({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-white/10 ${className}`} role="progressbar" aria-valuenow={Number.isFinite(value) ? value : 0} aria-valuemin={0} aria-valuemax={100}>
      <div className="bg-brand h-full rounded-full" style={{ width: `${Number.isFinite(value) ? Math.min(Math.max(value, 0), 100) : 0}%` }} />
    </div>
  );
}

/* ---------- Company initial avatar ---------- */
export function CompanyLogo({ name, size = "size-10" }: { name: string; size?: string }) {
  return <span className={`${size} grid shrink-0 place-items-center rounded-xl bg-ink-800 font-bold text-indigo-200`}>{name[0] ?? "?"}</span>;
}
