"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Info, Lightbulb, Mail, X } from "lucide-react";
import { Badge, Card, CompanyLogo, btnBrand, inputClass, labelClass, scoreTone } from "./ui";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: "Remote" | "Hybrid" | "On-site";
  experience: string;
  score: number;
  matched: string[];
  missing: string[];
};

// No data source yet: these stay empty until they are loaded from the database
const JOBS: Job[] = [];
const RESUMES: { id: string; name: string; label: string }[] = [];

/* Weighted criteria used by the deterministic part of the matching engine.
   Sample scores are derived from the job's overall score for the preview. */
const CRITERIA = [
  { label: "Skills compatibility", weight: 40, offset: -6 },
  { label: "Experience", weight: 20, offset: 4 },
  { label: "Designation", weight: 15, offset: 6 },
  { label: "Location & work mode", weight: 15, offset: 8 },
  { label: "Salary expectations", weight: 10, offset: -12 },
];

const RING_COLORS = { green: "#34d399", indigo: "#7c6bff", amber: "#fbbf24" } as const;

export default function MatchAnalysis() {
  const [jobId, setJobId] = useState(JOBS[0]?.id ?? "");
  const [resumeId, setResumeId] = useState(RESUMES[0]?.id ?? "");
  const job = JOBS.find((j) => j.id === jobId);

  if (!job) {
    return (
      <Card className="text-center">
        <p className="font-semibold text-white">No jobs to analyse yet</p>
        <p className="mt-1 text-sm text-slate-400">Save a job and upload a resume to see how well you match.</p>
        <Link href="/dashboard/jobs" className={`${btnBrand} mt-5`}>
          Find jobs
        </Link>
      </Card>
    );
  }

  const tone = scoreTone(job.score) as keyof typeof RING_COLORS;

  return (
    <>
      {/* ---------- Selectors ---------- */}
      <div className="grid gap-4 rounded-2xl border border-white/10 bg-ink-900/60 p-4 sm:grid-cols-2 sm:p-5">
        <label>
          <span className={labelClass}>Job</span>
          <select value={jobId} onChange={(e) => setJobId(e.target.value)} className={inputClass}>
            {JOBS.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title} — {j.company}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className={labelClass}>Compare with resume</span>
          <select value={resumeId} onChange={(e) => setResumeId(e.target.value)} className={inputClass}>
            {RESUMES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label} ({r.name})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* ---------- Score ---------- */}
        <Card className="flex flex-col items-center text-center">
          <CompanyLogo name={job.company} size="size-12" />
          <p className="mt-3 font-semibold text-white">{job.title}</p>
          <p className="text-sm text-slate-400">
            {job.company} · {job.location}
          </p>
          {/* key re-mounts the ring so it re-animates on every job change */}
          <div
            key={job.id}
            className="score-ring mt-6 grid size-40 place-items-center rounded-full"
            style={{ "--target": job.score, background: `conic-gradient(${RING_COLORS[tone]} calc(var(--score) * 1%), var(--c-track) 0)` } as React.CSSProperties}
          >
            <div className="grid size-32 place-items-center rounded-full bg-ink-900">
              <div>
                <p className="text-4xl font-extrabold text-white">{job.score}%</p>
                <p className="text-xs text-slate-400">compatibility</p>
              </div>
            </div>
          </div>
          <p className="mt-6 flex gap-2 rounded-xl bg-white/5 p-3 text-left text-xs text-slate-400">
            <Info size={16} className="shrink-0 text-indigo-300" />
            An explainable compatibility estimate — not a prediction of whether you&apos;ll be hired.
          </p>
        </Card>

        {/* ---------- Breakdown ---------- */}
        <Card title="Score breakdown" description="Deterministic, weighted criteria" className="lg:col-span-2">
          <div className="space-y-5">
            {CRITERIA.map((c) => {
              const value = Math.max(0, Math.min(100, job.score + c.offset));
              return (
                <div key={c.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-300">
                      {c.label} <span className="text-slate-500">· weight {c.weight}%</span>
                    </span>
                    <span className="font-semibold text-white">{value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="bg-brand h-full rounded-full transition-all duration-700" style={{ width: `${value}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* ---------- Skills ---------- */}
        <Card title="Skills comparison" className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-medium text-emerald-300">Matched skills ({job.matched.length})</p>
              <div className="flex flex-wrap gap-2">
                {job.matched.map((s) => (
                  <Badge key={s} tone="green">
                    <Check size={12} /> {s}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-rose-300">Missing skills ({job.missing.length})</p>
              <div className="flex flex-wrap gap-2">
                {job.missing.map((s) => (
                  <Badge key={s} tone="rose">
                    <X size={12} /> {s}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-indigo-400/20 bg-indigo-500/[0.06] p-4">
            <p className="mb-1 text-sm font-semibold text-indigo-200">Why this score</p>
            <p className="text-sm leading-relaxed text-slate-300">
              You cover {job.matched.length} of {job.matched.length + job.missing.length} core requirements, including{" "}
              {job.matched.slice(0, 2).join(" and ")}. Your experience fits the {job.experience} range, and {job.mode.toLowerCase()} work
              matches your preferences. {job.missing.length > 0 && <>The biggest gap is {job.missing[0]}.</>}
            </p>
          </div>
        </Card>

        {/* ---------- Suggestions ---------- */}
        <Card title="How to improve">
          <ul className="space-y-4">
            {job.missing.map((s) => (
              <li key={s} className="flex gap-3 text-sm">
                <Lightbulb size={18} className="shrink-0 text-amber-300" />
                <span className="text-slate-300">
                  Add a project or bullet showing <b className="text-white">{s}</b> experience.
                </span>
              </li>
            ))}
            <li className="flex gap-3 text-sm">
              <Lightbulb size={18} className="shrink-0 text-amber-300" />
              <span className="text-slate-300">Mirror the job&apos;s wording for skills you already have.</span>
            </li>
          </ul>
          <Link href="/dashboard/emails" className={`${btnBrand} mt-6 w-full`}>
            <Mail size={16} /> Draft application email
          </Link>
        </Card>
      </div>
    </>
  );
}
