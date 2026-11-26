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

export function isTurnstileConfigured(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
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
