import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { socialLinks, type SocialLink } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
} as const;

interface SocialLinksProps {
  links?: SocialLink[];
  /** `pill` shows the label next to the icon; `icon` is icon-only. */
  variant?: "pill" | "icon";
  className?: string;
}

/**
 * Renders only the links that actually exist in the data file, so a missing
 * profile is omitted rather than rendered as a dead `href="#"`.
 */
export function SocialLinks({
  links = socialLinks,
  variant = "pill",
  className,
}: SocialLinksProps) {
  if (links.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((link) => {
        const IconComponent = ICONS[link.id];
        const isMail = link.href.startsWith("mailto:");
        const isExternal = /^https?:\/\//i.test(link.href);

        return (
          <li key={link.id}>
            <a
              href={link.href}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={cn(
                "inline-flex items-center rounded-lg border border-line text-body transition-colors",
                "hover:border-accent hover:text-accent",
                variant === "pill"
                  ? "min-h-11 gap-2 px-3.5 text-sm"
                  : "h-11 w-11 justify-center",
              )}
            >
              <IconComponent
                className={variant === "pill" ? "h-4 w-4" : "h-5 w-5"}
              />
              {variant === "pill" ? (
                <span>{link.label}</span>
              ) : (
                <span className="sr-only">
                  {isMail ? "Email Rasel Bepari" : `${link.label} profile`}
                </span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
