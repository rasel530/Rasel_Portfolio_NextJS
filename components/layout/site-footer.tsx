import { cacheLife } from "next/cache";
import { SocialLinks } from "@/components/ui/social-links";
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
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-accent-tint text-xs font-bold tracking-wide text-accent"
              >
                {profile.initials}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold text-ink">
                  {profile.name}
                </span>
                <span className="text-[11px] text-body">
                  {profile.designation}
                </span>
              </span>
            </div>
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
                    className="text-sm text-body transition-colors hover:text-accent"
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
