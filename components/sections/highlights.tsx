import { Icon } from "@/components/ui/icon";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { highlights } from "@/data/portfolio";

/** Section 2 — Professional highlights. */
export function HighlightsSection() {
  return (
    <Section
      id="highlights"
      eyebrow="Professional Highlights"
      title="Key Numbers"
      description="A quick look at my experience, projects and impact."
      className="border-b border-line"
    >
      <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {highlights.map((highlight, index) => (
          <li key={highlight.id}>
            <RevealOnScroll delay={index * 90} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_0_32px_var(--glow)] sm:p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-accent-tint text-accent">
                  <Icon name={highlight.icon} className="h-5 w-5" />
                </span>
                <p className="relative mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {highlight.value}
                </p>
                <p className="relative mt-1 text-sm text-body">
                  {highlight.label}
                </p>
              </div>
            </RevealOnScroll>
          </li>
        ))}
      </ul>
    </Section>
  );
}
