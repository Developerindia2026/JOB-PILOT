import type { Metadata } from "next";
import Link from "next/link";
import { Settings } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingPlans from "@/components/pricing/PricingPlans";
import ComparisonTable from "@/components/pricing/ComparisonTable";
import CreditInfo from "@/components/pricing/CreditInfo";
import Cta from "@/components/landing/Cta";
import Faq from "@/components/ui/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple plans for every job seeker. Start free, upgrade to Pro or Premium when you're ready.",
};

const PRICING_FAQS = [
  {
    q: "Can I switch plans later?",
    a: "Yes. You can upgrade, downgrade or cancel at any time from your subscription settings. Upgrades take effect immediately; downgrades and cancellations apply at the end of your current billing period.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Payments are processed securely by Cashfree Payments — UPI, debit and credit cards, net banking and popular wallets are supported.",
  },
  {
    q: "What happens if I run out of AI credits?",
    a: "Non-AI features like job search, filters and tracking keep working. AI actions pause until your credits refresh next cycle, or you can upgrade for a bigger allowance.",
  },
  {
    q: "When is my subscription activated?",
    a: "Only after your payment is verified by our payment provider. If a payment is pending or fails, you'll see its status in your billing history and won't be charged twice.",
  },
  {
    q: "Is the Starter plan really free?",
    a: "Yes — free forever, no card required. It includes job discovery, basic matching, 1 resume and 20 AI credits every month.",
  },
];

/* ==========================================================================
   Pricing page
   ========================================================================== */
export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        {/* ---------- Hero + plans ---------- */}
        <section className="relative pt-36 pb-24">
          <div className="bg-grid absolute inset-0 -z-10" />
          <div className="absolute -top-40 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(79_70_229/0.25),transparent)]" />

          <div className={container}>
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h1 className="animate-fade-up text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Invest in your <span className="text-gradient">next career move.</span>
              </h1>
              <p style={{ animationDelay: "120ms" }} className="animate-fade-up mt-6 text-lg text-slate-400">
                Find better opportunities. Apply smarter. Get closer to your dream job.
              </p>
            </div>

            <PricingPlans />

            {/* Subscription management entry point (dashboard not built yet → login) */}
            <p className="mt-12 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-400">
              Already subscribed?
              <Link href="/login" className="inline-flex items-center gap-1 font-semibold text-indigo-300 hover:text-white">
                <Settings size={15} /> Manage your subscription
              </Link>
            </p>
          </div>
        </section>

        {/* ---------- Feature comparison ---------- */}
        <section className="py-24">
          <div className={container}>
            <SectionHeading eyebrow="Compare plans" title="Every feature, side by side" />
            <ComparisonTable />
          </div>
        </section>

        {/* ---------- AI credits ---------- */}
        <section className="py-24">
          <div className={container}>
            <CreditInfo />
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="py-24">
          <div className={container}>
            <Faq
              items={PRICING_FAQS}
              title={
                <>
                  Billing questions, <span className="text-gradient">answered</span>
                </>
              }
              subtitle="Plans, credits, upgrades and cancellations, explained simply."
            />
          </div>
        </section>

        <Cta title="Your next role is closer than you think." subtitle="Start free today. Upgrade only when JobPilot is working for you." />
      </main>
      <Footer />
    </>
  );
}
