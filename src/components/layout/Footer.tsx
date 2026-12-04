import Link from "next/link";
import { Code, Heart } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { container } from "@/components/ui/styles";
import Reveal from "@/components/ui/Reveal";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "About JobPilot", href: "/#about" },
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign up", href: "/signup" },
      { label: "Log in", href: "/login" },
    ],
  },
  {
    // Placeholder routes — pages not built yet
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Privacy policy", href: "#" },
      { label: "Terms of service", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900/60">
      <div className={`${container} grid grid-cols-2 gap-10 py-14 sm:grid-cols-3 md:grid-cols-[1.5fr_repeat(3,1fr)] md:gap-12 md:py-16`}>
        {/* ---------- Brand ---------- */}
        <Reveal className="col-span-2 sm:col-span-3 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-slate-400">
            Your AI-powered career copilot. Discover, match, apply and track — all from one place.
          </p>
        </Reveal>

        {/* ---------- Link columns ---------- */}
        {FOOTER_COLUMNS.map((col, i) => (
          <Reveal key={col.title} delay={(i + 1) * 100}>
            <h3 className="mb-4 text-sm font-semibold text-white">{col.title}</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="border-t border-white/10">
        <div className={`${container} flex flex-col items-center gap-5 py-8`}>
          {/* Developer credit — glowing pill with an animated gradient border */}
          <div className="group/credit relative">
            <div className="absolute -inset-4 opacity-40 bg-[radial-gradient(closest-side,rgb(99_102_241/0.6),transparent)] transition duration-500 group-hover/credit:opacity-60" />
            <div className="animate-shine relative rounded-full bg-[linear-gradient(90deg,#1e7bff,#8b3cf7,#1e7bff)] bg-[length:200%_auto] p-px">
              <p className="flex items-center gap-2 rounded-full bg-ink-950 px-4 py-2 text-xs sm:gap-3 sm:px-5 sm:py-2.5 sm:text-sm">
                <span className="bg-brand hidden size-7 place-items-center rounded-full transition duration-500 group-hover/credit:rotate-12 sm:grid">
                  <Code size={14} />
                </span>
                <span className="text-slate-400">Designed & Developed by</span>
                <span className="text-gradient animate-shine font-bold tracking-wide">Deepanshu Arya</span>
                <Heart size={14} className="animate-pulse fill-rose-500 text-rose-500" />
              </p>
            </div>
          </div>

          {/* Year is static on purpose: cacheComponents forbids new Date() during prerender */}
          <p className="text-sm text-slate-500">© 2026 JobPilot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
