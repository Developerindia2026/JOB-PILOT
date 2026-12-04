import Image, { type StaticImageData } from "next/image";
import { Briefcase, Check, Code, Palette } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";
// Photos from Unsplash (Unsplash License — free for commercial use, no attribution required)
import softwareImg from "../../../public/images/audience/software.jpg";
import designImg from "../../../public/images/audience/design.jpg";
import businessImg from "../../../public/images/audience/business.jpg";

/* ==========================================================================
   "Built for you" — one row per audience, alternating sides:
   content | photo, then photo | content, …  (stacked on mobile).
   ========================================================================== */

type Group = {
  icon: typeof Code;
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  roles: string[];
  image: StaticImageData;
  alt: string;
  badge: { value: string; title: string; detail: string };
};

const GROUPS: Group[] = [
  {
    icon: Code,
    eyebrow: "For developers & engineers",
    title: "Software & IT",
    text: "Get matched on your actual tech stack, not just keywords. See which skills a role needs and which ones you already have.",
    points: ["Matched on your stack and experience", "Missing skills shown for every role", "Remote, hybrid and on-site roles"],
    roles: ["Frontend", "Backend", "Full Stack", "MERN", "Python", "Java", "DevOps", "AI Engineer", "Data Analyst"],
    image: softwareImg,
    alt: "Software developer writing code across multiple monitors",
    badge: { value: "92%", title: "Frontend Engineer", detail: "React · TypeScript · Node.js" },
  },
  {
    icon: Palette,
    eyebrow: "For designers & creators",
    title: "Design & Creative",
    text: "Find product teams, studios and agencies that value your craft, and send applications that feel personal.",
    points: ["Matched on your tools and design experience", "Cover letters tailored to each team", "Every portfolio review tracked"],
    roles: ["UI/UX Designer", "Product Designer", "Graphic Designer", "Video Editor", "Motion Designer"],
    image: designImg,
    alt: "Designer sketching app wireframes next to a laptop",
    badge: { value: "89%", title: "Product Designer", detail: "Figma · Prototyping · UX" },
  },
  {
    icon: Briefcase,
    eyebrow: "For business professionals",
    title: "Business & Management",
    text: "From analytics to sales, JobPilot surfaces roles that fit your domain, designation and salary goals.",
    points: ["Matched on domain, designation and salary", "Professional emails drafted in seconds", "AI interview preparation"],
    roles: ["Business Analyst", "Digital Marketer", "Sales", "HR", "Project Manager", "Operations"],
    image: businessImg,
    alt: "Business team in a meeting around a conference table",
    badge: { value: "88%", title: "Business Analyst", detail: "Strategy · Analytics · Bengaluru" },
  },
];

export default function Audience() {
  return (
    <section className="overflow-x-clip py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Built for you"
          title={
            <>
              Whatever you do, <span className="text-gradient">we&apos;ve got your back</span>
            </>
          }
          subtitle="From freshers landing their first role to professionals making their next move."
        />

        <div className="space-y-16 sm:space-y-20 lg:space-y-28">
          {GROUPS.map(({ icon: Icon, eyebrow, title, text, points, roles, image, alt, badge }, i) => {
            const flip = i % 2 === 1; // odd rows: photo on the left
            return (
              <div key={title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
                {/* ---------- Content ---------- */}
                <Reveal from={flip ? "right" : "left"} className={flip ? "lg:order-2" : ""}>
                  <div className="mx-auto max-w-xl lg:mx-0">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="bg-brand grid size-11 place-items-center rounded-xl shadow-lg shadow-indigo-600/30">
                        <Icon size={20} />
                      </span>
                      <span className="text-xs font-semibold tracking-widest text-indigo-300 uppercase">{eyebrow}</span>
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-400">{text}</p>

                    <ul className="mt-6 space-y-3">
                      {points.map((p, j) => (
                        <li
                          key={p}
                          style={{ transitionDelay: `${300 + j * 100}ms` }}
                          className="flex translate-y-2 items-center gap-3 text-sm text-slate-300 opacity-0 transition duration-500 group-data-visible:translate-y-0 group-data-visible:opacity-100 sm:text-base"
                        >
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                            <Check size={14} strokeWidth={3} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>

                    {/* Role chips pop in one by one */}
                    <div className="mt-7 flex flex-wrap gap-2">
                      {roles.map((r, j) => (
                        <span
                          key={r}
                          style={{ transitionDelay: `${600 + j * 50}ms` }}
                          className="scale-75 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 opacity-0 transition duration-500 group-data-visible:scale-100 group-data-visible:opacity-100 sm:text-sm"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>

                {/* ---------- Photo ---------- */}
                <Reveal from={flip ? "left" : "right"} delay={150} className={flip ? "lg:order-1" : ""}>
                  <div className={`relative mx-auto max-w-xl pb-8 sm:pb-10 ${flip ? "sm:pl-10" : "sm:pr-10"}`}>
                    <div className="absolute -inset-4 -z-10 bg-[radial-gradient(closest-side,rgb(79_70_229/0.3),transparent)]" />

                    {/* Photo slowly zooms out as it enters */}
                    <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-indigo-950/25">
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 90vw"
                        className="scale-110 object-cover transition-transform duration-[1600ms] ease-out group-data-visible:scale-100"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent" />
                    </div>

                    {/* Floating match card */}
                    <div
                      style={{ transitionDelay: "800ms" }}
                      className={`absolute bottom-0 flex scale-90 items-center gap-3 rounded-2xl border border-white/10 bg-ink-900 px-4 py-3 opacity-0 shadow-xl transition duration-700 group-data-visible:scale-100 group-data-visible:opacity-100 ${
                        flip ? "right-4 sm:right-auto sm:left-0" : "left-4 sm:left-auto sm:right-0"
                      }`}
                    >
                      <span className="animate-float flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/15 text-sm font-bold text-emerald-400">
                          {badge.value}
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-white">{badge.title}</span>
                          <span className="block text-xs text-slate-400">{badge.detail}</span>
                        </span>
                      </span>
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
