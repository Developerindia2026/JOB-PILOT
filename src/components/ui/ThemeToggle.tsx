"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { DEFAULT_THEME, getTheme, setTheme, subscribeTheme } from "@/lib/theme";

/* Sun / moon button that flips the site between dark and light.
   The visible icon is chosen in CSS from <html data-theme>, so it is correct on
   the very first paint (no hydration flicker). React state only drives the label. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => DEFAULT_THEME);
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`group relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-indigo-400/50 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none ${className}`}
    >
      {/* Moon shows in dark mode, sun in light mode; each spins in/out */}
      <Moon
        size={18}
        aria-hidden
        className="absolute transition duration-500 group-hover:-rotate-12 light:scale-0 light:rotate-90 light:opacity-0"
      />
      <Sun
        size={18}
        aria-hidden
        className="absolute scale-0 -rotate-90 text-amber-400 opacity-0 transition duration-500 group-hover:rotate-45 light:scale-100 light:rotate-0 light:opacity-100"
      />
    </button>
  );
}
