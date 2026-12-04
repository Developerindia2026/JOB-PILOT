"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { btnPrimary, container } from "@/components/ui/styles";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); // glass background after scrolling
  const [hidden, setHidden] = useState(false); // hide while scrolling down, show on scroll up
  const [open, setOpen] = useState(false); // mobile menu

  useEffect(() => {
    // Throttled to one read per frame; React skips re-renders when values don't change
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      if (Math.abs(y - lastY) < 6) return; // ignore tiny jitters (mobile momentum / address bar)
      setHidden(y > lastY && y > 300);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(() => {
      frame = 0;
      setScrolled(window.scrollY > 16); // correct state if the page opens mid-scroll
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color,border-color] duration-300 ${hidden && !open ? "-translate-y-full" : ""} ${
        scrolled || open ? "border-b border-white/10 bg-ink-950/95 lg:bg-ink-950/80 lg:backdrop-blur-md" : ""
      }`}
    >
      {/* Scroll progress bar (animated in globals.css) */}
      <div className="scroll-progress bg-brand absolute inset-x-0 top-0 h-0.5" />

      <nav className={`${container} flex h-16 items-center justify-between`}>
        <Logo />

        {/* ---------- Desktop links (lg+, so tablets get the roomy mobile menu) ---------- */}
        <ul className="hidden items-center gap-8 text-sm text-slate-300 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              {/* Animated underline on hover */}
              <Link
                href={link.href}
                className="relative transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-indigo-400 after:transition hover:text-white hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme switch — always visible, on every screen size */}
          <ThemeToggle />

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="px-3 py-2 text-sm font-semibold text-slate-200 hover:text-white">
              Log in
            </Link>
            <Link href="/signup" className={`${btnPrimary} px-4 py-2 text-sm`}>
              Get started free
            </Link>
          </div>

          {/* ---------- Mobile / tablet menu button ---------- */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-xl text-white transition hover:bg-white/5 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ---------- Mobile / tablet menu (links slide in one by one) ---------- */}
      {open && (
        <div className={`${container} flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto pb-6 lg:hidden`}>
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${i * 50}ms` }}
              className="animate-fade-up rounded-lg px-3 py-3 text-slate-300 hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <div style={{ animationDelay: "250ms" }} className="animate-fade-up mt-3 grid grid-cols-2 gap-3">
            <Link href="/login" className="rounded-xl border border-white/15 py-3 text-center font-semibold">
              Log in
            </Link>
            <Link href="/signup" className={`${btnPrimary} py-3`}>
              Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
