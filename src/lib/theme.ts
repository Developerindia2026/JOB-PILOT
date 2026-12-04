/* ==========================================================================
   Theme (dark / light) — single source of truth
   - The active theme lives in <html data-theme="…"> so CSS can react to it.
   - The user's choice is saved in localStorage; with no saved choice the site
     opens in the light theme.
   ========================================================================== */

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "jobpilot-theme";
export const DEFAULT_THEME: Theme = "light";

/* Runs inline in <head> before first paint so the page never flashes the wrong theme. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t="${DEFAULT_THEME}"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/* Apply a theme, save it, and cross-fade between themes where the browser supports it. */
export function setTheme(theme: Theme) {
  const apply = () => document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode / storage disabled: the theme still applies for this visit
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "startViewTransition" in document) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

/* Subscribe to theme changes (this tab via the <html> attribute, other tabs via storage). */
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY && (e.newValue === "light" || e.newValue === "dark")) {
      document.documentElement.setAttribute("data-theme", e.newValue);
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}
