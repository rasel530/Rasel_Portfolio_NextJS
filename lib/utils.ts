/**
 * Small shared helpers. Deliberately dependency-free — the site needs less
 * than clsx and tailwind-merge would cost in bundle size.
 */

type ClassValue = string | false | null | undefined;

/** Joins conditional class names, dropping falsy values. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

/**
 * The canonical production URL.
 *
 * Set `NEXT_PUBLIC_SITE_URL` once a custom domain exists. Until then Vercel's
 * own deployment URL is used so preview builds emit correct absolute URLs
 * instead of inventing a domain that does not belong to this project.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.NEXT_PUBLIC_VERCEL_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

/** Formats a year range for the footer without needing a client component. */
export function formatPeriod(period: string): string {
  return period.replace(/\s*—\s*/g, " – ");
}
