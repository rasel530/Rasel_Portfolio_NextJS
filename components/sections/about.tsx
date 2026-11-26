import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { StackVisual } from "@/components/ui/stack-visual";
import { about } from "@/data/portfolio";

/** Section 3 — About. */
export function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow={about.eyebrow}
      title={about.heading}
      className="border-b border-line"
    >
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 32)}
              className={
                index === 0
                  ? "text-base leading-relaxed text-body"
                  : "mt-4 text-base leading-relaxed text-body"
              }
            >
              {paragraph}
            </p>
          ))}

          <Button href="#experience" variant="secondary" className="mt-8">
            Learn More About Me
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex flex-col gap-6">
          <StackVisual />

          <ul className="flex flex-col gap-3">
            {about.points.map((point) => (
              <li key={point.id} className="flex gap-3">
                <Icon
                  name="check"
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                />
                <div>
                  <p className="text-sm font-medium text-ink">{point.title}</p>
                  <p className="text-sm text-body">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
