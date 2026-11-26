import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/data/portfolio";

/**
 * Section 1 — Hero.
 *
 * The only <h1> on the page: the name and the role share one heading so the
 * document has a single, descriptive top-level heading, while the visual
 * hierarchy still reads the way the reference design does.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="scroll-mt-24 border-b border-line"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Hi, I&apos;m
            </p>

            <h1 id="hero-title" className="mt-4">
              <span className="block text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {profile.name}
              </span>
              <span className="mt-3 block text-lg font-medium text-accent sm:text-xl lg:text-2xl">
                {profile.designationLong}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary">
                Get in Touch
              </Button>
            </div>

            <SocialLinks className="mt-8" />

            <p className="mt-6 flex items-center gap-2 text-sm text-body">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              {profile.availability}
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <figure className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
                <Image
                  src={profile.portrait.src}
                  alt={profile.portrait.alt}
                  width={profile.portrait.width}
                  height={profile.portrait.height}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 320px"
                  preload
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-line px-4 py-3">
                  <span className="block text-sm font-medium text-ink">
                    {profile.name}
                  </span>
                  <span className="block text-xs text-body">
                    {profile.location}
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
