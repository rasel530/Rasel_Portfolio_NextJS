/**
 * Cloudflare Turnstile — server-side token validation.
 *
 * Turnstile is a CAPTCHA-free bot check: most visitors see nothing, Cloudflare
 * issues a short-lived single-use token, and the server verifies it against the
 * Siteverify API before the request is allowed to proceed.
 *
 * Configuration:
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY  – public key, rendered into the widget
 *   TURNSTILE_SECRET_KEY            – server-only key, used below
 *   TURNSTILE_HOSTNAMES             – optional comma-separated hostname
 *                                     allowlist; see `expectedHostnames`
 *
 * If TURNSTILE_SECRET_KEY is absent the endpoint behaves as before: the
 * honeypot still applies, but no challenge is required. Both keys are required
 * together — one alone either breaks the form or enforces nothing.
 *
 * Tokens are single-use and short-lived, so a token can never be replayed
 * against a second submission.
 */

const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Cloudflare rejects longer tokens outright; checked before the network call. */
const MAX_TOKEN_LENGTH = 2048;

/** Siteverify must not hang a request; the route fails closed on timeout. */
const SITEVERIFY_TIMEOUT_MS = 10_000;

/**
 * The action this integration issues. Defined in the shared contact module so
 * the browser widget and this server check cannot drift apart.
 */
import { TURNSTILE_ACTION } from "@/lib/contact";

export { TURNSTILE_ACTION };

/** Turns a URL or bare hostname into a lowercase hostname. */
function toHostname(value: string | undefined): string | undefined {
  const raw = value?.trim();
  if (!raw) return undefined;
  try {
    return new URL(raw.includes("://") ? raw : `https://${raw}`).hostname.toLowerCase();
  } catch {
    return undefined;
  }
}

/**
 * Hostnames allowed to have produced a token.
 *
 * An explicit `TURNSTILE_HOSTNAMES` wins. Otherwise the deployment's own
 * hostnames are used — Vercel exposes these as system variables, so production
 * is protected without anyone hand-typing a value that a typo could break.
 *
 * Returns an empty set locally, where no Vercel variables exist; the hostname
 * check is then skipped rather than blocking every submission in development.
 */
function expectedHostnames(): Set<string> {
  const configured = (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((entry) => toHostname(entry))
    .filter((entry): entry is string => Boolean(entry));

  if (configured.length > 0) return new Set(configured);

  return new Set(
    [
      process.env.VERCEL_PROJECT_PRODUCTION_URL,
      process.env.VERCEL_URL,
      process.env.NEXT_PUBLIC_SITE_URL,
    ]
      .map((value) => toHostname(value))
      .filter((value): value is string => Boolean(value)),
  );
}

/**
 * The public site key, but only when verification is genuinely active.
 *
 * Turnstile needs both keys to work, and each half on its own breaks something:
 *
 *  - secret only  → no widget renders, so every submission carries an empty
 *                   token and the server rejects all of them (form dead).
 *  - site key only → the widget renders but the server never verifies it, so
 *                   the visitor is challenged while nothing is enforced.
 *
 * Treating a partial configuration as "off" avoids both, and a warning names
 * the missing variable so the mistake is not silent.
 */
export function getTurnstileSiteKey(): string | undefined {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (siteKey && secret) return siteKey;

  if (siteKey || secret) {
    console.warn(
      `[turnstile] Bot verification is DISABLED: ${
        siteKey ? "TURNSTILE_SECRET_KEY" : "NEXT_PUBLIC_TURNSTILE_SITE_KEY"
      } is missing. Set both keys to enable it.`,
    );
  }

  return undefined;
}

export function isTurnstileConfigured(): boolean {
  return getTurnstileSiteKey() !== undefined;
}

/** Best-effort client IP for the `remoteip` hint. Optional, never required. */
export function clientIp(request: Request): string | undefined {
  const forwarded = request.headers.get("x-forwarded-for");
  const candidate =
    request.headers.get("cf-connecting-ip") ?? forwarded?.split(",")[0];
  return candidate?.trim() || undefined;
}

interface SiteverifyResult {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

/**
 * Returns true only when Cloudflare confirms the token and the token is for
 * this action and this deployment.
 *
 * Fails closed on every transport problem: an unverified submission is
 * rejected rather than delivered.
 */
export async function verifyTurnstileToken(
  token: string,
  remoteIp?: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || token.length === 0) return false;
  if (token.length > MAX_TOKEN_LENGTH) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  let result: SiteverifyResult;
  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS),
    });
    if (!response.ok) return false;
    result = (await response.json()) as SiteverifyResult;
  } catch {
    return false;
  }

  if (result.success !== true) return false;

  // A token minted for a different surface must not be accepted here.
  if (result.action !== TURNSTILE_ACTION) {
    console.warn(
      `[turnstile] rejected: action ${JSON.stringify(result.action)} is not ${JSON.stringify(TURNSTILE_ACTION)}`,
    );
    return false;
  }

  // Defence in depth: only this deployment's hostnames may produce tokens.
  const allowed = expectedHostnames();
  if (allowed.size > 0) {
    const hostname = result.hostname?.toLowerCase() ?? "";
    if (!allowed.has(hostname)) {
      console.warn(
        `[turnstile] rejected: hostname ${JSON.stringify(hostname)} is not in the allowlist`,
      );
      return false;
    }
  }

  return true;
}
