import { NextResponse } from "next/server";
import { contact } from "@/data/portfolio";
import { isHoneypotTripped, validateContact } from "@/lib/contact";
import {
  clientIp,
  isTurnstileConfigured,
  verifyTurnstileToken,
} from "@/lib/turnstile";

/**
 * Contact endpoint.
 *
 * Delivery requires two environment variables; without them the route reports
 * `not_configured` rather than pretending a message was delivered. The client
 * turns that into a clear message plus the direct email fallback.
 *
 *   RESEND_API_KEY        – Resend API key (server-side only)
 *   CONTACT_FROM_EMAIL    – a verified sender, e.g. "Portfolio <hello@domain>"
 *   CONTACT_TO_EMAIL      – optional; defaults to the published address
 *
 * Bot protection is layered, strongest first:
 *   1. TURNSTILE_SECRET_KEY set → Cloudflare Turnstile token is required and
 *      verified before anything is sent.
 *   2. Always → a filled honeypot is accepted silently and delivers nothing.
 *
 * Message bodies are never logged. Failures are reported by status only.
 */
export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad_request" },
      { status: 400 },
    );
  }

  const result = validateContact(payload);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "validation", fields: result.errors },
      { status: 400 },
    );
  }

  // Honeypot tripped. Never report success: a password manager can autofill
  // this field for a real person, and an `ok` would tell them their message
  // was delivered when it was discarded. Say plainly that nothing was sent.
  if (isHoneypotTripped(result.data)) {
    return NextResponse.json(
      { ok: false, error: "honeypot", fallbackEmail: contact.email },
      { status: 400 },
    );
  }

  // Bot verification. Enforced only once a Turnstile secret is configured, so
  // the form keeps working before the keys exist.
  if (isTurnstileConfigured()) {
    const raw = payload as Record<string, unknown>;
    const token =
      typeof raw.turnstileToken === "string" ? raw.turnstileToken : "";
    const verified = await verifyTurnstileToken(token, clientIp(request));

    if (!verified) {
      return NextResponse.json(
        { ok: false, error: "captcha_failed" },
        { status: 400 },
      );
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? contact.email;

  if (!apiKey || !from) {
    return NextResponse.json(
      {
        ok: false,
        error: "not_configured",
        fallbackEmail: contact.email,
      },
      { status: 503 },
    );
  }

  const { name, email, message } = result.data;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "send_failed" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 },
    );
  }
}
