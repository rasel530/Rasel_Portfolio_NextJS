import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { skillGroups } from "@/data/portfolio";

/**
 * Section 4 — Technical expertise.
 *
 * Four hairline-topped columns rather than four bordered cards: the stacks are a
 * list of what he works in, and a card around each one implies four equal
 * destinations where there are none.
 */
export function SkillsSection() {
  return (
    <Section
      id="skills"
      title="Two production stacks"
      description="PHP with Laravel, and TypeScript with React, Next.js and Node — each applied end to end, from schema to interface."
      className="border-b border-line"
    >
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <li key={group.id}>
            <RevealOnScroll delay={index * 80}>
              <div className="border-t border-line pt-5">
                <h3 className="text-base font-semibold text-ink">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {group.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-surface-alt px-2 py-1 font-mono text-[11px] leading-4 text-body"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          </li>
        ))}
      </ul>
    </Section>
  );
}
