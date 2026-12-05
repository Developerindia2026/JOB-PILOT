"use client";

import { useState } from "react";
import { Copy, Download, FileText, MoreHorizontal, ShieldCheck, Sparkles, Star, UploadCloud } from "lucide-react";
import { Badge, Card, btnBrand, btnSecondary } from "./ui";

type Resume = { id: string; name: string; label: string; updated: string; size: string; ats: number; isDefault: boolean };
type ParsedResume = {
  summary: string;
  skills: string[];
  experience: { role: string; company: string; period: string }[];
  education: { degree: string; school: string; period: string }[];
  projects: string[];
  certifications: string[];
};

// No data source yet: these stay empty until they are loaded from the database
const RESUMES: Resume[] = [];
const PARSED_RESUME: ParsedResume = { summary: "", skills: [], experience: [], education: [], projects: [], certifications: [] };
const RESUME_SUGGESTIONS: { title: string; text: string; impact: string }[] = [];

const TABS = ["Overview", "Skills", "Experience", "Education & more"] as const;
const IMPACT_TONE = { High: "rose", Medium: "amber", Low: "slate" } as const;
const MAX_MB = 5;

export default function ResumeManager() {
  const [selectedId, setSelectedId] = useState(RESUMES[0]?.id ?? "");
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  const [file, setFile] = useState<{ name: string; error?: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const resume = RESUMES.find((r) => r.id === selectedId);

  // Client-side validation only — the upload itself is wired in the backend phase
  const handleFile = (f?: File) => {
    if (!f) return;
    const ok = /\.(pdf|docx)$/i.test(f.name);
    const tooBig = f.size > MAX_MB * 1024 * 1024;
    setFile({ name: f.name, error: !ok ? "Only PDF or DOCX files are supported." : tooBig ? `File must be under ${MAX_MB} MB.` : undefined });
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="space-y-6">
        {/* ---------- Upload ---------- */}
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files[0]);
          }}
          className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
            dragging ? "border-indigo-400 bg-indigo-500/10" : "border-white/15 bg-ink-900/60 hover:border-indigo-400/50"
          }`}
        >
          <span className="bg-brand mb-4 grid size-12 place-items-center rounded-2xl">
            <UploadCloud size={22} />
          </span>
          <p className="font-semibold text-white">Drop your resume here</p>
          <p className="mt-1 text-sm text-slate-400">PDF or DOCX · up to {MAX_MB} MB</p>
          <span className={`${btnSecondary} mt-4`}>Browse files</span>
          <input type="file" accept=".pdf,.docx" className="sr-only" onChange={(e) => handleFile(e.target.files?.[0])} />
          {file && <p className={`mt-4 text-sm ${file.error ? "text-rose-400" : "text-emerald-300"}`}>{file.error ?? `Ready to upload: ${file.name}`}</p>}
        </label>

        {/* ---------- Versions ---------- */}
        <Card title="Your resumes" description={`${RESUMES.length} of 5 versions used`}>
          {RESUMES.length === 0 && <p className="text-sm text-slate-400">No resumes uploaded yet.</p>}
          <ul className="space-y-2">
            {RESUMES.map((r) => (
              <li key={r.id}>
                <button
                  onClick={() => setSelectedId(r.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                    r.id === selectedId ? "border-indigo-400/60 bg-indigo-500/[0.06]" : "border-transparent hover:bg-white/5"
                  }`}
                >
                  <FileText size={20} className="shrink-0 text-indigo-300" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-medium text-white">
                      {r.label} {r.isDefault && <Star size={12} className="fill-amber-300 text-amber-300" />}
                    </span>
                    <span className="block truncate text-xs text-slate-500">
                      {r.name} · {r.updated}
                    </span>
                  </span>
                  <Badge tone={r.ats >= 80 ? "green" : r.ats >= 70 ? "indigo" : "amber"}>ATS {r.ats}</Badge>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* ---------- Parsed details ---------- */}
      {!resume ? (
        <Card className="flex flex-col items-center justify-center text-center xl:col-span-2">
          <FileText size={28} className="text-indigo-300" />
          <p className="mt-3 font-semibold text-white">No resume selected</p>
          <p className="mt-1 text-sm text-slate-400">Upload a resume to see its parsed details and AI suggestions.</p>
        </Card>
      ) : (
      <Card className="xl:col-span-2">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">{resume.label}</h2>
            <p className="text-sm text-slate-400">
              {resume.name} · {resume.size} · updated {resume.updated}
            </p>
          </div>
          <div className="flex gap-2">
            <button className={btnSecondary} aria-label="Download">
              <Download size={16} />
            </button>
            <button className={btnSecondary}>
              <Copy size={16} /> Duplicate
            </button>
            <button className={btnSecondary} aria-label="More actions">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div role="tablist" className="mt-6 flex gap-1 overflow-x-auto border-b border-white/10">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition ${
                tab === t ? "border-indigo-400 text-white" : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-6 min-h-40">
          {tab === "Overview" && (
            <div className="space-y-6">
              <div>
                <p className="mb-2 text-sm font-semibold text-white">Summary</p>
                <p className="text-sm leading-relaxed text-slate-400">{PARSED_RESUME.summary}</p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ["ATS score", `${resume.ats}/100`],
                  ["Skills found", PARSED_RESUME.skills.length],
                  ["Experience", PARSED_RESUME.experience.length > 0 ? `${PARSED_RESUME.experience.length} roles` : "—"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white/[0.03] p-4">
                    <p className="text-xs text-slate-500">{k}</p>
                    <p className="mt-1 text-xl font-bold text-white">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "Skills" && (
            <div className="flex flex-wrap gap-2">
              {PARSED_RESUME.skills.map((s) => (
                <Badge key={s} tone="indigo">
                  {s}
                </Badge>
              ))}
            </div>
          )}
          {tab === "Experience" && (
            <ul className="space-y-4">
              {PARSED_RESUME.experience.map((e) => (
                <li key={e.role} className="rounded-xl bg-white/[0.03] p-4">
                  <p className="font-semibold text-white">{e.role}</p>
                  <p className="text-sm text-slate-400">
                    {e.company} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {tab === "Education & more" && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {[
                ["Education", PARSED_RESUME.education.map((e) => `${e.degree}, ${e.school} (${e.period})`)],
                ["Projects", PARSED_RESUME.projects],
                ["Certifications", PARSED_RESUME.certifications],
              ].map(([title, items]) => (
                <div key={title as string}>
                  <p className="mb-2 text-sm font-semibold text-white">{title}</p>
                  <ul className="list-disc space-y-1 pl-4 text-sm text-slate-400">
                    {(items as string[]).map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ---------- AI suggestions ---------- */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 font-semibold text-white">
              <Sparkles size={18} className="text-violet-300" /> AI improvement suggestions
            </p>
            <button className={btnBrand}>
              <Sparkles size={16} /> Create improved version · 5 credits
            </button>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {RESUME_SUGGESTIONS.map((s) => (
              <li key={s.title} className="rounded-xl border border-white/10 p-4">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-white">{s.title}</p>
                  <Badge tone={IMPACT_TONE[s.impact as keyof typeof IMPACT_TONE]}>{s.impact}</Badge>
                </div>
                <p className="text-sm text-slate-400">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={14} className="text-emerald-400" /> AI changes are saved as a new version — your original resume is never overwritten.
          </p>
        </div>
      </Card>
      )}
    </div>
  );
}
