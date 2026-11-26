import { Section } from "@/components/ui/section";
import { experience } from "@/data/portfolio";
import { formatPeriod } from "@/lib/utils";

/**
 * Section 6 — Professional experience.
 *
 * Each row is a two-column grid (marker, content) with a single continuous
 * rule behind it. That avoids the negative-offset arithmetic a classic
 * "dot on a border" timeline needs, and stays aligned at every breakpoint.
 */
export function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="Professional Experience"
      title="Work History"
      description="Key roles and responsibilities in my career journey."
      className="border-b border-line"
    >
      <ol className="relative">
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-[5px] top-3 w-px bg-line"
        />

        {experience.map((job) => (
          <li
            key={job.id}
            className="grid grid-cols-[12px_1fr] gap-x-5 pb-10 last:pb-0 sm:gap-x-6"
          >
            <span
              aria-hidden="true"
              className={`mt-1.5 h-3 w-3 rounded-full ring-4 ring-page ${
                job.current ? "bg-accent" : "bg-line-strong"
              }`}
            />

            <div className="min-w-0">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-base font-semibold text-ink sm:text-lg">
                  {job.role}
                </h3>
                <p className="shrink-0 font-mono text-xs text-body sm:text-sm">
                  {formatPeriod(job.period)}
                </p>
              </div>

              <p className="mt-1 text-sm font-medium text-accent">
                {job.company}
                {job.department ? (
                  <span className="font-normal text-body">
                    {" "}
                    · {job.department}
                  </span>
                ) : null}
              </p>

              {job.location ? (
                <p className="mt-1 text-xs leading-relaxed text-body">
                  {job.location}
                </p>
              ) : null}

              <p className="mt-3 text-sm leading-relaxed text-body">
                {job.summary}
              </p>

              <ul className="mt-3 flex flex-col gap-2">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line-strong"
                    />
                    <span className="text-sm leading-relaxed text-body">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
