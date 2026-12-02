"use client";

import { useEffect, useState } from "react";
import { sectionIds } from "@/data/portfolio";

/**
 * Distance below the viewport top at which a section counts as current.
 *
 * This must match `scroll-padding-top` in `globals.css` (4rem = 64px) plus a
 * small margin. Previously the sections also carried their own `scroll-mt`,
 * and the two offsets stacked — every in-page jump landed past its target and
 * the *previous* nav item stayed highlighted.
 */
const ACTIVE_OFFSET = 72;

/**
 * Tracks which section is currently in view for navigation highlighting.
 *
 * A scroll-position comparison is used rather than an IntersectionObserver
 * band: with sections of very different heights the band approach picks the
 * wrong entry near boundaries, and this is deterministic and easy to reason
 * about. Reads are batched into a rAF so scrolling stays cheap.
 */
export function useActiveSection(ids: string[] = sectionIds): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      // Anything already scrolled past the header is "current".
      let current: string | null = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top - ACTIVE_OFFSET <= 0) {
          current = id;
        }
      }

      // At the very bottom the last section may never reach the header.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = ids[ids.length - 1] ?? current;

      setActive(current);
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    // Clicking a nav link must mark that section current immediately, rather
    // than waiting for the smooth scroll to finish and reporting where it
    // came from.
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (ids.includes(id)) setActive(id);
      onScroll();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}
