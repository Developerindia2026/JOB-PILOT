import Link from "next/link";
import { ArrowRight, Check, CircleCheck, Play, Sparkles } from "lucide-react";
import DashboardPreview from "./DashboardPreview";
import { btnPrimary, container } from "@/components/ui/styles";

const TRUST_POINTS = ["Free forever plan", "No credit card needed", "You approve every email"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* ---------- Background: grid + pulsing brand glows ---------- */}
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="animate-glow absolute -top-40 left-1/2 -z-10 h-[500px] w-[min(1000px,150vw)] -translate-x-1/2 rounded-full bg-indigo-600/30 blur-[120px]" />
      <div style={{ animationDelay: "3s" }} className="animate-glow absolute top-[45%] -left-40 -z-10 size-96 rounded-full bg-brand-blue/20 blur-[120px]" />
      <div style={{ animationDelay: "5s" }} className="animate-glow absolute top-[60%] -right-40 -z-10 size-96 rounded-full bg-violet-600/25 blur-[120px]" />

      <div className={container}>
        {/* ---------- Copy (shrinks + fades as you scroll past) ---------- */}
        <div className="scroll-exit mx-auto max-w-5xl text-center">
          <p className="animate-fade-up glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-indigo-200 sm:text-sm">
            <Sparkles size={15} className="text-violet-300" /> AI-powered job search & application tracker
          </p>

          <h1
            style={{ animationDelay: "100ms" }}
            className="animate-fade-up text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
          >
            The AI job search copilot that lands you <span className="text-gradient animate-shine">the right role</span>
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="animate-fade-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            JobPilot finds jobs from LinkedIn, Naukri, Indeed and 10+ sources, scores how well you match each one,
            writes your application emails and tracks every step — all from one dashboard.
          </p>

          {/* CTAs */}
          <div
            style={{ animationDelay: "300ms" }}
            className="animate-fade-up mt-10 flex flex-col justify-center gap-4 sm:flex-row"
          >
            <Link href="/signup" className={`${btnPrimary} group/cta px-8 py-4 text-lg`}>
              Start for free <ArrowRight size={20} className="transition group-hover/cta:translate-x-1" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-lg font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              <span className="bg-brand grid size-8 place-items-center rounded-full">
                <Play size={14} fill="currentColor" />
              </span>
              See how it works
            </Link>
          </div>

          {/* Trust points */}
          <ul
            style={{ animationDelay: "400ms" }}
            className="animate-fade-up mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-400"
          >
            {TRUST_POINTS.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={16} className="text-emerald-400" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Dashboard preview with floating notifications ---------- */}
        <div className="relative">
          <DashboardPreview />

          <div className="animate-float glass absolute -top-7 left-[12%] z-10 hidden items-center gap-3 rounded-2xl bg-ink-900/80 px-4 py-3 text-sm xl:flex">
            <CircleCheck size={20} className="text-emerald-400" />
            <span>
              <span className="block font-semibold text-white">New 92% match</span>
              <span className="text-xs text-slate-400">Frontend Engineer · Postman</span>
            </span>
          </div>
          <div
            style={{ animationDelay: "2s" }}
            className="animate-float glass absolute right-[12%] -bottom-7 z-10 hidden items-center gap-3 rounded-2xl bg-ink-900/80 px-4 py-3 text-sm xl:flex"
          >
            <Sparkles size={20} className="text-violet-300" />
            <span>
              <span className="block font-semibold text-white">Email drafted</span>
              <span className="text-xs text-slate-400">Waiting for your approval</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
