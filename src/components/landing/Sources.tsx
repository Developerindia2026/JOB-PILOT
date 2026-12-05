import { Building2 } from "lucide-react";
import { container } from "@/components/ui/styles";
import Reveal from "@/components/ui/Reveal";

/* Job platforms JobPilot aggregates from (via permitted APIs / public feeds).
   Each gets a monogram tile in its brand colour — not the official logo.
   To use real logos, drop the SVGs in /public and swap the tile for an <Image>. */
const SOURCES: { name: string; mark?: string; color: string }[] = [
  { name: "LinkedIn", mark: "in", color: "#0a66c2" },
  { name: "Indeed", mark: "i", color: "#2557a7" },
  { name: "Naukri", mark: "N", color: "#4a90e2" },
  { name: "Glassdoor", mark: "G", color: "#0caa41" },
  { name: "Wellfound", mark: "W", color: "#ec4899" },
  { name: "Internshala", mark: "IS", color: "#008bdc" },
  { name: "Remote OK", mark: "R", color: "#ff4742" },
  { name: "Arbeitnow", mark: "A", color: "#7c3aed" },
  { name: "Career pages", color: "#f59e0b" }, // generic: building icon instead of a monogram
];

export default function Sources() {
  return (
    <Reveal>
      <section className="border-y border-white/5 py-10">
        <p className={`${container} mb-8 text-center text-sm text-slate-500`}>One search across the platforms you already use</p>

        {/* Infinite marquee: list repeated 4× (wider than ultra-wide screens) and shifted by -50% */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max">
            {[...SOURCES, ...SOURCES, ...SOURCES, ...SOURCES].map(({ name, mark, color }, i) => (
              <span
                key={i}
                aria-hidden={i >= SOURCES.length}
                className="group/src mr-10 flex items-center gap-3 text-xl font-bold whitespace-nowrap text-slate-500 transition hover:text-white sm:mr-16 sm:text-2xl"
              >
                <span
                  style={{ backgroundColor: color }}
                  className="grid size-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold tracking-tight text-[#fff] shadow-md transition duration-300 group-hover/src:scale-110 sm:size-10"
                >
                  {mark ?? <Building2 size={18} />}
                </span>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
