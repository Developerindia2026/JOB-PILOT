import { container } from "@/components/ui/styles";
import Reveal from "@/components/ui/Reveal";

// Job platforms JobPilot aggregates from (via permitted APIs / public feeds)
const SOURCES = ["LinkedIn", "Indeed", "Naukri", "Glassdoor", "Wellfound", "Internshala", "Remote OK", "Arbeitnow", "Career pages"];

export default function Sources() {
  return (
    <Reveal>
      <section className="border-y border-white/5 py-10">
        <p className={`${container} mb-8 text-center text-sm text-slate-500`}>One search across the platforms you already use</p>

        {/* Infinite marquee: list repeated 4× (wider than ultra-wide screens) and shifted by -50% */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max">
            {[...SOURCES, ...SOURCES, ...SOURCES, ...SOURCES].map((name, i) => (
              <span
                key={i}
                aria-hidden={i >= SOURCES.length}
                className="mr-10 text-xl font-bold whitespace-nowrap sm:mr-16 sm:text-2xl text-slate-500 transition hover:text-white"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
