"use client";

import { useEffect, useState } from "react";
import { sectionIds } from "@/data/portfolio";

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

      // Anything already scrolled past the sticky header is "current".
      let current: string | null = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top - 112 <= 0) current = id;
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

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}
