import { Icon } from "@/components/ui/icon";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { skillGroups } from "@/data/portfolio";

/** Section 4 — Technical expertise. */
export function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="Skills & Technologies"
      title="Technical Expertise"
      description="Modern technologies and tools I work with."
      className="border-b border-line"
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <li key={group.id}>
            <RevealOnScroll delay={index * 90} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_0_32px_var(--glow)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-accent-tint text-accent">
                  <Icon name={group.icon} className="h-5 w-5" />
                </span>
                <h3 className="relative mt-4 text-base font-semibold text-ink">
                  {group.title}
                </h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-body">
                  {group.description}
                </p>
                <ul className="relative mt-4 flex flex-wrap gap-1.5">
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
