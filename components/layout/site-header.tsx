import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { profile } from "@/data/portfolio";

/**
 * Sticky site header.
 *
 * `position: sticky` also makes this the containing block for the mobile
 * panel, which is why that panel can be absolutely positioned without any
 * extra wrapper. The header is intentionally short (4rem) so it does not eat
 * into the viewport, and `scroll-padding-top` in globals.css compensates for
 * it when anchor links jump to a section.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between gap-3 px-5 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5 rounded-lg"
          aria-label={`${profile.name} — back to top`}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-tint text-xs font-bold tracking-wide text-accent"
          >
            {profile.initials}
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-sm font-semibold text-ink">
              {profile.name}
            </span>
            <span className="hidden truncate text-[11px] text-body min-[360px]:block">
              {profile.designation}
            </span>
          </span>
        </a>

        <DesktopNav />

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
