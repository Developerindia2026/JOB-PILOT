/* ==========================================================================
   Pricing config — the ONLY place plan prices, limits and credit costs live.
   Every pricing UI (landing teaser, /pricing page) reads from here.
   When the backend is ready, replace these constants with data fetched from
   the subscription_plans / subscription_prices / plan_features tables.
   ========================================================================== */

export type BillingInterval = "monthly" | "yearly";
export type PlanId = "starter" | "pro" | "premium";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  audience: string;
  price: Record<BillingInterval, number>; // amount in INR, 0 = free
  aiCredits: number; // per month
  badge?: string;
  popular?: boolean;
  inherits?: string; // "Everything in X" line
  features: string[]; // highlights shown on the card
  limits?: string[]; // shown as excluded on the card
  cta: string;
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Free forever",
    audience: "For students and beginners exploring their first role.",
    price: { monthly: 0, yearly: 0 },
    aiCredits: 20,
    features: [
      "Basic job discovery & filters",
      "1 resume upload",
      "20 AI credits / month",
      "Basic resume analysis & job matching",
      "30 saved jobs",
      "10 application tracking records",
      "Basic dashboard",
    ],
    limits: ["Advanced semantic matching", "Gmail integration", "AI career assistant"],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For active job seekers",
    audience: "Everything you need to apply smarter, every week.",
    price: { monthly: 299, yearly: 1999 },
    aiCredits: 500,
    badge: "Most popular",
    popular: true,
    inherits: "Everything in Starter, plus",
    features: [
      "500 AI credits / month",
      "5 resume versions",
      "Detailed compatibility score",
      "Matched & missing skills breakdown",
      "AI cover letters & application emails",
      "Unlimited saved jobs & tracking",
      "Job alerts & follow-up reminders",
      "Application analytics",
    ],
    cta: "Upgrade to Pro",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Advanced career copilot",
    audience: "For serious seekers and experienced professionals.",
    price: { monthly: 599, yearly: 3999 },
    aiCredits: 1500,
    badge: "Advanced",
    inherits: "Everything in Pro, plus",
    features: [
      "1,500 AI credits / month",
      "Unlimited resume versions",
      "Advanced semantic job matching",
      "AI career assistant",
      "AI interview preparation",
      "Company research assistant",
      "Gmail integration & recruiter outreach",
      "Priority alerts & career analytics",
    ],
    cta: "Go Premium",
  },
];

/* ---------- Feature comparison table ----------
   true = included, false = not included, string = included with detail */
export type CellValue = boolean | string;

export const COMPARISON: { group: string; rows: { label: string; values: Record<PlanId, CellValue> }[] }[] = [
  {
    group: "Usage & limits",
    rows: [
      { label: "AI credits per month", values: { starter: "20", pro: "500", premium: "1,500" } },
      { label: "Resume versions", values: { starter: "1", pro: "5", premium: "Unlimited" } },
      { label: "Saved jobs", values: { starter: "30", pro: "Unlimited", premium: "Unlimited" } },
      { label: "Application tracking", values: { starter: "10 records", pro: "Unlimited", premium: "Unlimited" } },
    ],
  },
  {
    group: "Job discovery & matching",
    rows: [
      { label: "Multi-source job discovery", values: { starter: true, pro: true, premium: true } },
      { label: "Advanced job filters", values: { starter: false, pro: true, premium: true } },
      { label: "Compatibility score", values: { starter: "Basic", pro: "Detailed", premium: "Detailed" } },
      { label: "Matched & missing skills", values: { starter: false, pro: true, premium: true } },
      { label: "Semantic job matching", values: { starter: false, pro: false, premium: true } },
      { label: "Personalized recommendations", values: { starter: false, pro: false, premium: true } },
      { label: "Job alerts", values: { starter: false, pro: true, premium: "Priority" } },
    ],
  },
  {
    group: "AI writing & resume",
    rows: [
      { label: "Resume analysis", values: { starter: "Basic", pro: "Advanced", premium: "Advanced" } },
      { label: "Resume improvement suggestions", values: { starter: false, pro: true, premium: "AI-powered" } },
      { label: "AI cover letters", values: { starter: false, pro: true, premium: true } },
      { label: "Application email generation", values: { starter: false, pro: true, premium: true } },
      { label: "Recruiter outreach", values: { starter: false, pro: false, premium: "Advanced" } },
      { label: "Gmail integration", values: { starter: false, pro: false, premium: true } },
    ],
  },
  {
    group: "Career tools",
    rows: [
      { label: "Follow-up reminders", values: { starter: false, pro: true, premium: true } },
      { label: "Analytics", values: { starter: "Basic", pro: "Applications", premium: "Advanced career" } },
      { label: "AI career assistant", values: { starter: false, pro: false, premium: true } },
      { label: "AI interview preparation", values: { starter: false, pro: false, premium: true } },
      { label: "Company research assistant", values: { starter: false, pro: false, premium: true } },
    ],
  },
];

/* ---------- AI credit cost per operation ---------- */
export const CREDIT_COSTS = [
  { operation: "Career assistant query", credits: 1 },
  { operation: "Job compatibility analysis", credits: 2 },
  { operation: "Application email generation", credits: 2 },
  { operation: "Resume analysis", credits: 5 },
  { operation: "Cover letter generation", credits: 5 },
  { operation: "Interview preparation", credits: 5 },
  { operation: "Resume improvement", credits: 5 },
];

/* ---------- Helpers ---------- */
export const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

// Yearly plan shown as an approximate per-month amount
export const monthlyEquivalent = (plan: Plan) => Math.round(plan.price.yearly / 12);

// Amount saved per year by choosing yearly over monthly billing
export const yearlySavings = (plan: Plan) => plan.price.monthly * 12 - plan.price.yearly;

// Best savings percentage across paid plans (used on the billing toggle)
export const MAX_SAVINGS_PERCENT = Math.max(
  ...PLANS.filter((p) => p.price.monthly > 0).map((p) => Math.round((yearlySavings(p) / (p.price.monthly * 12)) * 100)),
);
