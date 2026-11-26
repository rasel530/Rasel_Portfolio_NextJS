import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Right-aligned control, e.g. a "View all" link. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

/**
 * Shared section shell.
 *
 * Centralising the landmark, the heading hierarchy and the content width is
 * what keeps the eight sections visually consistent and accessible — each
 * section heading becomes the accessible name of its landmark.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  action,
  children,
  className,
  containerClassName,
}: SectionProps) {
  const headingId = title ? `${id}-title` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-24 py-16 sm:py-20 lg:py-24", className)}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-page px-5 sm:px-6 lg:px-8",
          containerClassName,
        )}
      >
        {(eyebrow || title || action) && (
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2
                  id={headingId}
                  className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl"
                >
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-3 text-base leading-relaxed text-body">
                  {description}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
