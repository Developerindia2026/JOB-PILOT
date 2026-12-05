"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  BellRing,
  Bot,
  ChartColumn,
  Coins,
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Radar,
  Search,
  Settings,
  SquareKanban,
  User,
  X,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";

// No data source yet: filled in once the account is loaded from the database
const USER = {
  name: "",
  initials: "",
  email: "",
  designation: "",
  credits: { available: 0, monthly: 0, resetsIn: "—" },
};
const NOTIFICATIONS: { id: string; title: string; time: string; unread: boolean }[] = [];

/* ---------- Sidebar navigation (one entry per product module) ---------- */
const NAV_GROUPS = [
  {
    title: "Job search",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Job discovery", href: "/dashboard/jobs", icon: Radar },
      { label: "Applications", href: "/dashboard/applications", icon: SquareKanban },
    ],
  },
  {
    title: "AI tools",
    items: [
      { label: "Resumes", href: "/dashboard/resumes", icon: FileText },
      { label: "AI emails", href: "/dashboard/emails", icon: Mail },
      { label: "AI assistant", href: "/dashboard/assistant", icon: Bot },
    ],
  },
  {
    title: "Insights",
    items: [
      { label: "Alerts & reminders", href: "/dashboard/alerts", icon: BellRing },
      { label: "Analytics", href: "/dashboard/analytics", icon: ChartColumn },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Profile", href: "/dashboard/profile", icon: User },
      { label: "Billing & credits", href: "/dashboard/billing", icon: CreditCard },
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

/* ==========================================================================
   Dashboard shell: fixed sidebar (drawer on mobile) + sticky top bar
   ========================================================================== */
export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false); // mobile drawer
  const [menu, setMenu] = useState<"notifications" | "account" | null>(null); // top-bar dropdowns

  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));
  const creditPercent = USER.credits.monthly > 0 ? (USER.credits.available / USER.credits.monthly) * 100 : 0;

  return (
    <div className="min-h-dvh lg:pl-64">
      {/* ---------- Mobile overlay ---------- */}
      {navOpen && <div onClick={() => setNavOpen(false)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" />}

      {/* ---------- Sidebar ---------- */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-ink-900 transition-transform duration-300 lg:translate-x-0 ${
          navOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <button onClick={() => setNavOpen(false)} aria-label="Close menu" className="p-1 text-slate-400 lg:hidden">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">{group.title}</p>
              <ul className="space-y-1">
                {group.items.map(({ label, href, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setNavOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive(href) ? "bg-brand text-white shadow-lg shadow-indigo-600/20" : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon size={18} /> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* AI credit meter */}
        <Link href="/dashboard/billing" className="m-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-indigo-400/40">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-slate-300">
              <Coins size={16} className="text-amber-300" /> AI credits
            </span>
            <span className="font-semibold text-white">
              {USER.credits.available}/{USER.credits.monthly}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="bg-brand h-full rounded-full" style={{ width: `${creditPercent}%` }} />
          </div>
          <p className="mt-2 text-xs text-slate-500">Resets in {USER.credits.resetsIn}</p>
        </Link>
      </aside>

      {/* ---------- Main column ---------- */}
      <div className="flex min-h-dvh flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/10 bg-ink-950/95 px-4 lg:bg-ink-950/80 lg:backdrop-blur-md sm:px-6 lg:px-8">
          <button onClick={() => setNavOpen(true)} aria-label="Open menu" className="-ml-1 p-1 text-slate-300 lg:hidden">
            <Menu size={22} />
          </button>

          {/* Global search */}
          <label className="relative hidden max-w-md flex-1 sm:block">
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              placeholder="Search jobs, companies, applications…"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-400"
            />
          </label>

          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setMenu(menu === "notifications" ? null : "notifications")}
                aria-label="Notifications"
                aria-expanded={menu === "notifications"}
                className="relative grid size-10 place-items-center rounded-xl text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <Bell size={20} />
                {NOTIFICATIONS.some((n) => n.unread) && (
                  <span className="absolute top-2 right-2 size-2 rounded-full bg-rose-400 ring-2 ring-ink-950" />
                )}
              </button>
              {menu === "notifications" && (
                <div className="animate-fade-up absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-ink-900 p-2 shadow-2xl">
                  <p className="px-3 py-2 text-sm font-semibold text-white">Notifications</p>
                  {NOTIFICATIONS.length === 0 && <p className="px-3 py-2 text-sm text-slate-400">You&apos;re all caught up.</p>}
                  {NOTIFICATIONS.map((n) => (
                    <div key={n.id} className="flex gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5">
                      <span className={`mt-1.5 size-2 shrink-0 rounded-full ${n.unread ? "bg-indigo-400" : "bg-transparent"}`} />
                      <div>
                        <p className="text-sm text-slate-200">{n.title}</p>
                        <p className="text-xs text-slate-500">{n.time}</p>
                      </div>
                    </div>
                  ))}
                  <Link
                    href="/dashboard/alerts"
                    onClick={() => setMenu(null)}
                    className="mt-1 block rounded-xl px-3 py-2 text-center text-sm font-medium text-indigo-300 hover:bg-white/5"
                  >
                    View all alerts
                  </Link>
                </div>
              )}
            </div>

            {/* Account menu */}
            <div className="relative">
              <button
                onClick={() => setMenu(menu === "account" ? null : "account")}
                aria-expanded={menu === "account"}
                className="flex items-center gap-3 rounded-xl p-1 pr-2 transition hover:bg-white/5"
              >
                <span className="bg-brand grid size-8 place-items-center rounded-full text-xs font-bold">{USER.initials}</span>
                <span className="hidden text-left md:block">
                  <span className="block text-sm font-semibold text-white">{USER.name}</span>
                  <span className="block text-xs text-slate-400">{USER.designation}</span>
                </span>
              </button>
              {menu === "account" && (
                <div className="animate-fade-up absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-ink-900 p-2 shadow-2xl">
                  <p className="truncate px-3 py-2 text-xs text-slate-400">{USER.email}</p>
                  {[
                    { label: "Profile", href: "/dashboard/profile", icon: User },
                    { label: "Billing & credits", href: "/dashboard/billing", icon: CreditCard },
                    { label: "Settings", href: "/dashboard/settings", icon: Settings },
                  ].map(({ label, href, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMenu(null)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                    >
                      <Icon size={16} /> {label}
                    </Link>
                  ))}
                  {/* TODO: call sign-out endpoint before redirecting */}
                  <Link href="/login" className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10">
                    <LogOut size={16} /> Log out
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Close dropdowns when clicking anywhere in the page */}
        <main onClick={() => setMenu(null)} className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
