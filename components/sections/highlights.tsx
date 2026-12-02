import { Icon } from "@/components/ui/icon";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { highlights } from "@/data/portfolio";

/**
 * Section 2 — Professional highlights.
 *
 * Boxed figures with an icon each, as requested. The execution stays in the
 * site's own language rather than the stock version of this pattern: the icon
 * sits in a hairline square instead of a soft tinted chip, the card carries a
 * 1px rule instead of a drop shadow, and the figure is set in tabular numerals
 * so the four numbers align optically.
 */
export function HighlightsSection() {
  return (
    <Section
      id="highlights"
      title="Fourteen years, measured by what shipped"
      description="Six employers since 2012 — retail systems, commerce platforms and the group-wide web estate behind them."
      className="border-b border-line"
    >
      <ul className="grid auto-rows-fr grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {highlights.map((highlight, index) => (
          <li key={highlight.id}>
            <RevealOnScroll delay={index * 80} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-line bg-surface/60 p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-page text-accent">
                  <Icon name={highlight.icon} className="h-5 w-5" />
                </span>

                <p className="mt-5 text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  {highlight.value}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-body">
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
