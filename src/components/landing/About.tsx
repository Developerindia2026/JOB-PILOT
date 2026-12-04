import Image from "next/image";
import { ArrowDown, ChevronRight, FileText, Mail, Radar, SquareKanban, Target } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

/* ==========================================================================
   "What is JobPilot?" — a three-step infographic that fits on one screen:
     1. You add      → your resume + jobs from every platform
     2. JobPilot AI  → collects, matches, writes, tracks
     3. You get      → ranked matches, skill gaps, email drafts, a tracker
   ========================================================================== */

const SOURCES = [
  { name: "LinkedIn", color: "#0a66c2" },
  { name: "Naukri", color: "#4a90e2" },
  { name: "Indeed", color: "#2557a7" },
  { name: "Glassdoor", color: "#0caa41" },
  { name: "Wellfound", color: "#ec4899" },
  { name: "Career pages", color: "#f59e0b" },
];

// Highlighted one after another inside the AI card
const AI_STEPS = ["Collects", "Matches", "Writes", "Tracks"];

const RESULTS = [
  { icon: Target, title: "Jobs ranked for you", tag: "92% match", tone: "text-emerald-300 bg-emerald-500/10" },
  { icon: Radar, title: "Skill gaps explained", tag: "+ GraphQL", tone: "text-rose-300 bg-rose-500/10" },
  { icon: Mail, title: "Emails drafted", tag: "You approve", tone: "text-indigo-300 bg-indigo-500/10" },
  { icon: SquareKanban, title: "Applications tracked", tag: "To offer", tone: "text-amber-300 bg-amber-500/10" },
];

const STATS = [
  { value: 10, suffix: "+", label: "Job platforms" },
  { value: 6, suffix: "", label: "Match signals explained" },
  { value: 100, suffix: "%", label: "Emails need your approval" },
  { text: "₹0", label: "To get started" },
];

/* ---------- Small building blocks ---------- */

function StepHeader({ n, title }: { n: number; title: string }) {
  return (
    <p className="mb-4 flex items-center gap-2.5 text-xs font-semibold tracking-widest text-slate-400 uppercase">
      <span className="bg-brand grid size-6 place-items-center rounded-full text-[11px] text-white">{n}</span>
      {title}
    </p>
  );
}

const card = "h-full rounded-3xl border border-white/10 bg-ink-900 p-5";

