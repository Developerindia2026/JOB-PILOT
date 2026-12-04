import { BellRing, Bot, ChartColumn, FileText, Mail, Radar, SquareKanban, Target } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

// One card per product module. `wide` cards span two columns on large screens (bento layout).
const FEATURES = [
  {
    icon: Radar,
    title: "Multi-source job discovery",
    text: "Jobs from LinkedIn, Indeed, Naukri, Wellfound, career pages and more — normalised, de-duplicated and checked for freshness.",
    wide: true,
  },
  {
    icon: Target,
    title: "Explainable job matching",
    text: "A compatibility score built from skills, experience, location and salary — with the reasons behind it.",
  },
  {
    icon: FileText,
    title: "Resume intelligence",
    text: "Upload PDF or DOCX. We extract your skills and experience and suggest ATS-friendly improvements. Your original is never overwritten.",
  },
  {
    icon: Mail,
    title: "AI emails & cover letters",
    text: "Personalised application emails, recruiter outreach and cover letters in formal or friendly tones.",
  },
  {
    icon: SquareKanban,
    title: "Application tracker",
    text: "Every application from Saved to Offer, with timelines, notes, recruiter contacts and interview dates.",
    wide: true,
  },
  {
    icon: Bot,
    title: "AI career assistant",
    text: "Ask in plain English: “Find remote backend jobs” or “Prepare interview questions for this role.”",
  },
  {
    icon: BellRing,
    title: "Alerts & automation",
    text: "Daily matching jobs, closing-date warnings, follow-up and interview reminders — on your schedule.",
    wide: true,
  },
  {
    icon: ChartColumn,
    title: "Search analytics",
    text: "Response rates, interview conversion and in-demand skills — calculated from your real activity.",
    wide: true,
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Everything your job search needs, <span className="text-gradient">in one cockpit</span>
            </>
          }
          subtitle="Eight connected tools that take you from discovering a role to accepting the offer."
        />

        <div className="grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text, wide }, i) => (
            <Reveal key={title} from="scale" delay={(i % 4) * 100} className={wide ? "sm:col-span-2" : ""}>
              <article className="glass group/card relative h-full overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1.5 hover:border-indigo-400/40 sm:p-7">
                {/* Hover glow */}
                <div className="absolute -top-28 -right-28 size-64 opacity-0 bg-[radial-gradient(closest-side,rgb(124_92_255/0.6),transparent)] transition duration-500 group-hover/card:opacity-30" />
                <div className="bg-brand mb-5 grid size-12 place-items-center rounded-2xl shadow-lg shadow-indigo-600/30 transition duration-500 group-hover/card:scale-110 group-hover/card:rotate-6">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
