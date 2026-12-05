"use client";

import { useCallback, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Check,
  CircleCheck,
  ExternalLink,
  Flag,
  LoaderCircle,
  Mail,
  MapPin,
  Search,
  Send,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Toast from "./Toast";
import { Badge, CompanyLogo, ScoreBadge, btnBrand, btnSecondary, inputClass } from "./ui";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: "Remote" | "Hybrid" | "On-site";
  type: "Full-time" | "Internship" | "Part-time" | "Contract";
  experience: string;
  salary: string;
  source: string;
  posted: string;
  postedDays: number;
  score: number;
  matched: string[];
  missing: string[];
  summary: string;
};

const JOB_SOURCES = ["LinkedIn", "Indeed", "Naukri", "Glassdoor", "Wellfound", "Internshala", "Remote OK", "Company site"];

// No data source yet: these stay empty until they are loaded from the database
const JOBS: Job[] = [];
const USER = { name: "" };

// Application email flow per job: generate → review → send
type EmailStatus = "idle" | "generating" | "ready" | "sending" | "sent";

const MODES = ["Remote", "Hybrid", "On-site"] as const;
const TYPES = ["Full-time", "Internship", "Part-time", "Contract"];
const POSTED = [
  { label: "Any time", days: 99 },
  { label: "Last 24 hours", days: 1 },
  { label: "Last 3 days", days: 3 },
  { label: "Last week", days: 7 },
];

/* ==========================================================================
   Job discovery: filters run client-side over sample data for now.
   ========================================================================== */
