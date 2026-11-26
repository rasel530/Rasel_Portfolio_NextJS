import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Wordmark } from "@/components/ui/wordmark";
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
          className="flex min-w-0 items-center rounded-lg"
          aria-label={`${profile.name} — back to top`}
        >
          <Wordmark />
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
