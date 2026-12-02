/**
 * Contact form validation, shared by the client form and the API route.
 *
 * The client uses it for immediate feedback; the route uses the same rules as
 * the authoritative check, so neither can drift from the other.
 */

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  /**
   * Honeypot field. Must always be empty — see `isHoneypotTripped`.
   *
   * The name is deliberately obscure. Calling it "company" made password
   * managers and autofill target it, which silently discarded real enquiries.
   */
  contactRef: string;
}

export type ContactFieldName = "name" | "email" | "message";
export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export type ContactValidationResult =
  | { ok: true; data: ContactFormValues }
  | { ok: false; errors: ContactFieldErrors };

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

/**
 * The Turnstile action for this form.
 *
 * Sent as the widget's `action`, echoed back by Cloudflare, and verified on the
 * server — so a token minted for a different surface cannot be replayed here.
 * Shared by the client widget and the API route.
 */
export const TURNSTILE_ACTION = "contact";

/** Deliberately permissive: reject obvious junk, not unusual-but-valid addresses. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(input: unknown): ContactValidationResult {
  const source =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};

  const name = asTrimmedString(source.name);
  const email = asTrimmedString(source.email);
  const message = asTrimmedString(source.message);
  const contactRef = asTrimmedString(source.contactRef);

  const errors: ContactFieldErrors = {};

  if (name.length < CONTACT_LIMITS.name.min) {
    errors.name = `Please enter your name (at least ${CONTACT_LIMITS.name.min} characters).`;
  } else if (name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Please keep your name under ${CONTACT_LIMITS.name.max} characters.`;
  }

  if (email.length === 0) {
    errors.email = "Please enter your email address.";
  } else if (
    email.length > CONTACT_LIMITS.email.max ||
    !EMAIL_PATTERN.test(email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Please write at least ${CONTACT_LIMITS.message.min} characters.`;
  } else if (message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Please keep your message under ${CONTACT_LIMITS.message.max} characters.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return { ok: true, data: { name, email, message, contactRef } };
}

/** True when the hidden field was filled in, which only a bot would do. */
export function isHoneypotTripped(values: ContactFormValues): boolean {
  return values.contactRef.length > 0;
}
