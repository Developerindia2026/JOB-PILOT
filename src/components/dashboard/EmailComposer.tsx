"use client";

import { useCallback, useRef, useState } from "react";
import { Check, Eye, LoaderCircle, PencilLine, Save, Sparkles, Undo2 } from "lucide-react";
import Toast from "./Toast";
import { btnBrand } from "./ui";

// No data source yet: filled in once the profile is loaded from the database
const USER = { name: "", email: "", designation: "" };

/* ==========================================================================
   Application email template — written once, used for every application.
   {designation} and {company_name} are filled in automatically when the
   user applies to a job.
   ========================================================================== */

const VARIABLES = [
  { key: "{designation}", label: "Designation", sample: "Frontend Engineer" },
  { key: "{company_name}", label: "Company name", sample: "Postman" },
];

type Template = { subject: string; body: string };
const EMPTY: Template = { subject: "", body: "" };

// TODO: replace with the AI enhancement endpoint (uses AI credits)
function enhance({ body }: Template): Template {
  const intro = body.trim().split("\n").find((l) => l.trim().length > 30)?.trim();
  return {
    subject: USER.name ? `Application for {designation} — ${USER.name}` : "Application for {designation}",
    body: [
      "Dear Hiring Manager,",
      "",
      "I'm excited to apply for the {designation} role at {company_name}. " +
        (intro && !intro.includes("{") ? intro : `${USER.designation ? `As a ${USER.designation}, ` : ""}I build responsive, accessible and high-performing web applications.`),
      "",
      "I enjoy owning features end to end, collaborating closely with design and product, and shipping work that makes a real difference for users. I'd love to bring that same energy to the team at {company_name}.",
      "",
      "I've attached my resume for your review and would welcome the chance to discuss how I can contribute.",
      "",
      "Kind regards,",
      USER.name,
      USER.email,
    ].join("\n"),
  };
}

/* Preview: swap variables for sample values and highlight them */
function fillSample(text: string) {
  const parts = text.split(/(\{designation\}|\{company_name\})/g);
  return parts.map((p, i) => {
    const v = VARIABLES.find((x) => x.key === p);
    return v ? (
      <mark key={i} className="rounded bg-indigo-500/15 px-1 text-indigo-300">
        {v.sample}
      </mark>
    ) : (
      <span key={i}>{p}</span>
    );
  });
}

