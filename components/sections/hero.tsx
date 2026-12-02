import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Typewriter } from "@/components/ui/typewriter";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/data/portfolio";

/** Tech chips that orbit the portrait. Each is a real skill from the CV. */
const ORBIT = [
  "Next.js",
  "React",
  "TypeScript",
  "Laravel",
  "PostgreSQL",
  "Docker",
];

/** Radius of the orbit, as a percentage of the container width. */
const ORBIT_RADIUS = 47;

function orbitPosition(index: number, total: number) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  return {
    x: 50 + ORBIT_RADIUS * Math.cos(angle),
    y: 50 + ORBIT_RADIUS * Math.sin(angle),
  };
}

/**
 * Section 1 — Hero.
 *
 * The only <h1> on the page, and it carries the name alone; the current title
 * follows as a real line of text at a smaller step, with the technical
 * discipline beneath it. That ordering is what a hiring manager needs first.
 *
 * The portrait sits inside a ring of technology chips. The chips are hidden
 * below `md`, where they clipped the viewport edge, and the nameplate lives
 * outside the image so nothing overlaps it.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto w-full max-w-page px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-20">
          <div className="lg:order-1">
            <h1
              id="hero-title"
              className="text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </h1>

            <p className="mt-4 text-xl font-medium text-accent sm:text-2xl">
              {profile.designation}
            </p>

            <p className="mt-2 text-base text-body">
              <Typewriter text={profile.discipline} />
            </p>

            <p className="mt-5 flex items-center gap-2 text-sm text-body">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              {profile.availability}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-body">
              {profile.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                View my projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary">
                Get in touch
              </Button>
            </div>

            <SocialLinks className="mt-7" />
          </div>

          <div className="lg:order-2">
            <figure className="mx-auto w-full max-w-sm">
              <div className="relative mx-auto aspect-square w-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-8 rounded-full bg-accent/10 blur-3xl"
                />

                {/* Orbit: decorative, and only where there is room for it. */}
                <div
                  aria-hidden="true"
                  className="orb-float pointer-events-none absolute inset-0 hidden md:block"
                  style={{ zIndex: 20 }}
                >
                  <div className="orbit absolute inset-0">
                    {ORBIT.map((label, index) => {
                      const { x, y } = orbitPosition(index, ORBIT.length);
                      return (
                        <span
                          key={label}
                          className="orbit-chip absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-line bg-surface/90 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm"
                          style={{ left: `${x}%`, top: `${y}%` }}
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="absolute inset-x-[22%] top-[14%] bottom-[18%] overflow-hidden rounded-2xl border border-line bg-surface-alt">
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    sizes="(min-width: 1024px) 260px, 200px"
                    preload
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
