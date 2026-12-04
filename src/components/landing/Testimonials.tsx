import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";
import Reveal from "@/components/ui/Reveal";

// PLACEHOLDER content — replace with real user testimonials before launch
const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Frontend Developer",
    quote:
      "I stopped juggling five job sites. The missing-skills view told me to learn Redis — two weeks later I cleared the interview that asked for it.",
  },
  {
    name: "Rahul Verma",
    role: "Full Stack Developer",
    quote: "The email drafts sound like me, not a robot. I review, tweak a line and send. Applying went from an hour to ten minutes.",
  },
  {
    name: "Ananya Iyer",
    role: "Product Designer",
    quote: "Finally a tracker that isn't a spreadsheet. Follow-up reminders alone got me two callbacks I would have missed.",
  },
  {
    name: "Karan Mehta",
    role: "Data Analyst · Fresher",
    quote: "As a fresher I had no idea which jobs I actually qualified for. The match score gave me clarity and confidence.",
  },
  {
    name: "Sneha Reddy",
    role: "Digital Marketer",
    quote: "The career assistant prepared interview questions tailored to the company. It felt like having a mentor on call.",
  },
  {
    name: "Arjun Nair",
    role: "DevOps Engineer",
    quote: "Every job shows where it came from and when it was last verified. No more applying to listings that closed months ago.",
  },
];

// Two rows scrolling in opposite directions
const ROWS = [
  { items: TESTIMONIALS.slice(0, 3), animation: "animate-marquee" },
  { items: TESTIMONIALS.slice(3), animation: "animate-marquee-reverse" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Loved by job seekers <span className="text-gradient">across India</span>
            </>
          }
        />
      </div>

      {/* Edge-faded infinite marquees (always moving); the block fades up on scroll */}
      <Reveal delay={150}>
        <div className="space-y-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          {ROWS.map((row) => (
            <div key={row.animation} className="overflow-hidden">
              <div className={`${row.animation} flex w-max`}>
                {/* Repeated 4× so the row is wider than any screen and the -50% shift loops seamlessly */}
                {[...row.items, ...row.items, ...row.items, ...row.items].map((t, i) => (
                  <figure
                    key={i}
                    aria-hidden={i >= row.items.length}
                    className="glass mr-6 w-[80vw] max-w-sm shrink-0 rounded-3xl p-6 transition hover:border-indigo-400/40 sm:p-7"
                  >
                    <div className="mb-4 flex gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <blockquote className="text-sm leading-relaxed text-slate-300 sm:text-base">“{t.quote}”</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      {/* Initials avatar */}
                      <span className="bg-brand grid size-10 place-items-center rounded-full text-sm font-bold">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <span>
                        <span className="block font-semibold text-white">{t.name}</span>
                        <span className="text-sm text-slate-400">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
