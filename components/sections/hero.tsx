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
const ORBIT_RADIUS = 46;

/**
 * Position of an orbit item on a circle, in percent of the container.
 * Index 0 starts at the top and the rest follow clockwise.
 */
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
 * The only <h1> on the page. The headline keeps the real name and designation.
 * The portrait sits in a neon frame with an orbit of tech chips; the orbit and
 * float are decorative and turn off under reduced motion.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate scroll-mt-24 overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto w-full max-w-page px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div className="order-2 lg:order-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-accent backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
              />
              14+ Years Building for the Web
            </p>

            <h1 id="hero-title" className="mt-6">
              <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-body">
                {profile.name}
              </span>
              <span className="mt-3 block text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {profile.designation}
              </span>
              <span className="neon-text mt-3 block text-4xl font-bold leading-[1.05] tracking-tight text-accent sm:text-5xl lg:text-6xl">
                {profile.designationLong.split(" & ")[1] ?? profile.designationLong}
              </span>
            </h1>

            <p className="mt-6 text-lg text-body sm:text-xl">
              Focused on{" "}
              <Typewriter phrases={profile.roles} className="text-accent" />
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary">
                Get in Touch
              </Button>
            </div>

            <SocialLinks className="mt-9" />

            <p className="mt-7 flex items-center gap-2 text-sm text-body">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              {profile.availability}
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
              {/* Glowing halo behind the portrait. */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-accent/20 blur-3xl"
              />

              {/* Orbit: the ring rotates, each chip counter-rotates to stay upright.
                  It sits above the portrait so no chip is hidden behind it. */}
              <div
                aria-hidden="true"
                className="orb-float pointer-events-none absolute inset-0"
                style={{ zIndex: 20 }}
              >
                <div className="orbit absolute inset-0">
                  {ORBIT.map((label, index) => {
                    const { x, y } = orbitPosition(index, ORBIT.length);
                    return (
                      <span
                        key={label}
                        className="orbit-chip absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-line bg-surface/90 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-[0_0_14px_var(--glow)] backdrop-blur-sm"
                        style={{ left: `${x}%`, top: `${y}%` }}
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <figure
                className="absolute inset-x-[14%] top-[10%] bottom-[10%] flex flex-col"
                style={{ zIndex: 1 }}
              >
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-[2rem] border border-accent/40 bg-surface shadow-[0_0_0_1px_var(--line),0_0_40px_var(--glow),0_0_90px_var(--glow-pink)]">
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 260px"
                    preload
                    className="h-full w-full object-cover"
                  />
                  {/* Caption sits on the photo, so the orbit keeps the space below it. */}
                  <div
                    className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-left"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(4,6,12,0.88), rgba(4,6,12,0))",
                    }}
                  >
                    <span className="block text-sm font-semibold text-white">
                      {profile.name}
                    </span>
                    <span className="block text-xs text-white/75">
                      {profile.location}
                    </span>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
