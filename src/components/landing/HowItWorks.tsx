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
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  // Only the step "level" lives in React state (changes ~5 times per scroll-through).
  // The continuous 0 → 1 progress is written straight to a CSS variable, so scrolling
  // never re-renders the section.
  // level: -1 = nothing reached, 0..LAST = index of the last step the fill has reached
  const [level, setLevel] = useState(-1);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;
    let frame = 0;
    const desktop = window.matchMedia("(min-width: 1024px)");

    const setProgress = (p: number) => {
      root.style.setProperty("--p", p.toFixed(4));
      root.style.setProperty("--tip", p > 0 && p < 1 ? "1" : "0");
      setLevel(p <= 0 ? -1 : Math.min(LAST, Math.floor(p * LAST + 0.001)));
      setComplete(p >= 1);
    };

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;

      if (desktop.matches) {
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

    // Listen to scroll only while the timeline is near the viewport
    let listening = false;
    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", schedule, { passive: true });
    };
    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", schedule);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        schedule(); // settle the final state (0 above, 1 once scrolled past)
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: "50% 0px 50% 0px" },
    );
    observer.observe(list);
    schedule(); // correct state on load (e.g. page opened mid-scroll)
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      stop();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section id="how-it-works" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-[32rem] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(67_56_202/0.12),transparent)]" />
      <div className={container}>
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From profile to offer in <span className="text-gradient">four steps</span>
            </>
          }
        />

        <div ref={rootRef} style={{ "--p": 0, "--tip": 0 } as React.CSSProperties} className="relative mx-auto max-w-md lg:max-w-none">
          {/* ---------- Desktop: horizontal track + fill + glowing tip ---------- */}
          <div aria-hidden className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 -translate-y-1/2 rounded-full bg-white/10 lg:block">
            <div className="h-full origin-left scale-x-(--p) rounded-full bg-linear-to-r from-brand-blue via-brand-indigo to-brand-violet" />
            {/* Tip: a full-width track moved with transform, dot pinned to its left edge */}
            <span className="absolute inset-0 translate-x-[calc(var(--p)*100%)] opacity-(--tip) transition-opacity duration-150">
              <span className="absolute top-1/2 left-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-violet shadow-[0_0_14px_4px] shadow-violet-500/60" />
            </span>
          </div>

          <ol ref={listRef} className="flex flex-col lg:grid lg:grid-cols-4 lg:gap-8">

          {STEPS.map(({ icon: Icon, title, text }, i) => {
            const active = level >= i; // fill has reached this step
            const done = i < LAST ? level >= i + 1 : complete; // fill has moved past it

            return (
              <li key={title} className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center">
                {/* ---------- Mobile: vertical segment down to the next step ---------- */}
                {i < LAST && (
                  <span aria-hidden className="absolute top-16 bottom-0 left-8 w-0.5 -translate-x-1/2 rounded-full bg-white/10 lg:hidden">
                    {/* Segment fill: clamp(progress × steps − i) via transform (no layout) */}
                    <span
                      style={{ "--seg": `clamp(0, calc(var(--p) * ${LAST} - ${i}), 1)` } as React.CSSProperties}
                      className="block h-full w-full origin-top scale-y-(--seg) rounded-full bg-linear-to-b from-brand-blue to-brand-violet"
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
