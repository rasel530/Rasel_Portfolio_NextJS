import { Icon } from "@/components/ui/icon";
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
        {skillGroups.map((group) => (
          <li
            key={group.id}
            className="flex flex-col rounded-xl border border-line bg-surface p-6 shadow-card"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-tint text-accent">
              <Icon name={group.icon} className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-ink">
              {group.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-body">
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
          </li>
        ))}
      </ul>
    </Section>
  );
}