export default function JobSearch() {
  const [draft, setDraft] = useState(""); // what's typed in the search box
  const [query, setQuery] = useState(""); // applied only when Search is pressed
  const [modes, setModes] = useState<string[]>([]);
  const [type, setType] = useState("");
  const [source, setSource] = useState("");
  const [posted, setPosted] = useState(99);
  const [sort, setSort] = useState<"match" | "recent">("match");
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState(JOBS[0]?.id ?? "");
  const [detailOpen, setDetailOpen] = useState(false); // mobile slide-over
  const [filtersOpen, setFiltersOpen] = useState(false); // mobile filter panel
  const [emails, setEmails] = useState<Record<string, EmailStatus>>({});
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const runSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(draft.trim());
  };

  const clearSearch = () => {
    setDraft("");
    setQuery("");
  };

  // TODO: call the AI email + send endpoints once the backend exists (simulated for now)
  const handleEmail = (job: Job) => {
    const status = emails[job.id] ?? "idle";
    const set = (next: EmailStatus) => setEmails((prev) => ({ ...prev, [job.id]: next }));

    if (status === "idle") {
      set("generating");
      setTimeout(() => set("ready"), 1200);
    } else if (status === "ready") {
      set("sending");
      setTimeout(() => {
        set("sent");
        setToast({ title: "Email sent successfully", message: `Your application for ${job.title} at ${job.company} is on its way.` });
      }, 1200);
    }
  };

  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  // Apply filters + sort
  const q = query.toLowerCase();
  const results = JOBS.filter(
    (j) =>
      (!q || [j.title, j.company, ...j.matched, ...j.missing].some((t) => t.toLowerCase().includes(q))) &&
      (modes.length === 0 || modes.includes(j.mode)) &&
      (!type || j.type === type) &&
      (!source || j.source === source) &&
      j.postedDays <= posted,
  ).sort((a, b) => (sort === "match" ? b.score - a.score : a.postedDays - b.postedDays));

  const selected = results.find((j) => j.id === selectedId) ?? results[0];
  const activeFilters = modes.length + (type ? 1 : 0) + (source ? 1 : 0) + (posted < 99 ? 1 : 0);

  const clearFilters = () => {
    setModes([]);
    setType("");
    setSource("");
    setPosted(99);
  };

  return (
    <>
      {/* ---------- Search + sort row ---------- */}
      <div className="flex flex-col gap-3 sm:flex-row">
        {/* Search runs only on submit (button or Enter) */}
        <form onSubmit={runSearch} role="search" className="flex flex-1 gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search jobs</span>
            <Search size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Job title, company or skill"
              className={`${inputClass} py-3 pr-10 pl-11 [&::-webkit-search-cancel-button]:hidden`}
            />
            {draft && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-white/5 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </label>
          <button type="submit" aria-label="Search" className={`${btnBrand} shrink-0 px-4 sm:px-5`}>
            <Search size={16} /> <span className="hidden sm:inline">Search</span>
          </button>
        </form>
        <div className="flex gap-3">
          <button onClick={() => setFiltersOpen(!filtersOpen)} className={`${btnSecondary} flex-1 lg:hidden`}>
            <SlidersHorizontal size={16} /> Filters {activeFilters > 0 && <Badge tone="indigo">{activeFilters}</Badge>}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as "match" | "recent")} className={`${inputClass} flex-1 sm:w-44`}>
            <option value="match">Best match</option>
            <option value="recent">Most recent</option>
          </select>
        </div>
      </div>

      {/* ---------- Filters ---------- */}
      <div className={`mt-4 flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/60 p-4 lg:flex ${filtersOpen ? "flex" : "hidden"}`}>
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              onClick={() => setModes(toggle(modes, m))}
              aria-pressed={modes.includes(m)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                modes.includes(m) ? "border-indigo-400 bg-indigo-500/15 text-white" : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Employment type" className={`${inputClass} w-full sm:w-auto`}>
          <option value="">All job types</option>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select value={source} onChange={(e) => setSource(e.target.value)} aria-label="Job source" className={`${inputClass} w-full sm:w-auto`}>
          <option value="">All sources</option>
          {JOB_SOURCES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select value={posted} onChange={(e) => setPosted(Number(e.target.value))} aria-label="Date posted" className={`${inputClass} w-full sm:w-auto`}>
          {POSTED.map((p) => (
            <option key={p.days} value={p.days}>
              {p.label}
            </option>
          ))}
        </select>
        {activeFilters > 0 && (
          <button onClick={clearFilters} className="text-sm font-medium text-indigo-300 hover:text-white">
            Clear filters
          </button>
        )}
      </div>

      <p className="mt-6 mb-3 flex flex-wrap items-center gap-x-2 text-sm text-slate-400">
        <span>
          <span className="font-semibold text-white">{results.length}</span> jobs found
          {query && (
            <>
              {" "}
              for <span className="font-semibold text-white">&ldquo;{query}&rdquo;</span>
            </>
          )}
        </span>
        {query && (
          <button onClick={clearSearch} className="font-medium text-indigo-300 hover:text-white">
            Clear search
          </button>
        )}
      </p>

      {/* ---------- Results + detail ---------- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <ul className="space-y-3">
          {results.map((job) => (
            <li key={job.id}>
              <button
                onClick={() => {
                  setSelectedId(job.id);
                  setDetailOpen(true);
                }}
                className={`w-full rounded-2xl border p-4 text-left transition hover:border-indigo-400/40 ${
                  selected?.id === job.id ? "border-indigo-400/60 bg-indigo-500/[0.06]" : "border-white/10 bg-ink-900/60"
                }`}
              >
                <div className="flex gap-3">
                  <CompanyLogo name={job.company} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate font-semibold text-white">{job.title}</p>
                      <ScoreBadge score={job.score} />
                    </div>
                    <p className="truncate text-sm text-slate-400">
                      {job.company} · {job.location}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge>{job.mode}</Badge>
                      <Badge>{job.type}</Badge>
                      <Badge>{job.salary}</Badge>
                      <Badge tone="sky">{job.source}</Badge>
                    </div>
                    <p className="mt-3 text-xs text-slate-500">
                      Posted {job.posted} {saved.includes(job.id) && "· Saved"}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-400">
              No jobs match these filters.{" "}
              <button onClick={clearFilters} className="font-medium text-indigo-300">
                Clear filters
              </button>
            </li>
          )}
        </ul>

        {/* Detail: sticky panel on desktop, full-screen slide-over on mobile */}
        {selected && (
          <div
            className={`fixed inset-0 z-50 overflow-y-auto bg-ink-950 p-4 lg:static lg:z-auto lg:block lg:overflow-visible lg:bg-transparent lg:p-0 ${
              detailOpen ? "block" : "hidden"
            }`}
          >
            <JobDetail
              job={selected}
              saved={saved.includes(selected.id)}
              onSave={() => setSaved(toggle(saved, selected.id))}
              onClose={() => setDetailOpen(false)}
              emailStatus={emails[selected.id] ?? "idle"}
              onEmail={() => handleEmail(selected)}
            />
          </div>
        )}
      </div>

      {toast && <Toast title={toast.title} message={toast.message} onClose={closeToast} />}
    </>
  );
}

