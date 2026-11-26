# Rasel Bepari — Portfolio

A single-page portfolio site for **Rasel Bepari**, Senior Software Engineer and
full-stack web developer (Dhaka, Bangladesh).

One scrolling page, eight sections, a working light/dark theme, and no
third-party UI framework — built with the Next.js App Router and hand-authored
design tokens.

---

## Stack

| Concern    | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16.4.6 (App Router, Turbopack)              |
| UI         | React 19.3.0                                        |
| Language   | TypeScript 5 (strict)                               |
| Styling    | Tailwind CSS 4.3.3 via `@theme inline` design tokens |
| Icons      | `lucide-react`, plus hand-written brand marks        |
| Fonts      | Geist / Geist Mono (`next/font`, self-hosted)        |
| Contact    | Route handler + optional Resend REST call            |

Runtime used for development and verification: Node 22, npm 10.

---

## Getting started

```bash
npm install
npm run dev            # http://localhost:3000
```

No environment variables are required to run or build the site. See
[Environment variables](#environment-variables) for the optional contact-form
setup.

---

## Scripts

| Script              | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                         |
| `npm run build`     | Production build                                           |
| `npm run start`     | Serve the production build (defaults to port 3000)         |
| `npm run lint`      | ESLint over the whole repo (clean, 0 problems)             |
| `npm run typecheck` | `tsc --noEmit`                                             |

> `next lint` was removed in Next.js 16, so `npm run lint` calls `eslint .`
> directly.

---

## Environment variables

All optional. Copy the template and fill in what you need:

```bash
cp .env.example .env.local        # macOS / Linux
copy .env.example .env.local      # Windows cmd
```

| Variable              | Required | Purpose                                                                 |
| --------------------- | -------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`| No       | Canonical origin for metadata, `sitemap.xml`, `robots.txt`. Set once a real domain exists; otherwise the Vercel deployment URL is used automatically. |
| `RESEND_API_KEY`      | No       | Enables the contact form's send path.                                    |
| `CONTACT_FROM_EMAIL`  | No       | Sender, on a domain verified with Resend.                                |
| `CONTACT_TO_EMAIL`    | No       | Recipient. Falls back to the public address in `data/portfolio.ts`.      |

**Behaviour without them:** the site builds and renders normally. The contact
form still validates input, but the API returns `503 not_configured` and the UI
tells the visitor to email directly — it never shows a false "message sent".

---

## Project structure

```
app/
  layout.tsx              Fonts, metadata, JSON-LD, theme bootstrap, skip link
  page.tsx                Composes the eight sections in order
  globals.css             Design tokens + Tailwind theme mapping
  api/contact/route.ts    Contact endpoint (honeypot, validation, Resend)
  sitemap.ts, robots.ts   Generated SEO routes
components/
  layout/                 Header, desktop + mobile nav, footer, scroll-spy hook
  sections/               One file per page section
  theme/theme-toggle.tsx  Light/dark switch
  ui/                     Button, Section, Icon, brand marks, StackVisual
components/contact/
  contact-form.tsx        Client form: honeypot, validation, live region
data/portfolio.ts         >>> All site content lives here <<<
lib/                      cn()/URL helpers, contact validation rules
scripts/                  Optional dev tooling (see Verification)
docs/design/              The dark/light UI reference the build follows
public/images/            Portrait and project artwork
```

### Editing content

`data/portfolio.ts` is the single source of truth for every string on the page —
profile, social links, navigation, highlights, skill groups, projects,
experience, testimonials and the "how I work" steps. Section components read
from it and own only layout, so ordinary content edits never touch JSX.

---

## Theming

Theme is driven by a `data-theme="dark" | "light"` attribute on `<html>`:

- A small **synchronous inline script** in `<head>` applies the stored theme
  before first paint, so there is no flash of the wrong theme.
- The toggle reads the DOM through `useSyncExternalStore` and broadcasts changes
  via a `portfolio:themechange` event, keeping React state out of the critical
  path and avoiding hydration mismatches.
- With nothing stored, the OS `prefers-color-scheme` decides.
- All colours are CSS custom properties in `app/globals.css`; dark mode is
  expressed as a `@custom-variant`, not as duplicated utility classes.
- Accent/solid pairs are chosen to clear WCAG AA contrast (white on `#2563EB` is
  5.17:1).

---

## Accessibility

- Skip-to-content link as the first focusable element.
- One `<h1>`; every section is a landmark labelled via `aria-labelledby`.
- Visible `:focus-visible` styling on every interactive element.
- Mobile menu is a labelled disclosure (`aria-expanded` / `aria-controls`) that
  closes on Escape, outside click, link activation and resize.
- Scroll-spy marks the current section with `aria-current="location"`.
- The contact form's status region is `role="status" aria-live="polite"`, and
  focus moves to the first invalid field on a failed submit.
- `prefers-reduced-motion` is honoured globally.

---

## Contact form

`POST /api/contact` validates on the server and returns:

