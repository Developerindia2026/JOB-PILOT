import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PricingPlans from "@/components/pricing/PricingPlans";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";
import Reveal from "@/components/ui/Reveal";

/* Landing-page pricing: same toggle + plan cards as /pricing (single source: config/pricing.ts) */
export default function PricingTeaser() {
  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Start free. <span className="text-gradient">Upgrade when you&apos;re ready.</span>
            </>
          }
          subtitle="Simple plans in rupees. No hidden fees, cancel anytime."
        />

        <PricingPlans />

        <Reveal className="mt-12 text-center">
          <Link href="/pricing" className="group/link inline-flex items-center gap-2 font-semibold text-indigo-300 hover:text-white">
            Compare all features <ArrowRight size={18} className="transition group-hover/link:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
