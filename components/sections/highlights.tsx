import { Icon } from "@/components/ui/icon";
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
        {highlights.map((highlight) => (
          <li
            key={highlight.id}
            className="rounded-xl border border-line bg-surface p-5 shadow-card sm:p-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-tint text-accent">
              <Icon name={highlight.icon} className="h-5 w-5" />
            </span>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {highlight.value}
            </p>
            <p className="mt-1 text-sm text-body">{highlight.label}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