| Status | Code              | Meaning                                     |
| ------ | ----------------- | ------------------------------------------- |
| 400    | `bad_request`     | Malformed body                               |
| 400    | `validation`      | Field-level errors (shape matches the UI)    |
| 400    | `captcha_failed`  | Turnstile token missing, expired or rejected |
| 503    | `not_configured`  | No `RESEND_API_KEY` — honest fallback shown  |
| 502    | `send_failed`     | Provider rejected the send                   |
| 200    | `ok`              | Delivered                                    |

A filled honeypot returns `ok` without sending, so bots get no feedback. Message
bodies are never written to logs.

### Bot verification

Protection is layered. A hidden **honeypot** field always applies: it is invisible
to people, skipped by keyboard and screen readers, and a filled value is
accepted silently without delivering anything.

That only stops naive form-fill bots, so the form also supports **Cloudflare
Turnstile** — a CAPTCHA-free check where most visitors see nothing at all:

1. Open the [Turnstile dashboard](https://dash.cloudflare.com/?to=/:account/turnstile)
   and add a widget (free tier is ample for a portfolio).
2. Add your domain. For local testing also add `localhost`.
3. Copy both keys into `.env.local` and into Vercel:

| Variable                       | Scope              |
| ------------------------------ | ------------------ |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public — rendered into the widget |
| `TURNSTILE_SECRET_KEY`           | Server-only — verifies the token  |

Both are needed together. The client sends the token with the submission and the
server verifies it against Cloudflare's Siteverify API before anything is sent;
a failed check returns `400 captcha_failed` and delivers no mail. Tokens are
single-use and short-lived, and the widget is reset after every attempt.

**The site key is inlined at build time**, so changing it requires a rebuild.
With both keys absent the form still works — there is simply no challenge, which
is the current default.

For local testing Cloudflare publishes [throwaway keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/):
site key `1x00000000000000000000AA` and secret
`1x0000000000000000000000000000000AA` (always pass), or secret
`2x0000000000000000000000000000000AA` to simulate failure. Never use them in
production.

**No rate limiting is applied** — in-memory counters do not survive across
serverless invocations, so a real limiter would need shared storage. Turnstile
plus the honeypot, together with Resend's daily quota, bound the practical abuse.

### Activating email delivery

Delivery runs through [Resend](https://resend.com). **No domain purchase or DNS
verification is needed to go live**, because the recipient is the account
owner's own address.

1. Create a free account at [resend.com/signup](https://resend.com/signup)
   using **raselbepari88@gmail.com**.
   This matters: the `onboarding@resend.dev` test sender is only permitted to
   deliver to the account's *own* address — any other recipient returns
   `403 You can only send testing emails to your own email address`.
2. Create an API key with **Sending access** at
   [resend.com/api-keys](https://resend.com/api-keys).
3. Put it in `.env.local` (gitignored, never committed) as `RESEND_API_KEY`.
4. Add the same three variables to Vercel under
   **Project → Settings → Environment Variables**, then redeploy.
5. Restart the local server so the new value is picked up.

| Variable             | Value                                  |
| -------------------- | -------------------------------------- |
| `RESEND_API_KEY`     | your key — server-only, never exposed  |
| `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>`    |
| `CONTACT_TO_EMAIL`   | `raselbepari88@gmail.com`              |

The free tier allows 100 emails/day and 3,000/month. To later send from your own
domain, verify it in Resend and point `CONTACT_FROM_EMAIL` at that address.

---

## Deployment (Vercel)

The project is a stock Next.js app with no custom server or build flags, so the
default Vercel preset works as-is.

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project** and import it. Framework detection handles
   the build command (`next build`) and output automatically.
3. Add environment variables from the table above, then deploy.
4. Once a custom domain is attached, set `NEXT_PUBLIC_SITE_URL` to that origin
   and redeploy so canonical URLs, Open Graph tags and `sitemap.xml` point at it.

---

## Verification

`scripts/verify.mjs` is an optional Playwright harness that drives a running
production build and asserts on real DOM state — layout at eight viewports,
section order, anchors, images, theme switching and persistence, mobile menu
behaviour, skip link, form labelling, and contact form validation and
submission. The submission check judges the UI against the endpoint's actual
HTTP status, so it passes only when delivery genuinely succeeded (`200`) or the
not-configured fallback was shown honestly (`503`).

> **Side effect:** when `RESEND_API_KEY` is configured, the contact-form check
> sends **one real email** to `CONTACT_TO_EMAIL` on every run.

Playwright is deliberately **not** a project dependency; install it only if you
want to run the harness:

```bash
npm run build
npx next start -p 3100
npm i -D playwright-core        # or set PLAYWRIGHT_CORE_PATH
node scripts/verify.mjs
```

Overrides: `VERIFY_BASE_URL`, `VERIFY_OUT_DIR`, `PLAYWRIGHT_CORE_PATH`,
`PLAYWRIGHT_CHROMIUM_PATH`. Screenshots are written to a temp directory, not
into the repo.

Last run against the production build: **71 passed, 0 failed** across the eight
viewports (320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1536), including no
horizontal overflow at any width, all images rendering, no console errors, and
the theme, navigation and contact-form checks above.

`scripts/generate-assets.py` is the one-off Pillow script that produced the OG
image and the early placeholder project illustrations. All four project images
are now real captures of the running products, so the illustrations it generated
for those have been removed.
