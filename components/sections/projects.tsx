import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { projects, socialLinks } from "@/data/portfolio";

/**
 * Section 5 — Featured projects.
 *
 * Everything rendered here comes from `data/portfolio.ts`, so projects can be
 * added, edited or reordered without touching this component. Cards whose
 * image is not a genuine capture are labelled as illustrations rather than
 * being passed off as screenshots of the running product.
 */
export function ProjectsSection() {
  const github = socialLinks.find((link) => link.id === "github");

  return (
    <Section
      id="projects"
      title="Selected work"
      description="Four systems running in production or under active development."
      className="border-b border-line"
      action={
        github ? (
          <Button href={github.href} variant="quiet" size="sm">
            All projects on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : null
      }
    >
      {/* Every card is one size: rows share a height and cards stretch to it,
          so the grid reads as a set rather than four ragged blocks. */}
      <ul className="grid auto-rows-fr gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id} className="flex">
            <RevealOnScroll className="flex w-full">
            <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 shadow-card transition-colors duration-300 hover:border-line-strong">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-alt">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  // Next's image optimiser refuses SVG by default (it can carry
                  // script), so these illustrations are served straight from
                  // /public. Vectors gain nothing from raster optimisation, and
                  // this avoids enabling `dangerouslyAllowSVG` site-wide.
                  unoptimized={project.image.src.endsWith(".svg")}
                  className="h-full w-full object-cover"
                />
                {!project.image.isRealCapture && (
                  <span className="absolute right-3 top-3 rounded-md border border-line bg-surface/90 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-body backdrop-blur-sm">
                    Illustration
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {project.description}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-body">
                  <span className="font-medium text-ink">Role: </span>
                  {project.role}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-line bg-surface-alt px-2 py-1 font-mono text-[11px] leading-4 text-body"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.caseStudy && (
                  <details className="mt-5 border-t border-line pt-4">
                    <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-accent marker:text-accent">
                      Case study
                    </summary>
                    <dl className="mt-4 space-y-4">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                          Challenge
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-body">
                          {project.caseStudy.challenge}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                          Approach
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-body">
                          {project.caseStudy.approach}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                          Solution
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-body">
                          {project.caseStudy.solution}
                        </dd>
                      </div>
                    </dl>
                  </details>
                )}

                {/* Absorbs leftover height so card footers line up, while
                    still guaranteeing a minimum gap when content is tall. */}
                <div className="flex-1" aria-hidden="true" />

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
                    >
                      {project.liveLabel ?? "Live demo"}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
                    >
                      Source
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <span className="ml-auto text-xs text-body">
                    {project.status}
                  </span>
                </div>
              </div>
            </article>
            </RevealOnScroll>
          </li>
        ))}
      </ul>
    </Section>
  );
}
