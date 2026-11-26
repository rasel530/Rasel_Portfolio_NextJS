/**
 * Cloudflare Turnstile — server-side token validation.
 *
 * Turnstile is a CAPTCHA-free bot check: the visitor normally sees nothing, and
 * Cloudflare issues a short-lived single-use token that the server verifies.
 *
 * Configuration (both optional):
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY  – public key, rendered into the widget
 *   TURNSTILE_SECRET_KEY            – server-only key, used below
 *
 * If TURNSTILE_SECRET_KEY is absent the endpoint behaves as before: the
 * honeypot still applies, but no challenge is required. That keeps the site
 * working out of the box — and means bot verification only exists once both
 * keys are set.
 *
 * Tokens are single-use and valid for roughly five minutes, so a token can
 * never be replayed against a second submission.
 */

const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Cloudflare rejects longer tokens outright; checked before the network call. */
const MAX_TOKEN_LENGTH = 2048;

/**
 * The public site key, but only when verification is genuinely active.
 *
 * Turnstile needs both keys to work, and each half on its own breaks something:
 *
 *  - secret only  → no widget renders, so every submission carries an empty
 *                   token and the server rejects all of them (form dead).
 *  - site key only → the widget renders but the server never verifies it, so
 *                   the visitor is challenged while nothing is actually
 *                   enforced (false sense of security).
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

/**
 * Returns true only when Cloudflare confirms the token. Any transport problem
 * fails closed — an unverified submission is rejected rather than delivered.
 */
export async function verifyTurnstileToken(
  token: string,
  remoteIp?: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token || token.length > MAX_TOKEN_LENGTH) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetch(SITEVERIFY_URL, { method: "POST", body });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}
