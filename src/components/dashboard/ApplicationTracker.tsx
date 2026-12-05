"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, CalendarClock, Check, Columns3, List, Mail, Plus, Search, StickyNote, User, X } from "lucide-react";
import Toast from "./Toast";
import { Badge, CompanyLogo, PageHeader, btnBrand, btnSecondary, inputClass, labelClass, type Tone } from "./ui";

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

type Application = {
  id: string;
  role: string;
  company: string;
  status: ApplicationStatus;
  source: string;
  date: string;
  nextStep?: string;
  recruiter?: string;
  events: [string, string][]; // [label, date]
};

const JOB_SOURCES = ["LinkedIn", "Indeed", "Naukri", "Glassdoor", "Wellfound", "Internshala", "Remote OK", "Company site"];

// Board columns group the detailed statuses into stages
const PIPELINE_STAGES: { stage: string; statuses: ApplicationStatus[] }[] = [
  { stage: "Saved", statuses: ["Saved", "Interested", "Preparing"] },
  { stage: "Applied", statuses: ["Applied"] },
  { stage: "Assessment", statuses: ["Assessment"] },
  { stage: "Interviewing", statuses: ["Interview Scheduled", "Interview Completed"] },
  { stage: "Offer", statuses: ["Offer Received", "Accepted"] },
  { stage: "Closed", statuses: ["Rejected", "Withdrawn"] },
];

// No data source yet: starts empty until applications are loaded from the database
const APPLICATIONS: Application[] = [];

/* ---------- Status → badge colour ---------- */
const STATUS_TONE: Record<ApplicationStatus, Tone> = {
  Saved: "slate",
  Interested: "slate",
  Preparing: "slate",
  Applied: "sky",
  Assessment: "amber",
  "Interview Scheduled": "violet",
  "Interview Completed": "violet",
  "Offer Received": "green",
  Accepted: "green",
  Rejected: "rose",
  Withdrawn: "rose",
};
const ALL_STATUSES = Object.keys(STATUS_TONE) as ApplicationStatus[];

/* ---------- Stage colours (dot, bar segment, column accent) ---------- */
const STAGE_STYLE: Record<string, { dot: string; bar: string; accent: string }> = {
  Saved: { dot: "bg-slate-400", bar: "bg-slate-400", accent: "before:bg-slate-400" },
  Applied: { dot: "bg-sky-500", bar: "bg-sky-500", accent: "before:bg-sky-500" },
  Assessment: { dot: "bg-amber-500", bar: "bg-amber-500", accent: "before:bg-amber-500" },
  Interviewing: { dot: "bg-violet-500", bar: "bg-violet-500", accent: "before:bg-violet-500" },
  Offer: { dot: "bg-emerald-500", bar: "bg-emerald-500", accent: "before:bg-emerald-500" },
  Closed: { dot: "bg-rose-500", bar: "bg-rose-500", accent: "before:bg-rose-500" },
};

// Progress steps shown in the detail panel (Closed is an outcome, not a step)
const STEPS = PIPELINE_STAGES.filter((s) => s.stage !== "Closed").map((s) => s.stage);

const stageOf = (status: ApplicationStatus) => PIPELINE_STAGES.find((s) => s.statuses.includes(status))!.stage;

/* Close an overlay with the Escape key */
function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
}

const today = () => new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" });

/* ==========================================================================
   Applications tracker (UI state only — persistence comes with the backend)
   ========================================================================== */
