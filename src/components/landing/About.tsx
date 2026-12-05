import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Mail, Sparkles, Target } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";
import dashboardImg from "../../../public/dashboard-ui.png";

/* ==========================================================================
   "What is JobPilot?" — two-column grid:
     left  → what it is, in three short points (you add → AI works → you get)
     right → the real dashboard screenshot with two floating highlights
   Key numbers sit in one slim strip underneath.
   ========================================================================== */

const POINTS = [
  {
    icon: FileText,
    title: "You add your resume",
    text: "Upload a PDF or DOCX once. Jobs flow in from LinkedIn, Naukri, Indeed, Glassdoor, Wellfound and career pages.",
  },
  {
    icon: Sparkles,
    title: "JobPilot AI does the busywork",
    text: "It collects, matches, writes and tracks, so you stop juggling five tabs and a spreadsheet.",
  },
  {
    icon: Target,
    title: "You get a clear plan",
    text: "Jobs ranked for you, skill gaps explained, emails drafted for your approval and every application tracked.",
  },
];

const STATS = [
  { value: 10, suffix: "+", label: "Job platforms" },
  { value: 6, suffix: "", label: "Match signals explained" },
  { value: 100, suffix: "%", label: "Emails need your approval" },
  { text: "₹0", label: "To get started" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 overflow-x-clip py-20 sm:py-24">
      <div className={container}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* ==================== Left: content ==================== */}
          <Reveal from="left">
            <p className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-widest text-indigo-300 uppercase">
              About JobPilot
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              What is <span className="text-gradient">JobPilot?</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
              Your AI career copilot. It finds the right jobs, shows how well you match, helps you apply and tracks it
              all in one place.
            </p>

            {/* Three points joined by a thin line, appearing one after another */}
            <ol className="relative mt-9 space-y-7">
              <span aria-hidden className="absolute top-6 bottom-6 left-5 w-px bg-linear-to-b from-indigo-400/50 via-violet-400/30 to-transparent" />
              {POINTS.map(({ icon: Icon, title, text }, i) => (
                <li
                  key={title}
                  style={{ transitionDelay: `${250 + i * 150}ms` }}
                  className="relative flex translate-y-3 gap-4 opacity-0 transition duration-700 group-data-visible:translate-y-0 group-data-visible:opacity-100"
                >
                  <span className="bg-brand grid size-10 shrink-0 place-items-center rounded-xl text-white shadow-lg shadow-indigo-600/30">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              href="#how-it-works"
              className="group/link mt-9 inline-flex items-center gap-2 font-semibold text-indigo-300 hover:text-white"
            >
              See how it works <ArrowRight size={18} className="transition group-hover/link:translate-x-1" />
            </Link>
          </Reveal>

          {/* ==================== Right: product screenshot ==================== */}
          <Reveal from="right" delay={150}>
            <div className="relative sm:px-4 sm:pb-6">
              <div className="absolute -inset-6 -z-10 bg-[radial-gradient(closest-side,rgb(79_70_229/0.28),transparent)]" />

              {/* Browser frame, cropped to the top of the dashboard */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-indigo-950/30">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
                  <span className="size-2.5 rounded-full bg-rose-400/70" />
                  <span className="size-2.5 rounded-full bg-amber-400/70" />
                  <span className="size-2.5 rounded-full bg-emerald-400/70" />
                  <span className="mx-auto hidden rounded-md bg-white/5 px-4 py-0.5 text-xs text-slate-500 sm:block">
                    app.jobpilot.in/dashboard
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={dashboardImg}
                    alt="JobPilot dashboard showing jobs discovered, top matches with compatibility scores and upcoming interviews"
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1280px) 720px, (min-width: 1024px) 55vw, 95vw"
                    className="scale-105 object-cover object-top-left transition-transform duration-[1600ms] ease-out group-data-visible:scale-100"
                  />
                </div>
              </div>

              {/* Floating highlight: match score (sm+, it would cover the small screenshot on phones) */}
              <div
                style={{ transitionDelay: "700ms" }}
                className="absolute bottom-0 left-0 hidden translate-y-3 items-center gap-3 rounded-2xl border border-white/10 bg-ink-900 px-4 py-3 opacity-0 shadow-xl transition duration-700 group-data-visible:translate-y-0 group-data-visible:opacity-100 sm:-left-2 sm:flex"
              >
                <span className="animate-float flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/15 text-sm font-bold text-emerald-400">
                    92%
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">Frontend Engineer</span>
                    <span className="block text-xs text-slate-400">Postman · Remote</span>
                  </span>
                </span>
              </div>

              {/* Floating highlight: email awaiting approval (sm+) */}
              <div
                style={{ transitionDelay: "900ms" }}
                className="absolute top-16 -right-2 hidden translate-y-3 items-center gap-3 rounded-2xl border border-white/10 bg-ink-900 px-4 py-3 opacity-0 shadow-xl transition duration-700 group-data-visible:translate-y-0 group-data-visible:opacity-100 sm:flex"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <Mail size={16} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">Email drafted</span>
                  <span className="block text-xs text-slate-400">Waiting for your approval</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ==================== Key numbers (one slim strip) ==================== */}
        <Reveal delay={200} className="mt-14">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center justify-center bg-ink-900 px-3 py-4 text-center">
                <p className="text-gradient text-2xl font-extrabold sm:text-3xl">
                  {"value" in s ? <CountUp to={s.value!} suffix={s.suffix} /> : s.text}
                </p>
                <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
