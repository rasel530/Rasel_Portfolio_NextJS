# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, of equal weight to Rasel:

- **Hiring managers and recruiters** assessing him for senior full-stack roles.
- **Prospective consulting clients** assessing him for contract or project work.

The current copy addresses both explicitly in one line: "Open to senior
full-stack roles and consulting engagements." Both arrive having already been
pointed at the site from a CV, a LinkedIn profile, or an email, and both are
deciding whether to make contact.

## Product Purpose

A single-page portfolio for Rasel Bepari that presents his work history,
projects, skills and testimonials in one scroll, and lets a visitor send him a
message that actually arrives by email.

Success is a genuine enquiry from either audience — not traffic, not time on
page.

## Positioning

Fourteen years of full-stack delivery across two production stacks — PHP with
Laravel, and TypeScript with React, Next.js and Node — with a stated bias toward
the business-critical systems a company runs on (point-of-sale, e-commerce,
administration) rather than marketing sites. The recurring claim across his own
material is that the numbers must reconcile: totals computed from stored
sale-time facts, stock consistent across concurrent registers, and systems that
stay observable after launch.

## Operating Context

- **Live at** https://mdrasel-dev.vercel.app (production alias), deployed on Vercel.
- **Repository** https://github.com/rasel530/Rasel_Portfolio_NextJS — `main` deploys on push.
- **Content is code.** Every string lives in one typed data file, `data/portfolio.ts`.
  There is no CMS and no admin UI; content edits are committed like code.
- **Enquiries** are delivered by Resend to `raselbepari88@gmail.com`.
- **Bot protection** is a honeypot plus Cloudflare Turnstile (site key
  `0x4AAAAAAGV68w964W3cz6po`), verified server-side with the canonical
  Siteverify contract: success, the `contact` action, and the deployment's own
  hostname.
- **Analytics** are Vercel Web Analytics and Speed Insights.
- **Automated checks** are lint, typecheck, a production build, and a Playwright
  harness (`scripts/verify.mjs`) that exercises eight viewports and the contact
  form.

## Capabilities and Constraints

- Eight sections in a fixed order: Hero, Professional Highlights, About,
  Technical Expertise, Featured Projects, Professional Experience,
  Testimonials, Contact.
- Light and dark themes. **Dark is the default on a first visit**; an explicit
  choice persists.
- The contact form validates on the server and must never claim a message was
  sent when nothing was delivered.
- Featured Projects shows four real projects; three carry real captures of the
  running product.
- **Confirmed product decision not yet reflected in the UI** (recorded here so
  later work does not have to re-ask): the site should **lead with the real
  current title**, "Website Design, Development & Monitoring Manager", and
  describe the full-stack engineering depth beneath it. The hero currently says
  "Senior Software Engineer & Full-Stack Web Developer".
- Experience is stated as **14+ years of professional experience** (Work History
  starts March 2012). The figure and its wording are deliberate: "14+ Years of
  Professional Experience" rather than a bare "14+ Years".
- Nothing may be fabricated: no invented testimonials, metrics, employers,
  dates, client names, benchmarks or awards.

## Brand Commitments

- Name: **Rasel Bepari**. Wordmark: **RASEL.DEV**, used in the header and footer.
- Verified contact identities: `raselbepari88@gmail.com`,
  `+880 1914 287530`, GitHub `@rasel530`, LinkedIn `rasel-bepari-910b7265`.
- The three published testimonials were confirmed by Rasel as real and are to be
  published as written.

## Evidence on Hand

- **Portrait** — `public/images/rasel-bepari.jpg`, his genuine GitHub avatar.
- **Project captures** — `public/images/projects/*.jpg`: the D Star POS
  dashboard, the smartbd.com storefront, this site, and the NETIS World Cup 2026
  predictor.
- **Work History** — six dated employers supplied directly by Rasel.
- **Testimonials** — three, confirmed real.
- **Absent, and must not be invented:** client logos, revenue or growth figures,
  user counts, awards, press coverage, or deployment claims beyond the URLs above.

## Product Principles

1. **Publish only what can be verified.** Every claim traces to Rasel's own
   records, his public profiles, or a running product.
2. **Serve both audiences on one page.** Hiring managers and consulting clients
   share the same scroll; neither is a footnote.
3. **The work speaks first.** The interface earns attention by getting out of the
   way of the projects, the history and the portrait.
4. **Honest failure over false success.** If a message cannot be delivered, say so
   plainly and give the direct email address.
5. **Content is data.** Wording changes belong in the data file, not scattered
   through components.

## Accessibility & Inclusion

No bespoke accessibility standard was set by Rasel. The incumbent implementation
already holds the following, and later work should preserve it: a skip link as
the first focusable element, exactly one `<h1>`, labelled section landmarks,
visible focus indicators, a keyboard-operable mobile menu, a polite live region
for form status, and full `prefers-reduced-motion` support.