/* Connector between cards: a line with a travelling dot. Horizontal on desktop, vertical when stacked. */
function Connector({ delay = 0 }: { delay?: number }) {
  return (
    <div aria-hidden className="flex items-center justify-center py-3 lg:py-0">
      {/* Desktop: line + travelling dot + chevron */}
      <span className="relative hidden h-px w-8 bg-indigo-400/40 lg:block xl:w-12">
        {/* Full-width track moved with transform (GPU), dot pinned to its left edge */}
        <span style={{ animationDelay: `${delay}s` }} className="animate-travel absolute inset-0 opacity-0 motion-reduce:hidden">
          <span className="absolute top-1/2 left-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400 shadow-[0_0_8px_2px] shadow-indigo-400/60" />
        </span>
      </span>
      <ChevronRight size={16} className="-ml-1.5 hidden text-indigo-400 lg:block" />
      {/* Stacked (mobile / tablet): down arrow */}
      <span className="grid size-8 place-items-center rounded-full border border-white/10 bg-ink-900 text-indigo-300 lg:hidden">
        <ArrowDown size={16} />
      </span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-2 py-14 sm:py-16">
      <div className={container}>
        <SectionHeading
          eyebrow="About JobPilot"
          title={
            <>
              What is <span className="text-gradient">JobPilot?</span>
            </>
          }
          subtitle="Your AI career copilot: it finds the right jobs, shows how well you match, helps you apply and tracks it all in one place."
          compact
        />

        {/* ==================== 3-step flow ==================== */}
        <div className="mx-auto grid max-w-xl lg:max-w-none lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* ---------- 1. You add ---------- */}
          <Reveal>
            <div className={card}>
              <StepHeader n={1} title="You add" />
              <div className="flex items-center gap-3 rounded-2xl border border-indigo-400/30 bg-indigo-500/10 px-3 py-2.5">
                <span className="bg-brand grid size-10 shrink-0 place-items-center rounded-xl">
                  <FileText size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">Your resume</span>
                  <span className="block text-xs text-slate-400">PDF or DOCX</span>
                </span>
              </div>

              <p className="my-2.5 flex items-center gap-3 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                <span className="h-px flex-1 bg-white/10" /> + jobs from <span className="h-px flex-1 bg-white/10" />
              </p>

              <ul className="grid grid-cols-2 gap-2">
                {SOURCES.map((s, i) => (
                  <li
                    key={s.name}
                    style={{ transitionDelay: `${300 + i * 70}ms` }}
                    className="flex h-8 translate-y-2 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-slate-300 opacity-0 transition duration-500 group-data-visible:translate-y-0 group-data-visible:opacity-100"
                  >
                    <span className="size-2 shrink-0 rounded-full" style={{ background: s.color }} />
                    <span className="truncate">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Connector />

          {/* ---------- 2. JobPilot AI (highlighted card) ---------- */}
          <Reveal delay={150}>
            <div className="h-full rounded-3xl bg-[linear-gradient(135deg,var(--color-brand-blue),var(--color-brand-indigo)_50%,var(--color-brand-violet))] p-px shadow-xl shadow-indigo-600/20">
              <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-ink-900 p-5">
                <StepHeader n={2} title="JobPilot AI" />

                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  {/* Logo inside a slowly rotating gradient ring */}
                  <div className="relative grid size-20 place-items-center">
                    <span className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(var(--color-brand-blue),var(--color-brand-violet),transparent_70%,var(--color-brand-blue))]" />
                    <span className="absolute inset-[3px] rounded-full bg-ink-900" />
                    <Image src="/logo-mark.png" alt="" width={40} height={38} className="relative" />
                  </div>
                  <p className="mt-2.5 text-sm text-slate-400">Does the busywork for you</p>

                  <ul className="mt-3 grid w-full grid-cols-2 gap-2">
                    {AI_STEPS.map((step, i) => (
                      <li key={step} className="relative rounded-xl border border-white/10 py-1.5 text-sm font-medium text-slate-200">
                        <span
                          aria-hidden
                          style={{ animationDelay: `${i * 2}s` }}
                          className="animate-cycle absolute inset-0 rounded-xl bg-indigo-500/15 opacity-0 ring-1 ring-indigo-400/70 motion-reduce:hidden"
                        />
                        <span className="relative">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Connector delay={1.3} />

          {/* ---------- 3. You get ---------- */}
          <Reveal delay={300}>
            <div className={card}>
              <StepHeader n={3} title="You get" />
              <ul className="divide-y divide-white/5">
                {RESULTS.map(({ icon: Icon, title, tag, tone }, i) => (
                  <li
                    key={title}
                    style={{ transitionDelay: `${600 + i * 100}ms` }}
                    className="flex translate-x-3 items-center gap-3 py-2.5 opacity-0 transition duration-500 first:pt-0 last:pb-0 group-data-visible:translate-x-0 group-data-visible:opacity-100"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/5 text-indigo-300">
                      <Icon size={17} />
                    </span>
                    <span className="flex-1 text-sm font-semibold text-white">{title}</span>
                    <span className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${tone}`}>{tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ==================== Key numbers (one slim strip) ==================== */}
        <Reveal delay={200} className="mx-auto mt-5 max-w-xl lg:max-w-none">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center justify-center bg-ink-900 px-3 py-3 text-center">
                <p className="text-gradient text-2xl font-extrabold">
                  {"value" in s ? <CountUp to={s.value!} suffix={s.suffix} /> : s.text}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
