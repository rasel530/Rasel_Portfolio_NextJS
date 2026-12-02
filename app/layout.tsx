import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { contact, profile, socialLinks } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

const description =
  "Website Design, Development and Monitoring Manager at Smart Technologies (BD) Ltd., Dhaka. Full-stack engineering across Laravel and React/Next.js for point-of-sale, e-commerce and business administration systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.designationLong}`,
    template: `%s | ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} — Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  keywords: [
    "Rasel Bepari",
    "Website Design Development and Monitoring Manager",
    "Full-Stack Engineer",
    "Laravel Developer",
    "Next.js Developer",
    "POS System Developer",
    "Dhaka Bangladesh",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${profile.name} — ${profile.designation}`,
    title: `${profile.name} — ${profile.designationLong}`,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.designationLong}`,
    description,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#06111f" },
  ],
};

/**
 * Applies the saved (or system) theme before the browser paints.
 *
 * `useEffect` and `useLayoutEffect` both run too late: the former after paint,
 * the latter only after React hydrates, so a slow connection would show the
 * wrong theme first. A synchronous inline script in <head> is the approach
 * documented in Next.js' "How to prevent flash before hydration" guide. It
 * requires `suppressHydrationWarning` on <html>, because the script changes an
 * attribute React otherwise expects to match its own output.
 */
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=localStorage.getItem('theme');var t=(s==='light'||s==='dark')?s:'dark';d.setAttribute('data-theme',t);}catch(e){d.setAttribute('data-theme','dark');}})();`;

/** Structured data — verified details only, no invented facts. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.designationLong,
  description,
  url: siteUrl,
  image: `${siteUrl}${profile.portrait.src}`,
  email: `mailto:${contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  worksFor: {
    "@type": "Organization",
    name: "Smart Technologies (BD) Ltd.",
  },
  sameAs: socialLinks
    .filter((link) => link.href.startsWith("http"))
    .map((link) => link.href),
  knowsAbout: [
    "PHP",
    "Laravel",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "MySQL",
    "Docker",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-page text-body">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-solid-fg"
        >
          Skip to content
        </a>

        <SiteHeader />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
