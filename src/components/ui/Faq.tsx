"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import Reveal from "./Reveal";
import { btnPrimary } from "./styles";

type FaqItem = { q: string; a: string };

/* ==========================================================================
   FAQ block: heading + help card on the left (sticky on desktop),
   accordion on the right. Only one answer is open at a time.
   ========================================================================== */
export default function Faq({
  items,
  eyebrow = "FAQ",
  title,
  subtitle,
}: {
  items: FaqItem[];
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  const [open, setOpen] = useState<number | null>(0); // first answer open by default
  const baseId = useId();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      {/* ---------- Left: heading + help card ---------- */}
      <div className="lg:col-span-5">
        <div className="text-center lg:sticky lg:top-28 lg:text-left">
          <Reveal from="left">
            <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-widest text-indigo-300 uppercase">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">{title}</h2>
            {subtitle && <p className="mt-4 text-base text-slate-400 sm:text-lg">{subtitle}</p>}
          </Reveal>

          <Reveal from="left" delay={150} className="mt-8 hidden lg:block">
            <div className="glass rounded-3xl p-6">
              <span className="bg-brand mb-4 grid size-11 place-items-center rounded-xl shadow-lg shadow-indigo-600/30">
                <MessageCircleQuestion size={20} />
              </span>
              <p className="font-bold text-white">Still have questions?</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Create a free account and ask the AI assistant anything about your job search.
              </p>
              <Link href="/signup" className={`${btnPrimary} group/cta mt-5 px-5 py-2.5 text-sm`}>
                Get started free <ArrowRight size={16} className="transition group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ---------- Right: accordion ---------- */}
      <div className="space-y-3 lg:col-span-7">
        {items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-panel-${i}`;
          const buttonId = `${baseId}-button-${i}`;

          return (
            <Reveal key={item.q} from="right" delay={i * 70}>
              <div
                className={`glass rounded-2xl transition duration-300 ${
                  isOpen ? "border-indigo-400/40 shadow-lg shadow-indigo-600/10" : "hover:border-white/20"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold transition duration-300 ${
                        isOpen ? "bg-brand text-white" : "bg-white/5 text-slate-400"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-semibold text-white">{item.q}</span>
                    <Plus
                      size={18}
                      className={`shrink-0 transition duration-300 ${isOpen ? "rotate-45 text-indigo-300" : "text-slate-400"}`}
                    />
                  </button>
                </h3>

                {/* Smooth height animation via grid rows 0fr → 1fr */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-5 pb-5 leading-relaxed text-slate-400 transition duration-300 sm:pr-6 sm:pb-6 sm:pl-[4.5rem] ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