/* ---------- Selected job detail ---------- */
function JobDetail({
  job,
  saved,
  onSave,
  onClose,
  emailStatus,
  onEmail,
}: {
  job: Job;
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
  emailStatus: EmailStatus;
  onEmail: () => void;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 sm:p-6 lg:sticky lg:top-24">
      <button onClick={onClose} className="mb-4 flex items-center gap-1 text-sm text-slate-400 lg:hidden">
        <X size={16} /> Close
      </button>

      <div className="flex items-start gap-4">
        <CompanyLogo name={job.company} size="size-14" />
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-white">{job.title}</h2>
          <p className="flex items-center gap-1 text-sm text-slate-400">
            {job.company} · <MapPin size={14} /> {job.location}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Salary", job.salary],
          ["Experience", job.experience],
          ["Work mode", job.mode],
          ["Type", job.type],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/[0.03] p-3">
            <dt className="text-xs text-slate-500">{k}</dt>
            <dd className="mt-0.5 text-sm font-semibold text-white">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Match summary */}
      <div className="mt-6 rounded-xl border border-white/10 p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Your compatibility</p>
          <ScoreBadge score={job.score} />
        </div>
        <div className="flex flex-wrap gap-2">
          {job.matched.map((s) => (
            <Badge key={s} tone="green">
              <Check size={12} /> {s}
            </Badge>
          ))}
          {job.missing.map((s) => (
            <Badge key={s} tone="rose">
              <X size={12} /> {s}
            </Badge>
          ))}
        </div>
      </div>

      <h3 className="mt-6 mb-2 text-sm font-semibold text-white">About the role</h3>
      <p className="text-sm leading-relaxed text-slate-400">{job.summary}</p>
      <p className="mt-4 text-xs text-slate-500">
        Source: {job.source} · Posted {job.posted} · Last verified today
      </p>

      {/* AI draft preview — appears once the email is generated */}
      {(emailStatus === "ready" || emailStatus === "sending" || emailStatus === "sent") && (
        <div className="animate-fade-up mt-6 rounded-xl border border-indigo-400/30 bg-indigo-500/[0.06] p-4 text-sm">
          <p className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
            AI draft {emailStatus === "ready" && <span className="font-normal tracking-normal text-slate-400 normal-case">Review before sending</span>}
          </p>
          <p className="truncate text-slate-400">
            <span className="text-slate-500">To:</span> Hiring team · {job.company}
          </p>
          <p className="truncate text-slate-400">
            <span className="text-slate-500">Subject:</span>{" "}
            <span className="text-white">
              Application for {job.title}{USER.name && ` — ${USER.name}`}
            </span>
          </p>
          <p className="mt-2 line-clamp-2 text-slate-400">
            Hi {job.company} team, I&apos;m excited to apply for the {job.title} role. My experience with {job.matched.slice(0, 2).join(" and ")} aligns
            closely with what you&apos;re looking for…
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="grid sm:col-span-2">
          <EmailButton status={emailStatus} onClick={onEmail} />
        </div>
        <button onClick={onSave} className={btnSecondary}>
          {saved ? <BookmarkCheck size={16} className="text-indigo-300" /> : <Bookmark size={16} />} {saved ? "Saved" : "Save job"}
        </button>
        {/* Original posting URL comes from the job source once the backend exists */}
        <a href="#" className={btnSecondary}>
          <ExternalLink size={16} /> View on {job.source}
        </a>
      </div>
      <button className="mt-4 flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300">
        <Flag size={12} /> Report this job
      </button>
    </article>
  );
}

/* ---------- Generate → Send email button (label changes with each step) ---------- */
function EmailButton({ status, onClick }: { status: EmailStatus; onClick: () => void }) {
  const busy = status === "generating" || status === "sending";

  if (status === "sent") {
    return (
      <span className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300">
        <CircleCheck size={16} /> Email sent
      </span>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={busy} aria-busy={busy} className={`${btnBrand} disabled:cursor-wait`}>
      {status === "idle" && (
        <>
          <Mail size={16} /> Generate application email
        </>
      )}
      {status === "generating" && (
        <>
          <LoaderCircle size={16} className="animate-spin" /> Generating email…
        </>
      )}
      {status === "ready" && (
        <>
          <Send size={16} /> Send email
        </>
      )}
      {status === "sending" && (
        <>
          <LoaderCircle size={16} className="animate-spin" /> Sending…
        </>
      )}
    </button>
  );
}
