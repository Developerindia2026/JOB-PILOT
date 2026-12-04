"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Bell,
  BellRing,
  Bot,
  CalendarClock,
  ChartColumn,
  FileText,
  LayoutDashboard,
  Mail,
  Radar,
  Search,
  SquareKanban,
  Target,
  TrendingUp,
} from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

/* ==========================================================================
   Hero product preview — an interactive mock of the JobPilot dashboard.
   All data below is sample content for illustration only.
   Interactions are cheap by design: charts are static SVG, hover state only
   re-renders when the hovered point changes, motion is transform/opacity.
   ========================================================================== */

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Radar, label: "Job feed" },
  { icon: Target, label: "Matches" },
  { icon: FileText, label: "Resumes" },
  { icon: SquareKanban, label: "Applications" },
  { icon: Bot, label: "AI assistant" },
  { icon: BellRing, label: "Alerts" },
  { icon: ChartColumn, label: "Analytics" },
];

const STATS = [
  { label: "Jobs discovered", value: 248, delta: "+32 this week", trend: [12, 18, 15, 22, 26, 24, 32] },
  { label: "Saved jobs", value: 36, delta: "+5 this week", trend: [3, 4, 4, 6, 5, 7, 8] },
  { label: "Applications", value: 18, delta: "+4 this week", trend: [1, 2, 2, 3, 2, 4, 4] },
  { label: "Interviews", value: 4, delta: "2 upcoming", trend: [0, 0, 1, 0, 1, 1, 2] },
];

type Mode = "Remote" | "Hybrid" | "On-site";
const MATCHES: { role: string; company: string; city: string; mode: Mode; source: string; score: number }[] = [
  { role: "Frontend Engineer", company: "Postman", city: "₹18–24 LPA", mode: "Remote", source: "LinkedIn", score: 92 },
  { role: "Full Stack Developer", company: "CRED", city: "Bengaluru", mode: "Hybrid", source: "Wellfound", score: 86 },
  { role: "UI Engineer", company: "Swiggy", city: "₹16–22 LPA", mode: "Remote", source: "Indeed", score: 83 },
  { role: "React Developer", company: "Zoho", city: "Chennai", mode: "On-site", source: "Naukri", score: 78 },
  { role: "SDE I — Web", company: "Razorpay", city: "Bengaluru", mode: "Hybrid", source: "Indeed", score: 71 },
];
const FILTERS = ["All", "Remote", "Hybrid"] as const;

const PIPELINE = [
  { stage: "Applied", count: 18 },
  { stage: "Assessment", count: 6 },
  { stage: "Interview", count: 4 },
  { stage: "Offer", count: 1 },
];

/* Applications sent per day (sample) */
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({
  label,
  value: [3, 5, 4, 7, 6, 2, 4][i],
}));
const MONTH = Array.from({ length: 30 }, (_, i) => ({
  label: `Nov ${i + 1}`,
  value: Math.round(3 + 2.5 * Math.sin(i / 2.3) + (i % 5 === 0 ? 2 : 0) + i / 10),
}));
const RANGES = { "7D": WEEK, "30D": MONTH } as const;

// Score colour bands: strong / good / fair
const scoreColor = (s: number) =>
  s >= 85 ? "bg-emerald-500/15 text-emerald-300" : s >= 75 ? "bg-indigo-500/20 text-indigo-200" : "bg-amber-500/15 text-amber-300";

