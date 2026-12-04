import Reveal from "./Reveal";

/* Consistent eyebrow + title + subtitle block used at the top of every section.
   Eyebrow, title and subtitle reveal one after another.
   `compact` tightens the spacing for sections that must fit on one screen. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  compact = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  compact?: boolean;
}) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${compact ? "mb-8 sm:mb-10" : "mb-12 sm:mb-14"}`}>
      <Reveal from="scale">
        <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-widest text-indigo-300 uppercase">
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p className={`${compact ? "mt-3" : "mt-5"} text-base text-slate-400 sm:text-lg`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
