import { Coins } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { CREDIT_COSTS } from "@/config/pricing";

const RULES = [
  "Credits are deducted only when an AI operation completes successfully.",
  "Job search, filters and match calculations are free — they never use credits.",
  "Credits refresh every billing cycle. Unused monthly credits don't roll over.",
  "Your remaining balance is always visible in your dashboard.",
];

/* Explains how AI credits work and what each AI action costs */
export default function CreditInfo() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <Reveal>
        <div className="bg-brand mb-6 grid size-12 place-items-center rounded-2xl">
          <Coins size={22} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          How <span className="text-gradient">AI credits</span> work
        </h2>
        <p className="mt-4 text-slate-400">
          Credits power JobPilot&apos;s AI features. Each plan includes a monthly allowance, and you only pay for what
          the AI actually does for you.
        </p>
        <ul className="mt-8 space-y-3">
          {RULES.map((rule) => (
            <li key={rule} className="flex gap-3 text-sm text-slate-300">
              <span className="bg-brand mt-1.5 size-2 shrink-0 rounded-full" /> {rule}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={150} className="glass rounded-3xl p-2">
        <ul>
          {CREDIT_COSTS.map((item) => (
            <li key={item.operation} className="flex items-center justify-between rounded-2xl px-5 py-4 even:bg-white/[0.03]">
              <span className="text-slate-300">{item.operation}</span>
              <span className="font-semibold text-white">
                {item.credits} {item.credits === 1 ? "credit" : "credits"}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
