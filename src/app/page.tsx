import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import Sources from "@/components/landing/Sources";
import About from "@/components/landing/About";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import MatchEngine from "@/components/landing/MatchEngine";
import Showcase from "@/components/landing/Showcase";
import Audience from "@/components/landing/Audience";
import Testimonials from "@/components/landing/Testimonials";
import Trust from "@/components/landing/Trust";
import PricingTeaser from "@/components/landing/PricingTeaser";
import Cta from "@/components/landing/Cta";
import Contact from "@/components/landing/Contact";
import Faq from "@/components/ui/Faq";
import { container } from "@/components/ui/styles";
import { PLANS } from "@/config/pricing";

const FAQS = [
  {
    q: "What does JobPilot do?",
    a: "It brings job listings from multiple platforms into one feed, compares each job with your resume, explains your matched and missing skills, drafts application emails and cover letters, and tracks every application until you get an offer.",
  },
  {
    q: "Who is JobPilot for?",
    a: "Anyone looking for their next role — students and freshers finding a first job, and professionals making a career move across tech, design, marketing, sales, HR and management.",
  },
  {
    q: "How is it different from a job board?",
    a: "Job boards list jobs. JobPilot works for you across all of them — it ranks roles by real compatibility, explains every score, and keeps your entire job search in one dashboard.",
  },
  {
    q: "Where do the jobs come from?",
    a: "JobPilot aggregates jobs from supported sources such as LinkedIn, Indeed, Naukri, Wellfound, Internshala, Remote OK and company career pages — using official APIs, partner integrations and permitted public feeds. Every job shows its original source.",
  },
  {
    q: "What does the match score mean?",
    a: "It's an explainable compatibility estimate based on your skills, experience, designation, location, salary and preferences. It shows what matches, what's missing and how to improve — it is not a prediction of getting hired.",
  },
  {
    q: "Will JobPilot send emails on my behalf automatically?",
    a: "Never without your approval. JobPilot drafts the email, you review and edit it, and it's only sent when you explicitly approve it from your connected account.",
  },
  {
    q: "Is my resume safe?",
    a: "Yes. Files are stored privately and AI improvements are saved as new versions, so your original resume is never overwritten. You can export or delete your data at any time.",
  },
  {
    q: "Is JobPilot free?",
    a: "Yes — the Starter plan is free forever. Upgrade to Pro or Premium for more AI credits, unlimited tracking and advanced tools.",
  },
];

/* ---------- SEO: structured data (product + FAQ) for search engines ---------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "JobPilot",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "AI-powered job search and application tracking platform that aggregates jobs from multiple sources, scores your compatibility, drafts application emails and tracks every application.",
      offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: p.price.monthly, priceCurrency: "INR" })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

/* ==========================================================================
   Landing page — sections in scroll order
   ========================================================================== */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // `<` escaped to prevent XSS, as recommended in the Next.js JSON-LD guide
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* `icon-fx`: lightweight CSS icon motion (draw-in on reveal + hover micro-interactions) — see globals.css */}
      <div className="icon-fx">
        <Navbar />
        <main className="overflow-x-clip">
          <Hero />
          <Sources />
          <About />
          <Features />
          <HowItWorks />
          <MatchEngine />
          <Showcase />
          <Audience />
          <Testimonials />
          <Trust />
          <PricingTeaser />

          {/* ---------- FAQ ---------- */}
          <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
            <div className={container}>
              <Faq
                items={FAQS}
                title={
                  <>
                    Questions? <span className="text-gradient">We&apos;ve got answers.</span>
                  </>
                }
                subtitle="Everything you need to know about JobPilot, from where jobs come from to how your data is protected."
              />
            </div>
          </section>

          <Cta />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
