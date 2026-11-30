# Rasel Bepari — Portfolio

A production-ready single-page portfolio for **Rasel Bepari**, Senior Software
Engineer and Full-Stack Web Developer based in Dhaka, Bangladesh.

Eight sections on one scrolling page, a persisted light/dark theme, and a working
contact form that delivers email — built with the Next.js App Router, React 19
and hand-authored Tailwind CSS 4 design tokens, with no UI component library.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Editing Content](#editing-content)
- [Theming](#theming)
- [Contact Form](#contact-form)
- [Accessibility](#accessibility)
- [SEO](#seo)
- [Verification](#verification)
- [Deployment](#deployment-vercel)
- [Recommended .gitignore](#recommended-gitignore)
- [License](#license)
- [Contact](#contact)

---

## Features

- **Single-page layout** with eight sections in a fixed order: Hero,
  Professional Highlights, About, Technical Expertise, Featured Projects,
  Professional Experience, Testimonials, Contact.
- **Light and dark themes** that persist across reloads, with no flash of the
  wrong theme before hydration.
- **Fully responsive** from 320 px upward, verified at eight viewport widths.
- **Working contact form** with server-side validation and real email delivery.
- **Layered bot protection** — honeypot plus optional Cloudflare Turnstile.
- **Accessible** — skip link, labelled landmarks, visible focus states, keyboard
  operable navigation, live-region form feedback.
- **SEO complete** — metadata, Open Graph and Twitter cards, `Person` JSON-LD,
  `sitemap.xml` and `robots.txt`.
- **Zero animation dependencies** and no third-party UI framework.

---

## Tech Stack

| Concern   | Choice                                               |
| --------- | ---------------------------------------------------- |
| Framework | Next.js 16.4.6 (App Router, Turbopack)               |
| UI        | React 19.3.0                                         |
| Language  | TypeScript 5 (strict)                                |
| Styling   | Tailwind CSS 4.3.3 via `@theme inline` design tokens |
| Icons     | `lucide-react`, plus hand-written brand SVGs         |
| Fonts     | Geist / Geist Mono via `next/font` (self-hosted)     |
| Email     | Resend REST API (no SDK)                             |
| Bot check | Cloudflare Turnstile (optional)                      |

---

## Prerequisites

- **Node.js 22** or later
- **npm 10** or later

Developed and verified with Node 22.23.2 and npm 10.9.8.

---

## Getting Started

```bash
# 1. Clone
git clone https://github.com/rasel530/Rasel_Portfolio_NextJS.git
cd Rasel_Portfolio_NextJS

# 2. Install dependencies
npm install

# 3. (Optional) configure the contact form
cp .env.example .env.local      # macOS / Linux
copy .env.example .env.local    # Windows

# 4. Start the dev server
npm run dev
```

Open **http://localhost:3000**.

The site runs and builds with **no environment variables at all**. Only email
delivery and bot verification need configuration — see
[Environment Variables](#environment-variables).

---

## Available Scripts

| Script              | Description                                     |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Development server with hot reload (port 3000)   |
| `npm run build`     | Production build                                |
| `npm run start`     | Serve the production build (port 3000)          |
| `npm run lint`      | Run ESLint across the repository                |
| `npm run typecheck` | Type-check with `tsc --noEmit`                  |

> `next lint` was removed in Next.js 16, so `lint` invokes `eslint .` directly.

---

## Environment Variables

Every variable is **optional**. Copy [`.env.example`](.env.example) to
`.env.local` and fill in only what you need.

| Variable                         | Required | Purpose                                                                 |
| -------------------------------- | :------: | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           |    No    | Canonical origin for metadata, `sitemap.xml`, `robots.txt`. Falls back to the Vercel deployment URL. |
| `RESEND_API_KEY`                 |    No    | Enables the contact form's send path.                                    |
| `CONTACT_FROM_EMAIL`             |    No    | Sender address, on a domain verified with Resend.                        |
| `CONTACT_TO_EMAIL`               |    No    | Recipient. Defaults to the public address in `data/portfolio.ts`.        |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` |    No    | Public Turnstile key, rendered into the widget.                          |
| `TURNSTILE_SECRET_KEY`           |    No    | Server-only Turnstile key, used to verify tokens.                        |

**Behaviour without them:** the site builds and renders normally. The contact
form still validates input, but the endpoint returns `503 not_configured` and the
UI points the visitor at the direct email address — it never displays a false
"message sent".

> `.env*` files are excluded from version control. Never commit real keys.

---

## Project Structure

```
app/
  layout.tsx              Fonts, metadata, JSON-LD, theme bootstrap, skip link
  page.tsx                Composes the eight sections in order
  globals.css             Design tokens + Tailwind theme mapping
  api/contact/route.ts    Contact endpoint (validation, honeypot, Turnstile, Resend)
  sitemap.ts, robots.ts   Generated SEO routes
components/
  layout/                 Header, desktop + mobile nav, footer, scroll-spy hook
  sections/               One component per page section
  contact/                Contact form and Turnstile widget
  theme/theme-toggle.tsx  Light/dark switch
  ui/                     Button, Section, Icon, brand marks, StackVisual
data/
  portfolio.ts            >>> All site content lives here <<<
lib/                      Utilities, validation rules, Turnstile verifier
scripts/                  Optional dev tooling (see Verification)
docs/design/              The dark/light UI reference the build follows
public/images/            Portrait and project artwork
```

---

## Editing Content

[`data/portfolio.ts`](data/portfolio.ts) is the single source of truth for every
string on the page — profile, social links, navigation, highlights, skill groups,
projects, experience, testimonials and the "how I work" steps.

Section components read from it and own only layout, so ordinary content edits
never touch JSX.

---

## Theming

The theme is driven by a `data-theme="dark" | "light"` attribute on `<html>`:

- A synchronous inline script in `<head>` applies the stored theme **before
  first paint**, eliminating any flash of the wrong theme.
- The toggle reads the DOM through `useSyncExternalStore` and broadcasts changes
  via a `portfolio:themechange` event, avoiding hydration mismatches.
- With nothing stored, `prefers-color-scheme` decides.
- All colours are CSS custom properties in [`app/globals.css`](app/globals.css);
  dark mode is a `@custom-variant`, not duplicated utility classes.
- Accent pairs clear WCAG AA contrast (white on `#2563EB` is 5.17:1).

---

## Contact Form

`POST /api/contact` validates on the server and responds with:

| Status | Code             | Meaning                                      |
| ------ | ---------------- | -------------------------------------------- |
| 400    | `bad_request`    | Malformed request body                       |
| 400    | `validation`     | Field-level errors (shape matches the UI)     |
| 400    | `captcha_failed` | Turnstile token missing, expired or rejected  |
| 503    | `not_configured` | No `RESEND_API_KEY` — honest fallback shown   |
| 502    | `send_failed`    | Provider rejected the send                    |
| 200    | `ok`             | Delivered                                     |

A filled honeypot returns `ok` without sending, so bots receive no feedback.
Message bodies are never written to logs.

### Email Delivery

Delivery runs through [Resend](https://resend.com). **No domain purchase or DNS
verification is required** when the recipient is the account owner's own address.

1. Create a free account at [resend.com/signup](https://resend.com/signup) using
   the recipient's address. The `onboarding@resend.dev` test sender may only
   deliver to the account's own email; other recipients return a `403`.
2. Create an API key with **Sending access** at
   [resend.com/api-keys](https://resend.com/api-keys).
3. Add it to `.env.local` as `RESEND_API_KEY`, then restart the server.
4. To send from your own domain later, verify it in Resend and update
   `CONTACT_FROM_EMAIL`.

The free tier allows 100 emails/day and 3,000/month.

### Bot Verification

Protection is layered:

1. **Honeypot (always on).** A hidden field, invisible to people and skipped by
   keyboard and assistive technology. A filled value is accepted silently and
   delivers nothing.
2. **Cloudflare Turnstile (optional).** A CAPTCHA-free check; most visitors see
   nothing. Create a widget at the
   [Turnstile dashboard](https://dash.cloudflare.com/?to=/:account/turnstile),
   add your domain (and `localhost` for development), then set **both** keys.

Both Turnstile keys are required together — a partial configuration is treated as
disabled and logs a warning, because either half alone breaks the form. The
server verifies every token against Cloudflare's Siteverify API before sending;
a failed check returns `400 captcha_failed` and delivers no mail.

The server check is the canonical one: it requires `success === true`, requires
the token to carry this form's action (`contact`), and requires the reporting
hostname to be one of this deployment's own hostnames. On Vercel those are read
from the `VERCEL_*` system variables, so no hand-typed value can be mistyped;
set `TURNSTILE_HOSTNAMES` (comma-separated) only to override them. The Siteverify
call is bounded by a 10s timeout, so a slow provider cannot hang a request.

Because the widget only issues tokens for domains registered against it, add
every domain you serve from — including `localhost` if you want the form usable
on your dev server.

> `NEXT_PUBLIC_*` values are inlined at build time, so changing the site key
> requires a rebuild.

Throwaway [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)
exist for local work: site key `1x00000000000000000000AA`, secret
`1x0000000000000000000000000000000AA` (always pass) or
`2x0000000000000000000000000000000AA` (always fail). Never use them in production.

**No rate limiting is applied.** In-memory counters do not survive across
serverless invocations, so a meaningful limiter needs shared storage. Turnstile,
the honeypot and the provider's daily quota bound practical abuse.

---

## Accessibility

- Skip-to-content link as the first focusable element.
- Exactly one `<h1>`; every section is a landmark labelled with `aria-labelledby`.
- Visible `:focus-visible` styling on all interactive elements.
- Mobile navigation is a labelled disclosure (`aria-expanded` / `aria-controls`)
  that closes on Escape, outside click, link activation and resize.
- Scroll-spy marks the current section with `aria-current="location"`.
- Form feedback uses `role="status" aria-live="polite"`, and focus moves to the
  first invalid field after a failed submit.
- `prefers-reduced-motion` is honoured globally.

---

## SEO

- Metadata with title template, description, keywords and canonical URL.
- Open Graph and Twitter card tags, plus a generated 1200×630 OG image.
- `Person` JSON-LD with `sameAs` links to public profiles.
- Generated [`sitemap.xml`](app/sitemap.ts) and [`robots.txt`](app/robots.ts).
- Separate `viewport` export with per-scheme `theme-color` and `color-scheme`.

---

## Verification

[`scripts/verify.mjs`](scripts/verify.mjs) is an optional Playwright harness that
drives a running production build and asserts on real DOM state: layout at eight
viewports, section order, in-page anchors, image loading, theme switching and
persistence, mobile menu behaviour, skip link, form labelling, and contact-form
validation and submission.

The submission check compares the UI against the endpoint's actual HTTP status, so
it passes only when delivery genuinely succeeded (`200`) or the not-configured
fallback was shown honestly (`503`).

> **Side effect:** when `RESEND_API_KEY` is set, the contact-form check sends
> **one real email** per run.

Playwright is intentionally **not** a project dependency:

```bash
npm run build
npx next start -p 3100
npm i -D playwright-core        # or set PLAYWRIGHT_CORE_PATH
node scripts/verify.mjs
```

Overrides: `VERIFY_BASE_URL`, `VERIFY_OUT_DIR`, `PLAYWRIGHT_CORE_PATH`,
`PLAYWRIGHT_CHROMIUM_PATH`. Screenshots go to a temp directory, not the repo.

Last full run against a production build: **71 passed, 0 failed** across
320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1536 px.

[`scripts/generate-assets.py`](scripts/generate-assets.py) is the one-off Pillow
script that produced the OG image.

---

## Deployment (Vercel)

This is a stock Next.js application with no custom server or build flags, so the
default Vercel preset works as-is.

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import it. Build command and
   output are detected automatically.
3. Add the environment variables you need under
   **Project → Settings → Environment Variables**, then redeploy.
4. Once a custom domain is attached, set `NEXT_PUBLIC_SITE_URL` to that origin and
   redeploy so canonical URLs, OG tags and the sitemap point at it.

---

## Recommended .gitignore

This repository intentionally does not track a `.gitignore`. If you clone it and
plan to commit from your copy, create one first so build output and dependencies
are not added:

```gitignore
node_modules/
.next/
out/
build/
coverage/

.env*
!.env.example

*.log
.DS_Store
*.tsbuildinfo
next-env.d.ts
.vercel
```

---

## License

Personal portfolio project. Content, portrait and project imagery belong to
Rasel Bepari; all rights reserved. No open-source licence is granted.

---

## Contact

- **Email** — [raselbepari88@gmail.com](mailto:raselbepari88@gmail.com)
- **GitHub** — [@rasel530](https://github.com/rasel530)
- **LinkedIn** — [rasel-bepari-910b7265](https://www.linkedin.com/in/rasel-bepari-910b7265)
- **Location** — Dhaka, Bangladesh
