import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, CalendarClock, CircleCheck, Circle, Mail, Radar, Send, Sparkles, Trophy, Upload } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import { Badge, Card, CompanyLogo, PageHeader, Progress, ScoreBadge, StatCard, btnBrand, btnSecondary } from "@/components/dashboard/ui";

type ApplicationStatus =
  | "Saved"
  | "Interested"
  | "Preparing"
  | "Applied"
  | "Assessment"
  | "Interview Scheduled"
  | "Interview Completed"
  | "Rejected"
  | "Offer Received"
  | "Accepted"
  | "Withdrawn";

// Board columns group the detailed statuses into stages
const PIPELINE_STAGES: { stage: string; statuses: ApplicationStatus[] }[] = [
  { stage: "Saved", statuses: ["Saved", "Interested", "Preparing"] },
  { stage: "Applied", statuses: ["Applied"] },
  { stage: "Assessment", statuses: ["Assessment"] },
  { stage: "Interviewing", statuses: ["Interview Scheduled", "Interview Completed"] },
  { stage: "Offer", statuses: ["Offer Received", "Accepted"] },
  { stage: "Closed", statuses: ["Rejected", "Withdrawn"] },
];

// No data source yet: these stay empty until they are loaded from the database
const USER = { firstName: "", profileCompletion: 0 };
const JOBS: { id: string; title: string; company: string; location: string; salary: string; source: string; score: number }[] = [];
const APPLICATIONS: { status: ApplicationStatus }[] = [];
const REMINDERS: { id: string; type: string; title: string; when: string }[] = [];
const ACTIVITY: { text: string; time: string }[] = [];

export const metadata: Metadata = { title: "Overview" };

const QUICK_ACTIONS = [
  { label: "Find jobs", href: "/dashboard/jobs", icon: Radar },
  { label: "Upload resume", href: "/dashboard/resumes", icon: Upload },
  { label: "Draft an email", href: "/dashboard/emails", icon: Mail },
  { label: "Ask assistant", href: "/dashboard/assistant", icon: Bot },
];

const PROFILE_STEPS = [
  { label: "Upload a resume", done: false },
  { label: "Add skills & experience", done: false },
  { label: "Set job preferences", done: false },
  { label: "Connect Gmail", done: false },
  { label: "Add portfolio link", done: false },
];

export default function OverviewPage() {
  const topMatches = [...JOBS].sort((a, b) => b.score - a.score).slice(0, 4);
  const interviews = APPLICATIONS.filter((a) => a.status.startsWith("Interview")).length;
  const offers = APPLICATIONS.filter((a) => a.status === "Offer Received" || a.status === "Accepted").length;

  return (
    <>
      <PageHeader
        title={USER.firstName ? `Good morning, ${USER.firstName}` : "Good morning"}
        description="Here's what's happening with your job search today."
        actions={
          <Link href="/dashboard/jobs" className={btnBrand}>
            <Sparkles size={16} /> View new matches
          </Link>
        }
      />

      {/* ---------- KPIs ---------- */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Jobs discovered" value={<CountUp to={JOBS.length} />} icon={Radar} />
        <StatCard label="Applications" value={<CountUp to={APPLICATIONS.length} />} icon={Send} />
        <StatCard label="Interviews" value={<CountUp to={interviews} />} icon={CalendarClock} />
        <StatCard label="Offers" value={<CountUp to={offers} />} icon={Trophy} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* ---------- Top matches ---------- */}
        <Card
          title="Top matches for you"
          description="Ranked by compatibility with your profile"
          className="xl:col-span-2"
          action={
            <Link href="/dashboard/jobs" className="flex items-center gap-1 text-sm font-medium whitespace-nowrap text-indigo-300 hover:text-white">
              View all <ArrowRight size={14} />
            </Link>
          }
        >
          {topMatches.length === 0 && <p className="text-sm text-slate-400">No matches yet.</p>}
          <ul className="-my-3 divide-y divide-white/5">
            {topMatches.map((job) => (
              <li key={job.id} className="flex items-center gap-4 py-3">
                <CompanyLogo name={job.company} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{job.title}</p>
                  <p className="truncate text-sm text-slate-400">
                    {job.company} · {job.location} · {job.salary}
                  </p>
                </div>
                <span className="hidden sm:inline">
                  <Badge>{job.source}</Badge>
                </span>
                <ScoreBadge score={job.score} />
              </li>
            ))}
          </ul>
        </Card>

        {/* ---------- Upcoming ---------- */}
        <Card title="Upcoming" description="Interviews, follow-ups & deadlines">
          {REMINDERS.length === 0 && <p className="text-sm text-slate-400">Nothing coming up.</p>}
          <ul className="space-y-4">
            {REMINDERS.map((r) => (
              <li key={r.id} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-300">
                  <CalendarClock size={16} />
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{r.title}</p>
                  <p className="text-xs text-slate-400">
                    {r.type} · {r.when}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* ---------- Pipeline ---------- */}
        <Card
          title="Application pipeline"
          action={
            <Link href="/dashboard/applications" className="text-sm font-medium text-indigo-300 hover:text-white">
              Open tracker
            </Link>
          }
        >
          <div className="space-y-3">
            {PIPELINE_STAGES.map(({ stage, statuses }) => {
              const count = APPLICATIONS.filter((a) => statuses.includes(a.status)).length;
              return (
                <div key={stage}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-400">{stage}</span>
                    <span className="font-semibold text-white">{count}</span>
                  </div>
                  <Progress value={(count / APPLICATIONS.length) * 100} />
                </div>
              );
            })}
          </div>
        </Card>

        {/* ---------- Profile completion ---------- */}
        <Card title="Complete your profile" description="Better profiles get better matches">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">Profile strength</span>
            <span className="font-semibold text-white">{USER.profileCompletion}%</span>
          </div>
          <Progress value={USER.profileCompletion} />
          <ul className="mt-5 space-y-3 text-sm">
            {PROFILE_STEPS.map((s) => (
              <li key={s.label} className={`flex items-center gap-3 ${s.done ? "text-slate-500 line-through" : "text-slate-200"}`}>
                {s.done ? <CircleCheck size={18} className="text-emerald-400" /> : <Circle size={18} className="text-slate-600" />}
                {s.label}
              </li>
            ))}
          </ul>
          <Link href="/dashboard/profile" className={`${btnSecondary} mt-5 w-full`}>
            Finish profile
          </Link>
        </Card>

        {/* ---------- Quick actions + activity ---------- */}
        <div className="space-y-6">
          <Card title="Quick actions">
            <div className="grid grid-cols-2 gap-3">
              {QUICK_ACTIONS.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:text-white"
                >
                  <Icon size={20} className="text-indigo-300" /> {label}
                </Link>
              ))}
            </div>
          </Card>

          <Card title="Recent activity">
            {ACTIVITY.length === 0 && <p className="text-sm text-slate-400">No activity yet.</p>}
            <ol className="relative space-y-4 border-l border-white/10 pl-5">
              {ACTIVITY.map((a) => (
                <li key={a.text} className="relative">
                  <span className="bg-brand absolute top-1.5 -left-[25px] size-2.5 rounded-full ring-4 ring-ink-900" />
                  <p className="text-sm text-slate-200">{a.text}</p>
                  <p className="text-xs text-slate-500">{a.time}</p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
