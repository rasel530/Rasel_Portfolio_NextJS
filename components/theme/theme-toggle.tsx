"use client";

import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
/** Internal event so the DOM stays the single source of truth. */
const THEME_EVENT = "portfolio:themechange";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  // Keeps other tabs of the site in sync for free.
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

/** The `data-theme` attribute on <html> is authoritative. */
function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

/** Must match what the server rendered so hydration agrees. */
function getServerSnapshot(): Theme {
  return "dark";
}

function applyTheme(next: Theme) {
  document.documentElement.setAttribute("data-theme", next);
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Persisting is best-effort; the theme still applies for this session.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

/**
 * Dark/light theme control.
 *
 * `useSyncExternalStore` reads the theme from the DOM rather than mirroring it
 * in component state. That is what makes this correct: the inline script in the
 * root layout has already set `data-theme` before React hydrates, so a
 * `useState` initialiser would either mismatch hydration or need a setState
 * inside an effect (a cascading render). Here the server snapshot keeps the
 * first render identical to the HTML, and React reconciles straight after.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useLayoutEffect(() => {
    // React Strict Mode remounts components in development and resets <html>
    // to only the attributes it manages, which clears the one the inline script
    // set. Re-applying it is a no-op in production. This touches the DOM only —
    // no state is set here.
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored !== "light" && stored !== "dark") return;
      if (document.documentElement.getAttribute("data-theme") === stored) return;

      document.documentElement.setAttribute("data-theme", stored);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // localStorage can throw in private modes; the script's value stands.
    }
  }, []);

  const toggle = useCallback(() => {
    applyTheme(getSnapshot() === "dark" ? "light" : "dark");
  }, []);

  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-body transition-colors hover:border-accent hover:text-accent"
    >
      {/*
        Visibility is driven by CSS off `data-theme`, so the right icon is
        painted immediately and never depends on React having hydrated.
      */}
      <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
    </button>
  );
}
