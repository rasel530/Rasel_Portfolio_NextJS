import { cacheLife } from "next/cache";
import { SocialLinks } from "@/components/ui/social-links";
import { Wordmark } from "@/components/ui/wordmark";
import { navLinks, profile } from "@/data/portfolio";

/**
 * The current year, cached with a daily lifetime.
 *
 * Cache Components forbids reading the clock during prerendering: a bare
 * `new Date()` inside a statically rendered component fails the build with
 * `blocking-prerender-current-time`. Caching the result is the documented
 * fix, and a one-day lifetime means the copyright stays correct on its own
 * without a redeploy.
 */
async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line bg-surface-alt">
      <div className="mx-auto w-full max-w-page px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-1 text-[11px] text-body">{profile.designation}</p>
            <p className="mt-4 text-sm leading-relaxed text-body">
              Building dependable web applications for businesses since{" "}
              {profile.experienceSince}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-block py-2 text-sm text-body transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              Connect
            </h2>
            <SocialLinks variant="icon" className="mt-4" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-body sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
