import Image from "next/image";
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
} from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

/* ==========================================================================
   Hero product preview — a static mock of the JobPilot dashboard.
   All data below is sample content for illustration only.
   ========================================================================== */

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Radar, label: "Job feed" },
  { icon: Target, label: "Matches" },
  { icon: FileText, label: "Resumes" },
  { icon: SquareKanban, label: "Applications" },
  { icon: Bot, label: "AI assistant" },
  { icon: BellRing, label: "Alerts" },
  { icon: ChartColumn, label: "Analytics" },
];

const STATS = [
  { label: "Jobs discovered", value: 248, delta: "+32 this week" },
  { label: "Saved jobs", value: 36, delta: "+5 this week" },
  { label: "Applications", value: 18, delta: "+4 this week" },
  { label: "Interviews", value: 4, delta: "2 upcoming" },
];

const MATCHES = [
  { role: "Frontend Engineer", company: "Postman", meta: "Remote · ₹18–24 LPA", source: "LinkedIn", score: 92 },
  { role: "Full Stack Developer", company: "CRED", meta: "Bengaluru · Hybrid", source: "Wellfound", score: 86 },
  { role: "React Developer", company: "Zoho", meta: "Chennai · On-site", source: "Naukri", score: 78 },
  { role: "SDE I — Web", company: "Razorpay", meta: "Bengaluru · Hybrid", source: "Indeed", score: 71 },
];

const PIPELINE = [
  { stage: "Applied", count: 18, width: "100%" },
  { stage: "Assessment", count: 6, width: "34%" },
  { stage: "Interview", count: 4, width: "22%" },
  { stage: "Offer", count: 1, width: "8%" },
];

// Score colour bands: strong / good / fair
const scoreColor = (s: number) =>
  s >= 85 ? "bg-emerald-500/15 text-emerald-300" : s >= 75 ? "bg-indigo-500/20 text-indigo-200" : "bg-amber-500/15 text-amber-300";

export default function DashboardPreview() {
  return (
    <div className="dash-tilt relative mx-auto mt-16 max-w-6xl sm:mt-20">
      {/* Brand glow behind the window */}
      <div className="bg-brand animate-glow absolute inset-x-10 top-10 bottom-0 -z-10 opacity-30 blur-3xl" />

      <Reveal from="scale">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 text-left shadow-2xl shadow-indigo-950/60 backdrop-blur-xl">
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
              <div className="mb-6 flex items-center gap-2">
                <Image src="/logo-mark.png" alt="" width={24} height={23} />
                <span className="font-bold text-white">
                  Job<span className="text-gradient">Pilot</span>
                </span>
              </div>
              <ul className="space-y-1 text-sm">
                {NAV.map(({ icon: Icon, label, active }) => (
                  <li
                    key={label}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 ${active ? "bg-white/10 text-white" : "text-slate-400"}`}
                  >
                    <Icon size={16} /> {label}
                  </li>
                ))}
              </ul>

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
            <div className="min-w-0 flex-1 p-4 sm:p-6">
              {/* Top bar */}
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-bold text-white sm:text-lg">Good morning, Priya</p>
                  <p className="text-xs text-slate-400">24 new jobs match your profile today</p>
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

              {/* Stat tiles */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                    <p className="text-xs text-slate-400">{s.label}</p>
                    <CountUp to={s.value} className="mt-1 block text-xl font-extrabold text-white sm:text-2xl" />
                    <p className="mt-1 text-[11px] text-emerald-400">{s.delta}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-3">
                {/* Top matches */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-2">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">Top matches for you</p>
                    <span className="text-xs text-indigo-300">View all</span>
                  </div>
                  <ul className="divide-y divide-white/5">
                    {MATCHES.map((m, i) => (
                      <li
                        key={m.company}
                        style={{ transitionDelay: `${600 + i * 150}ms` }}
                        className="flex translate-x-4 items-center gap-3 py-3 opacity-0 transition duration-700 group-data-visible:translate-x-0 group-data-visible:opacity-100"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ink-800 text-sm font-bold text-indigo-200">
                          {m.company[0]}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">{m.role}</p>
                          <p className="truncate text-xs text-slate-400">
                            {m.company} · {m.meta}
                          </p>
                        </div>
                        <span className="hidden rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-400 sm:inline">{m.source}</span>
                        <span className={`rounded-md px-2 py-1 text-xs font-bold ${scoreColor(m.score)}`}>{m.score}%</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  {/* Application pipeline */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="mb-4 text-sm font-semibold text-white">Application pipeline</p>
                    <div className="space-y-3">
                      {PIPELINE.map((p, i) => (
                        <div key={p.stage}>
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="text-slate-400">{p.stage}</span>
                            <span className="font-semibold text-white">{p.count}</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                            <div
                              style={{ width: p.width, transitionDelay: `${700 + i * 150}ms` }}
                              className="bg-brand h-full origin-left scale-x-0 rounded-full transition-transform duration-1000 group-data-visible:scale-x-100"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upcoming reminders (sm+) */}
                  <div className="hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:block">
                    <p className="mb-3 text-sm font-semibold text-white">Upcoming</p>
                    <div className="space-y-3 text-xs">
                      <p className="flex gap-3">
                        <CalendarClock size={16} className="shrink-0 text-violet-300" />
                        <span>
                          <span className="block text-white">Interview · CRED</span>
                          <span className="text-slate-400">Tomorrow, 11:00 AM</span>
                        </span>
                      </p>
                      <p className="flex gap-3">
                        <Mail size={16} className="shrink-0 text-sky-300" />
                        <span>
                          <span className="block text-white">Follow up · Razorpay</span>
                          <span className="text-slate-400">Draft ready for your review</span>
                        </span>
                      </p>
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
