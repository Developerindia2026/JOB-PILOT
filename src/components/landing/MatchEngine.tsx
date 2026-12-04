import { Info } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

// Weighted scoring breakdown — illustrates the deterministic part of the engine
const BREAKDOWN = [
  { label: "Skills compatibility", score: 82 },
  { label: "Experience", score: 90 },
  { label: "Designation", score: 95 },
  { label: "Location & work mode", score: 100 },
  { label: "Salary expectations", score: 70 },
];

const POINTS = [
  { title: "Rule-based scoring", text: "Measurable criteria like experience and salary are scored deterministically, never guessed." },
  { title: "Semantic understanding", text: "Embeddings compare the meaning of your resume with the job description, not just keywords." },
  { title: "Plain-language explanations", text: "AI explains the score and tells you exactly what would improve it." },
];

export default function MatchEngine() {
  return (
    <section className="overflow-x-clip py-20 sm:py-24">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        {/* ---------- Copy (from the left) ---------- */}
        <Reveal from="left">
          <p className="mb-4 text-xs font-semibold tracking-widest text-indigo-300 uppercase">Matching engine</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Know your fit <span className="text-gradient">before you apply</span>
          </h2>
          <p className="mt-5 text-base text-slate-400 sm:text-lg">
            Every job gets a transparent compatibility score, so you spend your energy on roles where you actually
            stand out.
          </p>

          <div className="mt-10 space-y-6">
            {POINTS.map((p, i) => (
              <div
                key={p.title}
                style={{ transitionDelay: `${400 + i * 150}ms` }}
                className="flex translate-y-4 gap-4 opacity-0 transition duration-700 group-data-visible:translate-y-0 group-data-visible:opacity-100"
              >
                <span className="bg-brand grid size-8 shrink-0 place-items-center rounded-lg text-sm font-bold">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-white">{p.title}</h3>
                  <p className="text-sm text-slate-400">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ---------- Score breakdown card (from the right, with parallax) ---------- */}
        <div className="parallax">
          <Reveal from="right" delay={150}>
            <div className="glass rounded-3xl p-5 sm:p-8">
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">Overall compatibility</p>
                  <CountUp to={86} suffix="%" className="text-5xl font-extrabold text-white" />
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-300">Strong match</span>
              </div>

              <div className="space-y-5">
                {BREAKDOWN.map((b, i) => (
                  <div key={b.label}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-300">{b.label}</span>
                      <span className="font-semibold text-white">{b.score}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      {/* Bar grows from 0 once the card is revealed */}
                      <div
                        style={{ width: `${b.score}%`, transitionDelay: `${500 + i * 150}ms` }}
                        className="bg-brand h-full origin-left scale-x-0 rounded-full transition-transform duration-1000 ease-out group-data-visible:scale-x-100"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Honest framing, as required by the product spec */}
              <p className="mt-8 flex gap-2 rounded-xl bg-white/5 p-4 text-xs text-slate-400">
                <Info size={16} className="shrink-0 text-indigo-300" />
                The score is an explainable compatibility estimate — not a prediction of whether you&apos;ll be hired.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
