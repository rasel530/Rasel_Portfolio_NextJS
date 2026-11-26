"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  phrases: readonly string[];
  className?: string;
}

type Phase = "typing" | "holding" | "erasing";

const TYPE_MS = 60;
const ERASE_MS = 32;
const HOLD_MS = 1600;

/**
 * Cycles through short phrases: type, hold, erase, move to the next.
 *
 * One explicit phase machine drives it, so each step is easy to reason about.
 * Server and first client render both show the first phrase in full, so the
 * content is readable before any script runs and hydration matches.
 *
 * Under reduced motion it stays on the first phrase and never animates. The
 * longest phrase is rendered invisibly to reserve width, so the line does not
 * reflow as text grows and shrinks.
 */
export function Typewriter({ phrases, className }: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0]?.length ?? 0);
  const [phase, setPhase] = useState<Phase>("holding");
  const [reduced, setReduced] = useState(false);

  // Track the user's motion preference, including live changes.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Drive the animation. Every branch schedules exactly one timeout.
  useEffect(() => {
    if (reduced || phrases.length === 0) return;

    const current = phrases[index] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      timer = setTimeout(() => {
        if (length < current.length) {
          setLength(length + 1);
        } else {
          setPhase("holding");
        }
      }, TYPE_MS);
    } else if (phase === "holding") {
      timer = setTimeout(() => setPhase("erasing"), HOLD_MS);
    } else {
      timer = setTimeout(() => {
        if (length > 0) {
          setLength(length - 1);
        } else {
          setIndex((index + 1) % phrases.length);
          setPhase("typing");
        }
      }, ERASE_MS);
    }

    return () => clearTimeout(timer);
  }, [phase, length, index, phrases, reduced]);

  const shown = reduced ? phrases[0] ?? "" : (phrases[index] ?? "").slice(0, length);
  const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className={cn("relative inline-block", className)}>
      {/* Invisible longest phrase reserves width so the line never reflows. */}
      <span aria-hidden="true" className="invisible whitespace-nowrap">
        {longest}
      </span>
      <span className="absolute inset-0 whitespace-nowrap">
        {shown}
        <span className="caret" aria-hidden="true" />
      </span>
    </span>
  );
}
