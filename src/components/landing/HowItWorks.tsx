"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Radar, Send, SquareKanban, Upload } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

const STEPS = [
  { icon: Upload, title: "Build your profile", text: "Upload your resume and set your roles, locations, salary and work-mode preferences." },
  { icon: Radar, title: "Discover matched jobs", text: "Get a ranked feed of fresh jobs from every source, each with a clear compatibility score." },
  { icon: Send, title: "Apply with confidence", text: "Generate tailored emails and cover letters. Review, edit, approve — then send." },
  { icon: SquareKanban, title: "Track to the offer", text: "Follow every application, get reminders and see what's working in your analytics." },
];

const LAST = STEPS.length - 1;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/* ==========================================================================
   "How it works" — scroll-driven timeline.
   The connecting line fills as the user scrolls and each step lights up when
   the fill reaches it. Progress always reaches 100% while the steps are still
   on screen, and stays at 100% once the section has been scrolled past.
   Desktop: horizontal line. Mobile / tablet: vertical timeline.
   ========================================================================== */
export default function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0); // 0 → 1 across all four steps

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;

      if (window.matchMedia("(min-width: 1024px)").matches) {
        // Horizontal: starts when the row enters the lower part of the screen,
        // completes by the time it reaches the upper-middle (fully visible).
        const top = list.getBoundingClientRect().top;
        setProgress(clamp((vh * 0.85 - top) / (vh * 0.45)));
      } else {
        // Vertical: the fill tip follows a line 60% down the screen,
        // from the first icon's centre to the last icon's centre.
        const icons = list.querySelectorAll<HTMLElement>("[data-step-icon]");
        const first = icons[0].getBoundingClientRect();
        const last = icons[icons.length - 1].getBoundingClientRect();
        const start = first.top + first.height / 2;
        const end = last.top + last.height / 2;
        setProgress(clamp((vh * 0.6 - start) / (end - start)));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule(); // correct state on load (e.g. page opened mid-scroll)
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section id="how-it-works" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-indigo-700/10 blur-[120px]" />
      <div className={container}>
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From profile to offer in <span className="text-gradient">four steps</span>
            </>
          }
        />

        <div className="relative mx-auto max-w-md lg:max-w-none">
          {/* ---------- Desktop: horizontal track + fill + glowing tip ---------- */}
          <div aria-hidden className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 -translate-y-1/2 rounded-full bg-white/10 lg:block">
            <div
              style={{ transform: `scaleX(${progress})` }}
              className="h-full origin-left rounded-full bg-linear-to-r from-brand-blue via-brand-indigo to-brand-violet transition-transform duration-150 ease-out"
            />
            <span
              style={{ left: `${progress * 100}%`, opacity: progress > 0 && progress < 1 ? 1 : 0 }}
              className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-violet shadow-[0_0_14px_4px] shadow-violet-500/60 transition-[left,opacity] duration-150 ease-out"
            />
          </div>

          <ol ref={listRef} className="flex flex-col lg:grid lg:grid-cols-4 lg:gap-8">

          {STEPS.map(({ icon: Icon, title, text }, i) => {
            const threshold = i / LAST;
            const active = progress > 0 && progress >= threshold - 0.001; // fill has reached this step
            const done = i < LAST ? progress >= (i + 1) / LAST : progress >= 1; // fill has moved past it
            const segment = clamp(progress * LAST - i); // vertical segment below this step (mobile)

            return (
              <li key={title} className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center">
                {/* ---------- Mobile: vertical segment down to the next step ---------- */}
                {i < LAST && (
                  <span aria-hidden className="absolute top-16 bottom-0 left-8 w-0.5 -translate-x-1/2 rounded-full bg-white/10 lg:hidden">
                    <span
                      style={{ height: `${segment * 100}%` }}
                      className="block w-full rounded-full bg-linear-to-b from-brand-blue to-brand-violet transition-[height] duration-150 ease-out"
                    />
                  </span>
                )}

                {/* ---------- Icon: muted until the fill reaches it ---------- */}
                <div
                  data-step-icon
                  className={`relative z-10 grid size-16 shrink-0 place-items-center rounded-2xl transition duration-500 lg:mb-6 ${
                    active
                      ? "bg-brand scale-100 text-white shadow-xl shadow-indigo-600/40"
                      : "scale-90 border border-white/10 bg-ink-900 text-slate-500"
                  }`}
                >
                  <Icon size={26} />
                  <span
                    className={`absolute -top-2 -right-2 grid size-7 place-items-center rounded-full text-xs font-bold shadow-md transition duration-500 ${
                      done ? "bg-emerald-500 text-[#fff]" : active ? "bg-[#fff] text-indigo-600" : "border border-white/10 bg-ink-800 text-slate-400"
                    }`}
                  >
                    {done ? <Check size={14} strokeWidth={3} /> : i + 1}
                  </span>
                </div>

                {/* ---------- Copy: fades up when active ---------- */}
                <div className={`pt-2 transition duration-500 lg:pt-0 ${active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-40"}`}>
                  <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                  <p className="text-sm text-slate-400 lg:mx-auto lg:max-w-xs">{text}</p>
                </div>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
