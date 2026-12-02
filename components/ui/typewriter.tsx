"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  /** The sentence to type. It is typed once, then stays. */
  text: string;
  className?: string;
}

const TYPE_MS = 38;
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReduced() {
  return window.matchMedia(REDUCED_QUERY).matches;
}

/** The server cannot know the preference; it renders the animated default. */
function getReducedServer() {
  return false;
}

/**
 * Types its sentence once on first paint and then stops.
 *
 * It never erases and never cycles: a rotating line that erases to empty leaves
 * a half-word on screen for much of its cycle, which reads as a broken layout
 * rather than a headline.
 *
 * The whole sentence is in the DOM from the start inside `sr-only`, so assistive
 * technology and reduced-motion visitors get it without waiting for the
 * animation. The motion preference is read through `useSyncExternalStore`
 * rather than a state-setting effect, which would cause a cascading render.
 */
export function Typewriter({ text, className }: TypewriterProps) {
  const reduced = useSyncExternalStore(
    subscribeReduced,
    getReduced,
    getReducedServer,
  );
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (reduced || length >= text.length) return;
    const timer = setTimeout(() => setLength((n) => n + 1), TYPE_MS);
    return () => clearTimeout(timer);
  }, [reduced, length, text]);

  const shown = reduced ? text : text.slice(0, length);

  return (
    <span className={cn("inline", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown}
        {!reduced && length < text.length && <span className="caret" />}
      </span>
    </span>
  );
}