export default function EmailComposer() {
  const [template, setTemplate] = useState<Template>(EMPTY);
  const [saved, setSaved] = useState<Template | null>(null);
  const [beforeAi, setBeforeAi] = useState<Template | null>(null); // for Undo
  const [enhancing, setEnhancing] = useState(false);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [toast, setToast] = useState<{ title: string; message?: string } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const subjectRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const lastField = useRef<"subject" | "body">("body");

  const valid = template.subject.trim().length > 0 && template.body.trim().length >= 20;
  const isSaved = saved !== null && saved.subject === template.subject && saved.body === template.body;
  const words = template.body.trim() ? template.body.trim().split(/\s+/).length : 0;

  const update = (patch: Partial<Template>) => {
    setTemplate((t) => ({ ...t, ...patch }));
    setBeforeAi(null);
  };

  // Insert a variable at the cursor of the last focused field
  const insertVariable = (key: string) => {
    setTab("write");
    const field = lastField.current;
    const el = field === "subject" ? subjectRef.current : bodyRef.current;
    const value = template[field];
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    update({ [field]: value.slice(0, start) + key + value.slice(end) });
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + key.length, start + key.length);
    });
  };

  const runEnhance = () => {
    setEnhancing(true);
    setTimeout(() => {
      setBeforeAi(template);
      setTemplate(enhance(template));
      setEnhancing(false);
      setToast({ title: "Email enhanced with AI", message: "Review the changes, then save your template." });
    }, 1400);
  };

  const undoEnhance = () => {
    if (beforeAi) setTemplate(beforeAi);
    setBeforeAi(null);
  };

  // TODO: persist via the API once the backend exists
  const save = () => {
    setSaved(template);
    setToast({ title: "Template saved", message: "It will be used automatically when you apply to a job." });
  };

  return (
    <div className="max-w-4xl">
      {/* ---------- How it works (one line each) ---------- */}
      <ol className="mb-5 grid gap-2 sm:grid-cols-3">
        {[
          ["Write your email", "Use the variables for job details"],
          ["Enhance with AI", "Optional: polish the wording"],
          ["Save the template", "Used every time you apply"],
        ].map(([title, text], i) => (
          <li key={title} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3">
            <span className="bg-brand grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold text-white">{i + 1}</span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-white">{title}</span>
              <span className="block truncate text-xs text-slate-400">{text}</span>
            </span>
          </li>
        ))}
      </ol>

      {/* ---------- Compose window ---------- */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-xl shadow-indigo-950/10">
        {/* Title bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <p className="truncate font-semibold text-white">Application email</p>
            {isSaved ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-300">
                <Check size={12} /> Saved
              </span>
            ) : saved ? (
              <span className="shrink-0 rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-300">Unsaved changes</span>
            ) : null}
          </div>

          {/* Write / Preview */}
          <div className="flex shrink-0 rounded-lg border border-white/10 p-0.5">
            {(
              [
                ["write", PencilLine, "Write"],
                ["preview", Eye, "Preview"],
              ] as const
            ).map(([key, Icon, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                aria-pressed={tab === key}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition sm:text-sm ${
                  tab === key ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* From / To */}
        <div className="divide-y divide-white/10 border-b border-white/10 text-sm">
          <p className="flex gap-3 px-4 py-2.5 sm:px-5">
            <span className="w-14 shrink-0 text-slate-500">From</span>
            <span className="truncate text-slate-300">
              {USER.name} &lt;{USER.email}&gt;
            </span>
          </p>
          <p className="flex gap-3 px-4 py-2.5 sm:px-5">
            <span className="w-14 shrink-0 text-slate-500">To</span>
            <span className="truncate text-slate-500 italic">Recruiter&apos;s email — added when you apply</span>
          </p>
        </div>

        {tab === "write" ? (
          <>
            {/* Subject */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 sm:px-5">
              <label htmlFor="tpl-subject" className="w-14 shrink-0 text-sm text-slate-500">
                Subject
              </label>
              <input
                id="tpl-subject"
                ref={subjectRef}
                value={template.subject}
                onChange={(e) => update({ subject: e.target.value })}
                onFocus={() => (lastField.current = "subject")}
                placeholder="Application for {designation}"
                className="w-full bg-transparent py-3 text-sm font-medium text-white outline-none placeholder:text-slate-600"
              />
            </div>

            {/* Variables */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-4 py-2.5 sm:px-5">
              <span className="text-xs text-slate-500">Insert:</span>
              {VARIABLES.map((v) => {
                const used = template.subject.includes(v.key) || template.body.includes(v.key);
                return (
                  <button
                    key={v.key}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()} // keep the cursor where it is
                    onClick={() => insertVariable(v.key)}
                    title={`Insert ${v.label}`}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-xs transition ${
                      used ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-indigo-400/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20"
                    }`}
                  >
                    {used && <Check size={12} />} {v.key}
                  </button>
                );
              })}
              <span className="hidden text-xs text-slate-500 md:inline">· filled in automatically for each job</span>
            </div>

            {/* Body */}
            <label htmlFor="tpl-body" className="sr-only">
              Message
            </label>
            <textarea
              id="tpl-body"
              ref={bodyRef}
              value={template.body}
              onChange={(e) => update({ body: e.target.value })}
              onFocus={() => (lastField.current = "body")}
              rows={12}
              placeholder={`Hi {company_name} team,\n\nI'm excited to apply for the {designation} role…`}
              className="block min-h-72 w-full resize-y bg-transparent px-4 py-4 text-sm leading-relaxed text-white outline-none placeholder:text-slate-600 sm:px-5"
            />
          </>
        ) : (
          /* Preview with sample values */
          <div className="min-h-72 px-4 py-4 sm:px-5">
            <p className="mb-1 text-xs text-slate-500">
              Preview for <span className="text-slate-300">Frontend Engineer at Postman</span>
            </p>
            <p className="border-b border-white/10 pb-3 text-sm font-semibold text-white">
              {template.subject ? fillSample(template.subject) : <span className="text-slate-600">No subject</span>}
            </p>
            <div className="pt-3 text-sm leading-relaxed whitespace-pre-wrap text-slate-300">
              {template.body ? fillSample(template.body) : <span className="text-slate-600">Nothing written yet.</span>}
            </div>
          </div>
        )}

        {/* ---------- Footer: AI + save ---------- */}
        <div className="flex flex-col gap-3 border-t border-white/10 bg-white/[0.02] px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={runEnhance}
              disabled={enhancing || template.body.trim().length < 20}
              title={template.body.trim().length < 20 ? "Write a few lines first" : undefined}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              {enhancing ? <LoaderCircle size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {enhancing ? "Enhancing…" : "Enhance with AI"}
            </button>
            {beforeAi && !enhancing && (
              <button type="button" onClick={undoEnhance} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 hover:text-white">
                <Undo2 size={15} /> Undo
              </button>
            )}
          </div>

          <span className="text-xs text-slate-500 sm:ml-auto">{words} words</span>

          <button type="button" onClick={save} disabled={!valid || isSaved || enhancing} className={`${btnBrand} w-full sm:w-auto`}>
            <Save size={16} /> {isSaved ? "Saved" : "Save template"}
          </button>
        </div>
      </section>

      {!valid && (
        <p className="mt-3 text-center text-xs text-slate-500">Add a subject and a message (at least 20 characters) to save your template.</p>
      )}

      {toast && <Toast title={toast.title} message={toast.message} onClose={closeToast} />}
    </div>
  );
}
