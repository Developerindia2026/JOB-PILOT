'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

// Must match the key used by the inline script in app/layout.tsx
const THEME_STORAGE_KEY = 'jobpilot-theme';
const DEFAULT_THEME: Theme = 'light';

function getTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

/* Apply a theme, save it, and cross-fade between themes where the browser supports it. */
function setTheme(theme: Theme) {
  const apply = () => document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode / storage disabled: the theme still applies for this visit
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'startViewTransition' in document) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

/* Subscribe to theme changes (this tab via the <html> attribute, other tabs via storage). */
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
      document.documentElement.setAttribute('data-theme', e.newValue);
    }
  };
  window.addEventListener('storage', onStorage);

  return () => {
    observer.disconnect();
    window.removeEventListener('storage', onStorage);
  };
}

/* Sun / moon button that flips the site between dark and light.
   The visible icon is chosen in CSS from <html data-theme>, so it is correct on
   the very first paint (no hydration flicker). React state only drives the label. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => DEFAULT_THEME);
  const next = theme === 'dark' ? 'light' : 'dark';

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