export default function ApplicationTracker() {
  const [apps, setApps] = useState<Application[]>(APPLICATIONS);
  const [view, setView] = useState<"board" | "list">("board");
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [adding, setAdding] = useState(false);
  const [toast, setToast] = useState<{ title: string; message?: string } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const closePanel = useCallback(() => setSelectedId(null), []);
  const closeDialog = useCallback(() => setAdding(false), []);

  const selected = apps.find((a) => a.id === selectedId) ?? null;

  const q = query.trim().toLowerCase();
  const visible = apps.filter(
    (a) => (!q || `${a.role} ${a.company}`.toLowerCase().includes(q)) && (!stageFilter || stageOf(a.status) === stageFilter),
  );

  const counts = Object.fromEntries(PIPELINE_STAGES.map(({ stage, statuses }) => [stage, apps.filter((a) => statuses.includes(a.status)).length]));
  const upNext = apps.filter((a) => a.nextStep && stageOf(a.status) !== "Closed").slice(0, 3);

  /* ---------- Actions ---------- */
  const changeStatus = (id: string, status: ApplicationStatus) => {
    setApps((list) =>
      list.map((a) => (a.id === id ? { ...a, status, events: [...a.events, [`Moved to ${status}`, today()] as [string, string]] } : a)),
    );
    setToast({ title: "Status updated", message: `Moved to ${status}.` });
  };

  const addApplication = (app: Omit<Application, "id" | "date" | "events">) => {
    const date = today();
    setApps((list) => [{ ...app, id: `new-${Date.now()}`, date, events: [["Added to tracker", date]] }, ...list]);
    setAdding(false);
    setStageFilter(null);
    setToast({ title: "Application added", message: `${app.role} at ${app.company} is now being tracked.` });
  };

  return (
    <>
      <PageHeader
        title="Applications"
        description="Track every application from saved to offer, with timelines, notes and reminders."
        actions={
          <button onClick={() => setAdding(true)} className={btnBrand}>
            <Plus size={16} /> Add application
          </button>
        }
      />

      {/* ==================== Overview ==================== */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        {/* Pipeline: segmented bar + clickable stage tiles */}
        <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-5">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-semibold text-white">Your pipeline</h2>
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-white">{apps.length}</span> applications ·{" "}
              <span className="font-semibold text-white">{counts.Interviewing}</span> interviewing ·{" "}
              <span className="font-semibold text-white">{counts.Offer}</span> offer{counts.Offer === 1 ? "" : "s"}
            </p>
          </div>

          <div className="flex h-2.5 gap-1 overflow-hidden rounded-full" aria-hidden>
            {PIPELINE_STAGES.map(({ stage }) =>
              counts[stage] ? (
                <span
                  key={stage}
                  style={{ flexGrow: counts[stage] }}
                  className={`${STAGE_STYLE[stage].bar} transition-opacity ${stageFilter && stageFilter !== stage ? "opacity-25" : ""}`}
                />
              ) : null,
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
            {PIPELINE_STAGES.map(({ stage }) => {
              const active = stageFilter === stage;
              return (
                <button
                  key={stage}
                  onClick={() => setStageFilter(active ? null : stage)}
                  aria-pressed={active}
                  className={`flex flex-col justify-between rounded-xl border p-3 text-left transition ${
                    active ? "border-indigo-400 bg-indigo-500/10" : "border-white/10 hover:border-white/20 hover:bg-white/5"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5 text-xs text-slate-400">
                    <span className={`size-2 shrink-0 rounded-full ${STAGE_STYLE[stage].dot}`} />
                    <span className="truncate">{stage}</span>
                  </span>
                  <span className="mt-2 block text-2xl font-bold text-white sm:text-3xl">{counts[stage]}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-500">Tip: click a stage to see only those applications.</p>
        </section>

        {/* Up next: pending actions */}
        <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-5">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-white">
            <CalendarClock size={18} className="text-indigo-300" /> Up next
          </h2>
          {upNext.length === 0 ? (
            <p className="text-sm text-slate-400">You&apos;re all caught up.</p>
          ) : (
            <ul className="divide-y divide-white/5">
              {upNext.map((a) => (
                <li key={a.id}>
                  <button onClick={() => setSelectedId(a.id)} className="group flex w-full items-center gap-3 py-2.5 text-left">
                    <span className={`size-2 shrink-0 rounded-full ${STAGE_STYLE[stageOf(a.status)].dot}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-white">{a.nextStep}</span>
                      <span className="block truncate text-xs text-slate-400">
                        {a.role} · {a.company}
                      </span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* ==================== Toolbar ==================== */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1 sm:max-w-sm">
          <span className="sr-only">Search applications</span>
          <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search role or company" className={`${inputClass} pl-10`} />
        </label>

        {stageFilter && (
          <button
            onClick={() => setStageFilter(null)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-3 py-1.5 text-sm text-indigo-200"
          >
            <span className={`size-2 rounded-full ${STAGE_STYLE[stageFilter].dot}`} /> {stageFilter}
            <X size={14} />
          </button>
        )}

        <div className="flex rounded-xl border border-white/10 p-1 sm:ml-auto">
          {(
            [
              ["board", Columns3, "Board"],
              ["list", List, "List"],
            ] as const
          ).map(([key, Icon, label]) => (
            <button
              key={key}
              onClick={() => setView(key)}
              aria-pressed={view === key}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium transition ${
                view === key ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-white/15 p-10 text-center text-sm text-slate-400">
          No applications match.{" "}
          <button
            onClick={() => {
              setQuery("");
              setStageFilter(null);
            }}
            className="font-medium text-indigo-300 hover:text-white"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* ==================== Board ==================== */}
      {/* ==================== One stage selected: cards in a grid ==================== */}
      {view === "board" && stageFilter && visible.length > 0 && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((a) => (
            <AppCard key={a.id} app={a} stage={stageFilter} onOpen={() => setSelectedId(a.id)} />
          ))}
        </div>
      )}

      {view === "board" && !stageFilter && visible.length > 0 && (
        <div className="-mx-4 mt-6 snap-x snap-mandatory overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 xl:overflow-visible">
          <div className="flex gap-4 xl:grid xl:grid-cols-6">
            {PIPELINE_STAGES.map(({ stage, statuses }) => {
              const items = visible.filter((a) => statuses.includes(a.status));
              return (
                <div
                  key={stage}
                  className={`relative w-[78vw] max-w-72 shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40 p-3 before:absolute before:inset-x-0 before:top-0 before:h-1 sm:w-64 xl:w-auto xl:max-w-none ${STAGE_STYLE[stage].accent}`}
                >
                  <p className="mt-1 mb-3 flex items-center justify-between px-1 text-sm font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <span className={`size-2 rounded-full ${STAGE_STYLE[stage].dot}`} /> {stage}
                    </span>
                    <span className="rounded-md bg-white/5 px-2 text-xs text-slate-400">{items.length}</span>
                  </p>
                  <div className="space-y-2.5">
                    {items.map((a) => (
                      <AppCard key={a.id} app={a} stage={stage} onOpen={() => setSelectedId(a.id)} />
                    ))}
                    {items.length === 0 && (
                      <p className="rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-slate-500">Nothing here yet</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== List ==================== */}
      {view === "list" && visible.length > 0 && (
        <>
          {/* Mobile: cards */}
          <div className="mt-6 space-y-2.5 md:hidden">
            {visible.map((a) => (
              <AppCard key={a.id} app={a} stage={stageOf(a.status)} onOpen={() => setSelectedId(a.id)} showStatus />
            ))}
          </div>

          {/* Desktop: table */}
          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-white/10 md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.03] text-xs tracking-wider text-slate-400 uppercase">
                <tr>
                  <th className="p-4 font-medium">Role</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="hidden p-4 font-medium lg:table-cell">Source</th>
                  <th className="p-4 font-medium">Updated</th>
                  <th className="p-4 font-medium">Next step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {visible.map((a) => (
                  <tr key={a.id} onClick={() => setSelectedId(a.id)} className="cursor-pointer transition hover:bg-white/[0.03]">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <CompanyLogo name={a.company} size="size-9 text-sm" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">{a.role}</p>
                          <p className="truncate text-xs text-slate-400">{a.company}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge tone={STATUS_TONE[a.status]}>{a.status}</Badge>
                    </td>
                    <td className="hidden p-4 text-slate-400 lg:table-cell">{a.source}</td>
                    <td className="p-4 whitespace-nowrap text-slate-400">{a.date}</td>
                    <td className="p-4 text-slate-300">{a.nextStep ?? <span className="text-slate-500">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ==================== Detail panel ==================== */}
      {selected && (
        <DetailPanel
          app={selected}
          note={notes[selected.id] ?? ""}
          onNote={(v) => setNotes((n) => ({ ...n, [selected.id]: v }))}
          onSaveNote={() => setToast({ title: "Note saved" })}
          onReminder={() => setToast({ title: "Reminder set", message: `We'll remind you about ${selected.role} at ${selected.company} tomorrow.` })}
          onStatus={(s) => changeStatus(selected.id, s)}
          onClose={closePanel}
        />
      )}

      {adding && <AddDialog onAdd={addApplication} onClose={closeDialog} />}
      {toast && <Toast title={toast.title} message={toast.message} onClose={closeToast} />}
    </>
  );
}

/* ---------- Board / mobile-list card ---------- */
function AppCard({ app, stage, onOpen, showStatus = false }: { app: Application; stage: string; onOpen: () => void; showStatus?: boolean }) {
  // Only show the status when it adds information beyond the column name
  const showBadge = showStatus || app.status !== stage;
  return (
    <button
      onClick={onOpen}
      className="w-full rounded-xl border border-white/10 bg-ink-900 p-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-md"
    >
      <div className="flex items-start gap-2.5">
        <CompanyLogo name={app.company} size="size-8 text-xs" />
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-sm leading-snug font-semibold text-white">{app.role}</p>
          <p className="truncate text-xs text-slate-400">{app.company}</p>
        </div>
      </div>
      {showBadge && (
        <div className="mt-2.5">
          <Badge tone={STATUS_TONE[app.status]}>{app.status}</Badge>
        </div>
      )}
      {app.nextStep && (
        <p className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-white/[0.04] px-2 py-1.5 text-xs text-slate-300">
          <CalendarClock size={13} className="mt-px shrink-0 text-indigo-300" /> {app.nextStep}
        </p>
      )}
      <p className="mt-2.5 text-[11px] text-slate-500">
        {app.source} · {app.date}
      </p>
    </button>
  );
}

/* ---------- Slide-over with progress, status, timeline, notes ---------- */
function DetailPanel({
  app,
  note,
  onNote,
  onSaveNote,
  onReminder,
  onStatus,
  onClose,
}: {
  app: Application;
  note: string;
  onNote: (v: string) => void;
  onSaveNote: () => void;
  onReminder: () => void;
  onStatus: (s: ApplicationStatus) => void;
  onClose: () => void;
}) {
  useEscape(onClose);
  const stage = stageOf(app.status);
  const closed = stage === "Closed";
  const current = STEPS.indexOf(stage);

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${app.role} at ${app.company}`}
        className="animate-fade-up fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-ink-900"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
          <div className="flex min-w-0 items-center gap-3">
            <CompanyLogo name={app.company} size="size-12" />
            <div className="min-w-0">
              <p className="truncate text-lg font-bold text-white">{app.role}</p>
              <p className="truncate text-sm text-slate-400">
                {app.company} · via {app.source}
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1 text-slate-400 hover:bg-white/5 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {/* Progress stepper */}
          <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">Progress</p>
          {closed ? (
            <p className="rounded-xl bg-rose-500/10 px-3 py-2.5 text-sm text-rose-300">This application is closed ({app.status}).</p>
          ) : (
            <ol className="flex items-start">
              {STEPS.map((s, i) => {
                const done = i < current;
                const now = i === current;
                return (
                  <li key={s} className="flex flex-1 flex-col items-center last:flex-none">
                    <span className="flex w-full items-center">
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                          done ? "bg-emerald-500 text-[#fff]" : now ? "bg-brand text-white ring-4 ring-indigo-500/20" : "bg-white/10 text-slate-500"
                        }`}
                      >
                        {done ? <Check size={14} strokeWidth={3} /> : i + 1}
                      </span>
                      {i < STEPS.length - 1 && <span className={`mx-1 h-0.5 flex-1 rounded-full ${i < current ? "bg-emerald-500" : "bg-white/10"}`} />}
                    </span>
                    <span className={`mt-1.5 self-start text-[10px] sm:text-[11px] ${now ? "font-semibold text-white" : "text-slate-500"}`}>{s}</span>
                  </li>
                );
              })}
            </ol>
          )}

          {/* Status */}
          <label className="mt-6 block">
            <span className={labelClass}>Status</span>
            <select value={app.status} onChange={(e) => onStatus(e.target.value as ApplicationStatus)} className={inputClass}>
              {PIPELINE_STAGES.map(({ stage: group, statuses }) => (
                <optgroup key={group} label={group}>
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          {app.nextStep && (
            <p className="mt-4 flex gap-3 rounded-xl bg-violet-500/10 p-3 text-sm text-violet-200">
              <CalendarClock size={18} className="shrink-0" /> {app.nextStep}
            </p>
          )}
          {app.recruiter && (
            <p className="mt-3 flex items-center gap-3 text-sm text-slate-300">
              <User size={16} className="text-slate-500" /> Recruiter: {app.recruiter}
            </p>
          )}

          {/* Timeline */}
          <p className="mt-6 mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">Timeline</p>
          <ol className="relative space-y-4 border-l border-white/10 pl-5">
            {[...app.events].reverse().map(([label, date], i) => (
              <li key={`${label}-${i}`} className="relative">
                <span className={`absolute top-1.5 -left-[25px] size-2.5 rounded-full ring-4 ring-ink-900 ${i === 0 ? "bg-indigo-500" : "bg-white/25"}`} />
                <p className={`text-sm ${i === 0 ? "font-medium text-white" : "text-slate-300"}`}>{label}</p>
                <p className="text-xs text-slate-500">{date}</p>
              </li>
            ))}
          </ol>

          {/* Notes */}
          <label className="mt-6 block">
            <span className={labelClass}>Notes</span>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => onNote(e.target.value)}
              placeholder="Interview notes, salary discussion, contacts…"
              className={`${inputClass} resize-none`}
            />
          </label>
          <button onClick={onSaveNote} disabled={!note.trim()} className={`${btnSecondary} mt-2 w-full sm:w-auto`}>
            <StickyNote size={16} /> Save note
          </button>
        </div>

        {/* Footer actions */}
        <div className="grid grid-cols-2 gap-3 border-t border-white/10 p-5 sm:p-6">
          <button onClick={onReminder} className={btnSecondary}>
            <CalendarClock size={16} /> Set reminder
          </button>
          <Link href="/dashboard/emails" className={btnBrand}>
            <Mail size={16} /> Follow-up email
          </Link>
        </div>
      </aside>
    </>
  );
}

/* ---------- "Add application" dialog ---------- */
function AddDialog({ onAdd, onClose }: { onAdd: (app: Omit<Application, "id" | "date" | "events">) => void; onClose: () => void }) {
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [source, setSource] = useState(JOB_SOURCES[0]);
  const [status, setStatus] = useState<ApplicationStatus>("Saved");
  const [nextStep, setNextStep] = useState("");
  useEscape(onClose);
  const valid = role.trim() && company.trim();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    onAdd({ role: role.trim(), company: company.trim(), source, status, nextStep: nextStep.trim() || undefined });
  };

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
      <div className="fixed inset-0 z-50 grid place-items-end p-0 sm:place-items-center sm:p-4" onClick={onClose}>
        <form
          onSubmit={submit}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-app-title"
          className="animate-fade-up w-full max-w-lg rounded-t-3xl border border-white/10 bg-ink-900 p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 id="add-app-title" className="text-lg font-bold text-white">
              Add application
            </h2>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1 text-slate-400 hover:bg-white/5 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Role</span>
              <input autoFocus value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Developer" className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Company</span>
              <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Razorpay" className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Source</span>
              <select value={source} onChange={(e) => setSource(e.target.value)} className={inputClass}>
                {JOB_SOURCES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Status</span>
              <select value={status} onChange={(e) => setStatus(e.target.value as ApplicationStatus)} className={inputClass}>
                {ALL_STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className={labelClass}>
                Next step <span className="font-normal text-slate-500">(optional)</span>
              </span>
              <input value={nextStep} onChange={(e) => setNextStep(e.target.value)} placeholder="e.g. Follow up on Monday" className={inputClass} />
            </label>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className={btnSecondary}>
              Cancel
            </button>
            <button type="submit" disabled={!valid} className={btnBrand}>
              <Plus size={16} /> Add application
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
