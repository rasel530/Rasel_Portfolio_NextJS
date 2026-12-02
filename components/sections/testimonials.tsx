import { Quote } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { howIWork, testimonials } from "@/data/portfolio";

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/**
 * Section 7 â€” Testimonials, with an honest fallback.
 *
 * If `testimonials` is empty the same section renders the "How I Work"
 * workflow instead, so the section is never padded with invented quotes and
 * never has to be rebuilt to switch between the two.
 */
export function TestimonialsSection() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <Section
      id="testimonials"
      title={hasTestimonials ? "What colleagues say" : "How I work"}
      description={
        hasTestimonials
          ? "People I have worked with, in their own words."
          : "A practical engineering workflow, from first conversation to delivery."
      }
      className="border-b border-line"
    >
      {hasTestimonials ? (
        <ul className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <li key={item.id} className="flex">
              <RevealOnScroll delay={index * 90} className="flex w-full">
                <figure className="flex w-full flex-col rounded-2xl border border-line bg-surface/70 p-6">
                  <Quote
                    className="relative h-5 w-5 text-accent"
                    aria-hidden="true"
                    focusable="false"
                  />
                  <blockquote className="relative mt-4 flex-1">
                    <p className="text-sm leading-relaxed text-body">
                      {item.quote}
                    </p>
                  </blockquote>
                  <figcaption className="relative mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-accent-tint text-[11px] font-bold tracking-wide text-accent"
                    >
                      {initialsOf(item.author)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-ink">
                        {item.author}
                      </span>
                      <span className="block text-xs text-body">
                        {item.title}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      ) : (
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {howIWork.map((step) => (
            <li
              key={step.id}
              className="rounded-xl border border-line bg-surface p-5 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-tint text-accent">
                  <Icon name={step.icon} className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs text-body">{step.step}</span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}
