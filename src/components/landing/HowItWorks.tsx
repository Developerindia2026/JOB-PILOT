"use client";

import { useEffect, useRef, useState } from "react";
import {
  BellRing,
  CalendarClock,
  Check,
  FileText,
  Mail,
  Radar,
  Search,
  Send,
  Sparkles,
  SquareKanban,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

/* ==========================================================================
   "How it works" — pinned, scroll-driven walkthrough.
   Desktop (pin: ≥1024px wide and ≥640px tall): the section sticks to the
   screen while the visitor scrolls; each quarter of the scroll shows the next
   step — text on the left (with a dot rail), a live product screen on the
   right with a floating notification.
   Smaller screens: the same steps stacked, each with its own screen.
   All product data shown is sample content.
   ========================================================================== */

type Step = {
  nav: string;
  navIcon: LucideIcon;
  title: string;
  text: string;
  points: string[];
  toast: { icon: LucideIcon; tone: string; title: string; detail: string };
  Screen: () => React.ReactNode;
};

const STEPS: Step[] = [
  {
    nav: "Profile",
    navIcon: UserRound,
    title: "Build your profile",
    text: "Upload your resume and set your roles, locations, salary and work-mode preferences.",
    points: ["PDF or DOCX, parsed in seconds", "Your original is never overwritten", "Roles, cities, salary and work mode"],
    toast: { icon: Check, tone: "bg-emerald-500/15 text-emerald-400", title: "Resume parsed", detail: "12 skills found" },
    Screen: ProfileScreen,
  },
  {
    nav: "Job feed",
    navIcon: Radar,
    title: "Discover matched jobs",
    text: "Get a ranked feed of fresh jobs from every source, each with a clear compatibility score.",
    points: ["LinkedIn, Naukri, Indeed and 10+ more", "De-duplicated and checked for freshness", "Every score explained"],
    toast: { icon: Sparkles, tone: "bg-violet-500/15 text-violet-300", title: "New 92% match", detail: "Frontend Engineer · Postman" },
    Screen: FeedScreen,
  },
  {
    nav: "Emails",
    navIcon: Mail,
    title: "Apply with confidence",
    text: "Generate tailored emails and cover letters. Review, edit, approve — then send.",
    points: ["Formal or friendly tone", "You edit and approve every send", "Cover letters in one click"],
    toast: { icon: Mail, tone: "bg-sky-500/15 text-sky-300", title: "Draft ready", detail: "Waiting for your approval" },
    Screen: EmailScreen,
  },
  {
    nav: "Applications",
    navIcon: SquareKanban,
    title: "Track to the offer",
    text: "Follow every application, get reminders and see what's working in your analytics.",
    points: ["Saved → Applied → Interview → Offer", "Follow-up and interview reminders", "Analytics on what's working"],
    toast: { icon: BellRing, tone: "bg-amber-500/15 text-amber-300", title: "Interview reminder", detail: "CRED · Tomorrow, 11:00 AM" },
    Screen: TrackScreen,
  },
];

const LAST = STEPS.length - 1;
const PIN_QUERY = "(min-width: 1024px) and (min-height: 640px)";
const num = (i: number) => String(i + 1).padStart(2, "0");

// Staggered entrance for items inside a screen, played each time the screen becomes active
const rise = "translate-y-2 opacity-0 transition duration-500 group-data-active/screen:translate-y-0 group-data-active/screen:opacity-100";
const d = (ms: number) => ({ transitionDelay: `${ms}ms` });

export default function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const pinned = matchMedia(PIN_QUERY);
    let frame = 0;

    // Progress 0 → 1 across the pinned scroll distance; each step owns an equal slice
    const update = () => {
      frame = 0;
      if (!pinned.matches) return;
      const r = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      setActive(Math.min(LAST, Math.floor(p * STEPS.length)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Listen to scroll only while the section is near the viewport
    let listening = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        schedule();
        if (entry.isIntersecting && !listening) {
          listening = true;
          window.addEventListener("scroll", schedule, { passive: true });
        } else if (!entry.isIntersecting && listening) {
          listening = false;
          window.removeEventListener("scroll", schedule);
        }
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(track);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Rail dots jump to the middle of that step's scroll slice
  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    const distance = r.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + r.top + distance * ((i + 0.5) / STEPS.length) });
  };

  const toast = STEPS[active].toast;
  const ToastIcon = toast.icon;

  return (
    // `surface-dark` keeps this section on the dark palette even in light theme
    <section id="how-it-works" className="surface-dark relative scroll-mt-0 bg-ink-950">
      {/* ==================== Desktop: pinned scroll story ==================== */}
      <div ref={trackRef} className="relative hidden h-[320vh] pin:block">
        <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden pt-8">
          {/* Background: faint grid + brand glow */}
          <div className="bg-grid absolute inset-0 -z-10" />
          <div className="absolute top-1/2 right-0 -z-10 h-[36rem] w-[52rem] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(79_70_229/0.16),transparent)]" />

          <div className={container}>
            {/* Heading stays put while the steps change */}
            <div className="mb-10 text-center xl:mb-12">
              <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-widest text-indigo-300 uppercase">
                How it works
              </p>
              <h2 className="text-4xl font-bold tracking-tight text-white xl:text-5xl">
                From profile to offer in <span className="text-gradient">four steps</span>
              </h2>
            </div>

            <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-12 xl:gap-20">
              {/* ---------- Left: dot rail + step copy ---------- */}
              <div className="flex items-center gap-8">
                <nav aria-label="How it works steps" className="flex flex-col items-center gap-3">
                  {STEPS.map((s, i) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Step ${i + 1}: ${s.title}`}
                      aria-current={i === active ? "step" : undefined}
                      className="grid w-6 place-items-center py-1"
                    >
                      <span
                        className={`block w-1.5 rounded-full transition-all duration-500 ${
                          i === active ? "bg-brand h-9" : i < active ? "h-1.5 bg-indigo-400/70" : "h-1.5 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    </button>
                  ))}
                </nav>

                {/* All steps share one grid cell; only the active one is visible */}
                <div className="grid flex-1">
                  {STEPS.map((s, i) => (
                    <div
                      key={s.title}
                      aria-hidden={i !== active}
                      className={`col-start-1 row-start-1 transition duration-500 ease-out ${
                        i === active ? "translate-y-0 opacity-100" : i < active ? "pointer-events-none -translate-y-6 opacity-0" : "pointer-events-none translate-y-6 opacity-0"
                      }`}
                    >
                      <StepCopy step={s} index={i} />
                    </div>
                  ))}
                </div>
              </div>

              {/* ---------- Right: product screen + floating notification ---------- */}
              <div className="relative">
                <div className="absolute -inset-8 -z-10 bg-[radial-gradient(closest-side,rgb(79_70_229/0.22),transparent)]" />
                <Frame active={active}>
                  {STEPS.map(({ title, Screen }, i) => (
                    <div
                      key={title}
                      data-active={i === active || undefined}
                      aria-hidden={i !== active}
                      className={`group/screen col-start-1 row-start-1 transition duration-500 ease-out ${
                        i === active ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-[0.98] opacity-0"
                      }`}
                    >
                      <Screen />
                    </div>
                  ))}
                </Frame>

                {/* Re-mounts per step so it pops in again */}
                <div
                  key={active}
                  className="animate-fade-up absolute -bottom-10 -left-8 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-900 px-4 py-3 shadow-2xl shadow-indigo-950/30"
                >
                  <span className={`grid size-9 place-items-center rounded-xl ${toast.tone}`}>
                    <ToastIcon size={17} />
                  </span>
                  <span className="text-sm">
                    <span className="block font-semibold text-white">{toast.title}</span>
                    <span className="text-xs text-slate-400">{toast.detail}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== Mobile / tablet / short screens: stacked ==================== */}
      <div className="py-20 sm:py-24 pin:hidden">
        <div className={container}>
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From profile to offer in <span className="text-gradient">four steps</span>
              </>
            }
          />
          <div className="space-y-16 sm:space-y-20">
            {STEPS.map(({ title, Screen }, i) => (
              <div key={title} className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
                <Reveal from="left">
                  <StepCopy step={STEPS[i]} index={i} />
                </Reveal>
                <Reveal from="right" delay={100}>
                  <Frame active={i}>
                    <div data-active className="group/screen col-start-1 row-start-1">
                      <Screen />
                    </div>
                  </Frame>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Step text (shared by both layouts) ---------- */
function StepCopy({ step, index }: { step: Step; index: number }) {
  return (
    <div>
      <p className="mb-5 flex items-center gap-3 text-sm text-slate-500">
        <span className="bg-brand grid size-9 place-items-center rounded-xl text-sm font-bold text-white shadow-lg shadow-indigo-600/30">
          {num(index)}
        </span>
        Step {index + 1} of {STEPS.length}
      </p>
      <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl xl:text-4xl">{step.title}</h3>
      <p className="mt-4 text-base leading-relaxed text-slate-400 xl:text-lg">{step.text}</p>
      <ul className="mt-6 space-y-2.5">
        {step.points.map((p) => (
          <li key={p} className="flex items-center gap-3 text-sm text-slate-300">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
              <Check size={12} strokeWidth={3} />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- App window: chrome + sidebar (active item follows the step) ---------- */
function Frame({ active, children }: { active: number; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 text-left shadow-2xl shadow-indigo-950/40">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-rose-400/70" />
        <span className="size-2.5 rounded-full bg-amber-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 truncate text-xs text-slate-500">
          Workspace / <span className="text-slate-300">{STEPS[active].nav}</span>
        </span>
        <span className="ml-auto hidden items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-slate-500 sm:flex">
          <Search size={12} /> Search jobs, companies
        </span>
      </div>
      <div className="flex h-[340px] xl:h-[360px]">
        <aside className="hidden w-40 shrink-0 border-r border-white/10 p-3 sm:block">
          <p className="mb-2 px-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">JobPilot</p>
          <ul className="space-y-1 text-xs">
            {STEPS.map(({ nav, navIcon: Icon }, i) => (
              <li
                key={nav}
                className={`relative flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors duration-500 ${
                  i === active ? "bg-white/10 text-white" : "text-slate-500"
                }`}
              >
                {i === active && <span className="bg-brand absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full" />}
                <Icon size={14} /> {nav}
              </li>
            ))}
          </ul>
        </aside>
        <div className="grid min-w-0 flex-1 p-4 sm:p-5">{children}</div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Product screens (sample data)
   ========================================================================== */

function ScreenHeader({ title, sub, badge }: { title: string; sub: string; badge?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-white">{title}</p>
        <p className="truncate text-[11px] text-slate-400">{sub}</p>
      </div>
      {badge}
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="text-xs">
      <ScreenHeader
        title="Your profile"
        sub="Matches get sharper as you add detail"
        badge={<span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">82% complete</span>}
      />

      <div style={d(80)} className={`${rise} flex items-center gap-3 rounded-xl border border-indigo-400/30 bg-indigo-500/10 p-3`}>
        <span className="bg-brand grid size-9 shrink-0 place-items-center rounded-lg text-white">
          <FileText size={16} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-white">Priya_Sharma_Resume.pdf</p>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="bg-brand h-full origin-left scale-x-0 rounded-full transition-transform delay-200 duration-1000 group-data-active/screen:scale-x-100" />
          </div>
        </div>
        <Check size={16} className="shrink-0 text-emerald-400" />
      </div>

      <p style={d(180)} className={`${rise} mt-4 mb-2 text-[11px] font-semibold text-slate-400`}>
        Skills found
      </p>
      <div className="flex flex-wrap gap-1.5">
        {["React", "TypeScript", "Node.js", "REST APIs", "Git", "Tailwind", "+6"].map((s, i) => (
          <span key={s} style={d(220 + i * 50)} className={`${rise} rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300`}>
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {[
          ["Target role", "Frontend Engineer"],
          ["Location", "Bengaluru · Remote"],
          ["Salary", "₹18–24 LPA"],
          ["Work mode", "Hybrid"],
        ].map(([k, v], i) => (
          <div key={k} style={d(450 + i * 70)} className={`${rise} rounded-lg bg-white/[0.04] px-3 py-2`}>
            <p className="text-[10px] text-slate-500">{k}</p>
            <p className="truncate font-semibold text-white">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const JOBS = [
  { role: "Frontend Engineer", company: "Postman", meta: "Remote", source: "LinkedIn", score: 92 },
  { role: "Full Stack Developer", company: "CRED", meta: "Bengaluru · Hybrid", source: "Wellfound", score: 86 },
  { role: "UI Engineer", company: "Swiggy", meta: "Remote", source: "Indeed", score: 83 },
  { role: "React Developer", company: "Zoho", meta: "Chennai · On-site", source: "Naukri", score: 78 },
];
const scoreTone = (s: number) =>
  s >= 85 ? "bg-emerald-500/15 text-emerald-300" : s >= 80 ? "bg-indigo-500/20 text-indigo-200" : "bg-amber-500/15 text-amber-300";

function FeedScreen() {
  return (
    <div className="text-xs">
      <ScreenHeader title="Matched jobs" sub="24 new today from 6 sources" />
      <div style={d(60)} className={`${rise} mb-3 flex gap-1.5`}>
        {["All 24", "Remote 9", "Hybrid 11"].map((f, i) => (
          <span
            key={f}
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
              i === 0 ? "border-indigo-400/50 bg-indigo-500/15 text-indigo-200" : "border-white/10 text-slate-400"
            }`}
          >
            {f}
          </span>
        ))}
      </div>
      <ul className="divide-y divide-white/5 rounded-xl border border-white/10 bg-white/[0.02]">
        {JOBS.map((j, i) => (
          <li key={j.company} style={d(140 + i * 90)} className={`${rise} flex items-center gap-3 px-3 py-2.5`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink-800 text-sm font-bold text-indigo-200">{j.company[0]}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-white">{j.role}</p>
              <p className="truncate text-[11px] text-slate-400">
                {j.company} · {j.meta}
              </p>
            </div>
            <span className="hidden rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-400 md:inline">{j.source}</span>
            <span className={`rounded-md px-2 py-1 text-[11px] font-bold ${scoreTone(j.score)}`}>{j.score}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EmailScreen() {
  return (
    <div className="flex h-full flex-col text-xs">
      <ScreenHeader
        title="Application email"
        sub="Frontend Engineer · Postman"
        badge={
          <span className="flex shrink-0 rounded-lg border border-white/10 bg-white/5 p-0.5 text-[11px]">
            <span className="bg-brand rounded-md px-2 py-0.5 font-semibold text-white">Formal</span>
            <span className="px-2 py-0.5 text-slate-400">Friendly</span>
          </span>
        }
      />
      <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.02]">
        <p style={d(60)} className={`${rise} border-b border-white/5 px-3 py-2 text-slate-400`}>
          <span className="text-slate-500">To:</span> Hiring team, Postman
        </p>
        <p style={d(120)} className={`${rise} border-b border-white/5 px-3 py-2 text-slate-400`}>
          <span className="text-slate-500">Subject:</span> <span className="text-white">Application for Frontend Engineer</span>
        </p>
        <div className="space-y-2 px-3 py-3 leading-relaxed text-slate-300">
          <p style={d(200)} className={rise}>
            Hi Ananya,
          </p>
          <p style={d(280)} className={rise}>
            I&apos;m excited to apply for the Frontend Engineer role. Over the last 2 years I&apos;ve built{" "}
            <span className="rounded bg-emerald-500/10 px-1 text-emerald-300">React</span> and{" "}
            <span className="rounded bg-emerald-500/10 px-1 text-emerald-300">TypeScript</span> apps used by thousands of users…
          </p>
          <div style={d(360)} className={`${rise} space-y-1.5 pt-1`}>
            <span className="block h-1.5 w-11/12 rounded-full bg-white/10" />
            <span className="block h-1.5 w-3/4 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
      <div style={d(440)} className={`${rise} mt-3 flex items-center gap-2`}>
        <span className="flex items-center gap-1 text-[11px] text-slate-500">
          <Sparkles size={12} className="text-violet-300" /> Drafted by AI · 2 credits
        </span>
        <span className="ml-auto rounded-lg border border-white/10 px-3 py-1.5 font-semibold text-slate-300">Edit</span>
        <span className="bg-brand flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold text-white">
          <Send size={12} /> Approve & send
        </span>
      </div>
    </div>
  );
}

const BOARD = [
  { stage: "Saved", color: "bg-slate-400", jobs: ["Swiggy", "Zoho"] },
  { stage: "Applied", color: "bg-brand-blue", jobs: ["Razorpay", "Groww"] },
  { stage: "Interview", color: "bg-brand-violet", jobs: ["CRED"] },
  { stage: "Offer", color: "bg-emerald-400", jobs: ["Meesho"] },
];

function TrackScreen() {
  return (
    <div className="flex h-full flex-col text-xs">
      <ScreenHeader
        title="Applications"
        sub="6 active · 1 offer"
        badge={<span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">+18% replies</span>}
      />
      <div className="grid flex-1 grid-cols-4 gap-2">
        {BOARD.map((col, c) => (
          <div key={col.stage} className="rounded-xl bg-white/[0.03] p-2">
            <p className="mb-2 flex items-center gap-1.5 truncate text-[10px] font-semibold text-slate-400">
              <span className={`size-1.5 shrink-0 rounded-full ${col.color}`} /> {col.stage}
            </p>
            <div className="space-y-1.5">
              {col.jobs.map((j, k) => (
                <div
                  key={j}
                  style={d(100 + c * 120 + k * 60)}
                  className={`${rise} truncate rounded-lg border bg-ink-800 px-2 py-2 text-[11px] text-slate-300 ${
                    c === 3 ? "border-emerald-400/30 text-emerald-300" : "border-white/10"
                  }`}
                >
                  {j}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={d(620)} className={`${rise} mt-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5`}>
        <CalendarClock size={16} className="shrink-0 text-violet-300" />
        <span className="min-w-0 flex-1 truncate">
          <span className="font-semibold text-white">Interview · CRED</span>
          <span className="text-slate-400"> · Tomorrow, 11:00 AM</span>
        </span>
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">Reminder on</span>
      </div>
    </div>
  );
}
