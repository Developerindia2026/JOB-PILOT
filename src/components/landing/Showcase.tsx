import { Bot, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

// Mock pipeline for the tracker preview
const PIPELINE = [
  { stage: "Saved", color: "bg-slate-400", jobs: ["Frontend Dev · Swiggy", "React Dev · Zoho"] },
  { stage: "Applied", color: "bg-brand-blue", jobs: ["SDE I · Razorpay", "MERN Dev · Groww"] },
  { stage: "Interview", color: "bg-brand-violet", jobs: ["Full Stack · CRED"] },
  { stage: "Offer", color: "bg-emerald-400", jobs: ["Frontend · Meesho"] },
];

const PROMPTS = ["Find remote backend jobs", "Compare my resume with this job", "Prepare interview questions"];

// Shared "appear when the parent Reveal becomes visible" classes
const appear = "translate-y-4 opacity-0 transition duration-700 group-data-visible:translate-y-0 group-data-visible:opacity-100";

export default function Showcase() {
  return (
    <section className="py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Inside JobPilot"
          title={
            <>
              Your copilot for <span className="text-gradient">every step</span>
            </>
          }
          subtitle="Chat with an assistant that can search, match and draft for you — and watch every application move forward."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* ---------- AI assistant chat: messages appear like a live conversation ---------- */}
          <Reveal from="left" className="lg:col-span-2">
            <div className="glass flex h-full flex-col rounded-3xl p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="bg-brand grid size-10 place-items-center rounded-xl">
                  <Bot size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Career Assistant</p>
                  <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> Online
                  </p>
                </div>
              </div>

              <div className="flex-1 space-y-4 text-sm">
                <p style={{ transitionDelay: "400ms" }} className={`${appear} bg-brand ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm px-4 py-3`}>
                  Find 10 remote React jobs that match my profile
                </p>
                <p style={{ transitionDelay: "1300ms" }} className={`${appear} w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/5 px-4 py-3 text-slate-300`}>
                  Found 12 remote React roles. Your top match is <b className="text-white">Frontend Engineer at Postman</b>{" "}
                  (91%). You&apos;re missing <b className="text-white">GraphQL</b> for 3 of them — want me to draft an
                  application email for the top one?
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {PROMPTS.map((p, i) => (
                  <span
                    key={p}
                    style={{ transitionDelay: `${1900 + i * 120}ms` }}
                    className={`${appear} flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300`}
                  >
                    <Sparkles size={12} className="text-violet-300" /> {p}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ---------- Application tracker: cards pop in column by column ---------- */}
          <Reveal from="right" delay={150} className="lg:col-span-3">
            <div className="glass h-full rounded-3xl p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <p className="font-semibold text-white">Application tracker</p>
                <p className="text-xs text-slate-400">6 active · 1 offer</p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {PIPELINE.map((col, c) => (
                  <div key={col.stage}>
                    <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-400">
                      <span className={`size-2 rounded-full ${col.color}`} /> {col.stage}
                    </p>
                    <div className="space-y-3">
                      {col.jobs.map((job, j) => (
                        <div
                          key={job}
                          style={{ transitionDelay: `${500 + c * 200 + j * 100}ms` }}
                          className={`${appear} rounded-xl border border-white/10 bg-ink-800 p-3 text-xs text-slate-300`}
                        >
                          {job}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