/* ---------- Tiny trend line inside a stat tile ---------- */
function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${28 - (v / max) * 24}`).join(" ");
  return (
    <svg aria-hidden viewBox="0 0 100 30" preserveAspectRatio="none" className="h-7 w-14 shrink-0 text-indigo-300 sm:w-20">
      <polyline points={`0,30 ${pts} 100,30`} className="fill-current opacity-10" stroke="none" />
      <polyline
        points={pts}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ---------- Area chart: applications per day, with range switch + crosshair tooltip ---------- */
function ActivityChart() {
  const [range, setRange] = useState<keyof typeof RANGES>("7D");
  const [hover, setHover] = useState<number | null>(null);
  const data = RANGES[range];
  const n = data.length;
  const total = data.reduce((s, d) => s + d.value, 0);
  const yMax = Math.ceil(Math.max(...data.map((d) => d.value)) / 4) * 4; // nice round top
  const x = (i: number) => (i / (n - 1)) * 100;
  const y = (v: number) => 100 - (v / yMax) * 100;
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.value)}`).join(" ");
  const tickEvery = n > 7 ? 7 : 1;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - rect.left) / rect.width) * (n - 1));
    const next = Math.min(n - 1, Math.max(0, i));
    if (next !== hover) setHover(next);
  };

  const active = hover !== null ? data[hover] : null;

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">Applications sent</p>
          <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
            <span className="text-lg font-extrabold text-white">{total}</span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <TrendingUp size={12} /> {range === "7D" ? "+18%" : "+24%"}
            </span>
            vs previous {range === "7D" ? "week" : "month"}
          </p>
        </div>
        {/* Range switch */}
        <div role="group" aria-label="Time range" className="flex rounded-lg border border-white/10 bg-white/5 p-0.5 text-xs">
          {(Object.keys(RANGES) as (keyof typeof RANGES)[]).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={range === r}
              onClick={() => {
                setRange(r);
                setHover(null);
              }}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                range === r ? "bg-brand text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        {/* Y axis */}
        <div aria-hidden className="flex h-24 flex-col justify-between text-right text-[10px] text-slate-500 sm:h-28">
          <span>{yMax}</span>
          <span>{yMax / 2}</span>
          <span>0</span>
        </div>

        <div className="min-w-0 flex-1">
          {/* Plot + hover layer */}
          <div
            onPointerMove={onMove}
            onPointerDown={onMove}
            onPointerLeave={() => setHover(null)}
            className="relative h-24 cursor-crosshair touch-pan-y sm:h-28"
          >
            {/* Recessive grid */}
            <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
              <span className="border-t border-dashed border-white/10" />
              <span className="border-t border-dashed border-white/10" />
              <span className="border-t border-white/15" />
            </div>

            {/* Area + line (re-drawn left→right when the range changes) */}
            <svg
              key={range}
              role="img"
              aria-label={`Applications sent per day, last ${range === "7D" ? "7" : "30"} days, ${total} total`}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="chart-draw absolute inset-0 size-full overflow-visible"
            >
              <defs>
                <linearGradient id="activity-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7c6bff" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#7c6bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${line} L100,100 L0,100 Z`} fill="url(#activity-fill)" />
              <path
                d={line}
                fill="none"
                stroke="#7c6bff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Crosshair, point and tooltip (HTML, so they never stretch) */}
            {active && hover !== null && (
              <>
                <span
                  aria-hidden
                  style={{ left: `${x(hover)}%` }}
                  className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white/20"
                />
                <span
                  aria-hidden
                  style={{ left: `${x(hover)}%`, top: `${y(active.value)}%` }}
                  className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c6bff] ring-2 ring-ink-900"
                />
                <span
                  style={{ left: `clamp(3rem, ${x(hover)}%, calc(100% - 3rem))` }}
                  className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-white/10 bg-ink-800 px-2.5 py-1.5 text-center text-xs whitespace-nowrap shadow-lg"
                >
                  <span className="block text-slate-400">{active.label}</span>
                  <span className="font-bold text-white">{active.value} applications</span>
                </span>
              </>
            )}
          </div>

          {/* X axis */}
          <div aria-hidden className="relative mt-2 h-3 text-[10px] text-slate-500">
            {data.map((d, i) =>
              i % tickEvery === 0 ? (
                <span
                  key={d.label}
                  style={{ left: `${x(i)}%` }}
                  className={`absolute top-0 -translate-x-1/2 ${i === 0 ? "translate-x-0" : ""} ${i === n - 1 ? "-translate-x-full" : ""}`}
                >
                  {d.label}
                </span>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Funnel with hover conversion rates ---------- */
function Pipeline() {
  const top = PIPELINE[0].count;
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <p className="mb-2 text-sm font-semibold text-white">Application pipeline</p>
      <div className="space-y-1">
        {PIPELINE.map((p, i) => (
          <div key={p.stage} className="group/row -mx-2 rounded-lg px-2 py-1 transition-colors hover:bg-white/5">
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-slate-400">{p.stage}</span>
              <span className="flex items-center gap-2">
                {i > 0 && (
                  <span className="text-[10px] text-slate-500 opacity-0 transition-opacity group-hover/row:opacity-100">
                    {Math.round((p.count / top) * 100)}% of applied
                  </span>
                )}
                <span className="font-semibold text-white">{p.count}</span>
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
              <div
                style={{ width: `${Math.max(6, (p.count / top) * 100)}%`, transitionDelay: `${700 + i * 150}ms` }}
                className="bg-brand h-full origin-left scale-x-0 rounded-full transition-transform duration-1000 group-data-visible:scale-x-100"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Ranked matches with work-mode filter ---------- */
function TopMatches() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const rows = (filter === "All" ? MATCHES : MATCHES.filter((m) => m.mode === filter)).slice(0, 3);

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-white">Top matches for you</p>
        <div role="group" aria-label="Filter by work mode" className="flex gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                filter === f
                  ? "border-indigo-400/50 bg-indigo-500/15 text-indigo-200"
                  : "border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-white/5">
        {rows.map((m, i) => (
          <li
            key={`${filter}-${m.company}`}
            style={{ transitionDelay: `${600 + i * 150}ms` }}
            className="group/match -mx-2 flex translate-x-4 items-center gap-3 rounded-lg px-2 py-2 opacity-0 transition duration-700 group-data-visible:translate-x-0 group-data-visible:opacity-100 hover:bg-white/[0.04]"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink-800 text-sm font-bold text-indigo-200 transition-transform group-hover/match:scale-105">
              {m.company[0]}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">{m.role}</p>
              <p className="truncate text-xs text-slate-400">
                {m.company} · {m.city} · {m.mode}
              </p>
            </div>
            <span className="hidden rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-400 sm:inline">{m.source}</span>
            <span className={`rounded-md px-2 py-1 text-xs font-bold ${scoreColor(m.score)}`}>{m.score}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DashboardPreview() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div className="dash-tilt relative mx-auto mt-16 max-w-6xl sm:mt-20">
      {/* Brand glow behind the window */}
      <div className="animate-glow absolute -inset-x-10 -top-10 -bottom-20 -z-10 bg-[radial-gradient(closest-side,rgb(79_70_229/0.35),transparent)]" />

      <Reveal from="scale">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 text-left shadow-2xl shadow-indigo-950/60">
          {/* ---------- Window chrome ---------- */}
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-3 rounded-full bg-rose-400/70" />
            <span className="size-3 rounded-full bg-amber-400/70" />
            <span className="size-3 rounded-full bg-emerald-400/70" />
            <span className="mx-auto hidden rounded-md bg-white/5 px-4 py-1 text-xs text-slate-500 sm:block">
              app.jobpilot.in/dashboard
            </span>
          </div>

          <div className="flex">
            {/* ---------- Sidebar (md+) ---------- */}
            <aside className="hidden w-56 shrink-0 flex-col border-r border-white/10 p-4 md:flex">
              <div className="mb-5 flex items-center gap-2">
                <Image src="/logo-mark.png" alt="" width={24} height={23} />
                <span className="font-bold text-white">
                  Job<span className="text-gradient">Pilot</span>
                </span>
              </div>
              <ul className="space-y-1 text-sm">
                {NAV.map(({ icon: Icon, label }) => {
                  const active = activeNav === label;
                  return (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => setActiveNav(label)}
                        className={`relative flex w-full items-center gap-3 rounded-lg px-3 py-1.5 text-left transition-colors ${
                          active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {active && <span className="bg-brand absolute top-2 bottom-2 left-0 w-0.5 rounded-full" />}
                        <Icon size={16} /> {label}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Profile strength ring */}
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
                <div
                  style={{ "--target": 82 } as React.CSSProperties}
                  className="score-ring grid size-11 shrink-0 place-items-center rounded-full"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-ink-900 text-[11px] font-bold text-white">82</span>
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-white">Profile strength</p>
                  <p className="text-slate-500">Add 2 skills to reach 90</p>
                </div>
              </div>

              {/* AI credit meter */}
              <div className="mt-auto rounded-xl bg-white/5 p-3 text-xs">
                <div className="mb-2 flex justify-between text-slate-400">
                  <span>AI credits</span>
                  <span className="text-white">342 / 500</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="bg-brand h-full w-[68%] origin-left scale-x-0 rounded-full transition-transform delay-500 duration-1000 group-data-visible:scale-x-100" />
                </div>
                <p className="mt-2 text-slate-500">Pro plan · resets in 12 days</p>
              </div>
            </aside>

            {/* ---------- Main area ---------- */}
            <div className="min-w-0 flex-1 p-4 sm:p-5">
              {/* Top bar */}
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-white sm:text-lg">Good morning, Priya</p>
                  <p className="truncate text-xs text-slate-400">24 new jobs match your profile today</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-500 lg:flex">
                    <Search size={14} /> Search jobs, companies, skills
                  </span>
                  <span className="relative grid size-8 place-items-center rounded-lg bg-white/5 text-slate-300">
                    <Bell size={16} />
                    <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose-400" />
                  </span>
                  <span className="bg-brand grid size-8 place-items-center rounded-full text-xs font-bold">PS</span>
                </div>
              </div>

              {/* Stat tiles with sparklines */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {STATS.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-400/30"
                  >
                    <p className="truncate text-xs text-slate-400">{s.label}</p>
                    <div className="mt-1 flex items-end justify-between gap-2">
                      <CountUp to={s.value} className="block text-xl font-extrabold text-white sm:text-2xl" />
                      <Sparkline data={s.trend} />
                    </div>
                    <p className="text-[11px] text-emerald-400">{s.delta}</p>
                  </div>
                ))}
              </div>

              {/* Left: chart + matches · Right: pipeline + upcoming (fits one screen on desktop) */}
              <div className="mt-3 grid gap-3 lg:grid-cols-3">
                <div className="grid gap-3 lg:col-span-2">
                  <ActivityChart />
                  <TopMatches />
                </div>
                <div className="grid content-start gap-3">
                  <Pipeline />

                  {/* Upcoming reminders (sm+) */}
                  <div className="hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:block">
                    <p className="mb-1 text-sm font-semibold text-white">Upcoming</p>
                    <div className="text-xs">
                      {[
                        { icon: CalendarClock, tone: "text-violet-300", title: "Interview · CRED", when: "Tomorrow, 11:00 AM" },
                        { icon: Mail, tone: "text-sky-300", title: "Follow up · Razorpay", when: "Draft ready for your review" },
                        { icon: Target, tone: "text-emerald-300", title: "Assessment · Zoho", when: "Fri, due 6:00 PM" },
                      ].map(({ icon: Icon, tone, title, when }) => (
                        <p key={title} className="-mx-2 flex gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/5">
                          <Icon size={16} className={`shrink-0 ${tone}`} />
                          <span>
                            <span className="block text-white">{title}</span>
                            <span className="text-slate-400">{when}</span>
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
