import { CircleCheck, Star } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";

const HIGHLIGHTS = [
  "Jobs from 10+ sources in one feed",
  "Explainable match score for every role",
  "AI-drafted emails you approve before sending",
  "Track every application to the offer",
];

/* ==========================================================================
   Shared split layout for /login and /signup
   Left: form (page content)   Right: brand panel (hidden below lg)
   ========================================================================== */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* ---------- Form column ---------- */}
      <div className="relative isolate flex flex-col overflow-hidden px-4 py-8 sm:px-10">
        <div className="absolute top-0 left-0 -z-10 size-[36rem] bg-[radial-gradient(closest-side,rgb(79_70_229/0.15),transparent)]" />
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</main>
        <p className="text-center text-xs text-slate-500">
          Designed & Developed by <span className="text-gradient animate-shine font-semibold">Deepanshu Arya</span>
        </p>
      </div>

      {/* ---------- Brand panel ---------- */}
      <aside className="surface-dark relative isolate hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-center">
        <div className="bg-brand absolute inset-0 -z-10" />
        <div className="bg-grid absolute inset-0 -z-10" />
        <div className="animate-float absolute top-16 right-16 -z-10 size-64 bg-[radial-gradient(closest-side,rgb(255_255_255/0.2),transparent)]" />

        <div className="mx-auto max-w-md">
          <h2 className="text-4xl leading-tight font-extrabold text-white">
            Your AI-powered career copilot is ready for takeoff.
          </h2>
          <ul className="mt-10 space-y-4">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-3 text-indigo-50">
                <CircleCheck size={20} className="shrink-0" /> {h}
              </li>
            ))}
          </ul>

          {/* Placeholder testimonial — replace with a real one before launch */}
          <figure className="mt-12 rounded-2xl border border-white/20 bg-white/10 p-6">
            <div className="mb-3 flex gap-1 text-amber-300">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <blockquote className="text-white">
              “JobPilot turned my chaotic job hunt into a clear plan. I knew exactly where I stood with every role.”
            </blockquote>
            <figcaption className="mt-4 text-sm text-indigo-100">Priya Sharma · Frontend Developer</figcaption>
          </figure>
        </div>
      </aside>
    </div>
  );
}
