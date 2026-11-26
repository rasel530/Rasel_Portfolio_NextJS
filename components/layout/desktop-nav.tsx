"use client";

import { navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/components/layout/use-active-section";
import { cn } from "@/lib/utils";

/**
 * Desktop navigation. Hidden below `lg`, where MobileNav takes over, so the
 * two navigation landmarks are never both exposed to assistive technology.
 */
export function DesktopNav() {
  const active = useActiveSection();

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = active === link.id;
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex rounded-md px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "text-accent"
                    : "text-body hover:text-ink hover:bg-surface-alt",
                )}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
