import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

/* Closing call-to-action. Text is configurable so /pricing can reuse it. */
export default function Cta({
  title = "Ready to take control of your job search?",
  subtitle = "Join JobPilot for free and let your copilot do the busywork.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className={container}>
        <Reveal from="scale" className="surface-dark relative isolate overflow-hidden rounded-[2rem] border border-white/10 px-5 py-14 text-center sm:px-16 sm:py-16">
          {/* Layered brand background with drifting light blobs */}
          <div className="bg-brand absolute inset-0 -z-10 opacity-90" />
          <div className="bg-grid absolute inset-0 -z-10" />
          <div className="animate-glow absolute -top-32 -left-32 -z-10 size-96 bg-[radial-gradient(closest-side,rgb(56_189_248/0.4),transparent)]" />
          <div style={{ animationDelay: "4s" }} className="animate-glow absolute -right-32 -bottom-32 -z-10 size-96 bg-[radial-gradient(closest-side,rgb(217_70_239/0.4),transparent)]" />

          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-indigo-100 sm:text-lg">{subtitle}</p>
          <Link
            href="/signup"
            className="group/cta mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-2xl"
          >
            Create your free account <ArrowRight size={18} className="transition group-hover/cta:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
