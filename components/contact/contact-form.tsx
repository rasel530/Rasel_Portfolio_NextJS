"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheckBig, Loader2, Send } from "lucide-react";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactFieldErrors,
} from "@/lib/contact";
import { buttonClass } from "@/components/ui/button";
import { TurnstileWidget } from "@/components/contact/turnstile-widget";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_CLASS =
  "w-full rounded-lg border bg-page px-3.5 py-2.5 text-sm text-ink transition-colors " +
  "placeholder:text-body/70 focus:border-accent aria-[invalid=true]:border-danger";
interface ContactFormProps {
  fallbackEmail: string;
  /** When present, a Turnstile token is required before submitting. */
  turnstileSiteKey?: string;
}

/**
 * Contact form.
 *
 * Validates with the same module the server uses, then reports the real
 * outcome. If server-side delivery is not configured the form says so and
 * points at the direct email address — it never claims a message was sent
 * when nothing was delivered.
 *
 * When a Turnstile site key is configured the widget is rendered and its token
 * sent with the submission; the server still verifies it independently.
 */
export function ContactForm({
  fallbackEmail,
  turnstileSiteKey,
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  // Bumping this clears the widget; a token is only valid for one attempt.
  const [turnstileReset, setTurnstileReset] = useState(0);
  // True when the challenge itself could not load, so asking for a token
  // would be an instruction the visitor cannot follow.
  const [captchaUnavailable, setCaptchaUnavailable] = useState(false);
  const prefix = useId();

  const fieldId = (name: string) => `${prefix}-${name}`;
  const errorId = (name: string) => `${prefix}-${name}-error`;

  /** Moves focus to the first invalid control so the error is announced. */
  const focusFirstInvalid = () => {
    window.requestAnimationFrame(() => {
      const invalid = document.querySelector<HTMLElement>(
        'form [aria-invalid="true"]',
      );
      invalid?.focus();
    });
  };

  const fail = (message: string, fieldErrors: ContactFieldErrors = {}) => {
    setStatus("error");
    setErrors(fieldErrors);
    setFeedback(message);
    if (Object.keys(fieldErrors).length > 0) focusFirstInvalid();
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      contactRef: String(data.get("contactRef") ?? ""),
    };

    const local = validateContact(values);
    if (!local.ok) {
      fail("Please correct the highlighted fields.", local.errors);
      return;
    }

    if (turnstileSiteKey && captchaUnavailable) {
      fail(
        `The verification couldn't load, so nothing has been sent. Your message is still in the box — email ${fallbackEmail} and it will reach me.`,
      );
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      fail(
        "Please complete the verification just above the button, then send again.",
      );
      return;
    }

    setStatus("submitting");
    setErrors({});
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken: turnstileToken ?? "" }),
      });

      const payload: {
        ok?: boolean;
        error?: string;
        fields?: ContactFieldErrors;
        fallbackEmail?: string;
      } | null = await response.json().catch(() => null);

      if (response.ok && payload?.ok) {
        form.reset();
        setTurnstileReset((count) => count + 1);
        setStatus("success");
        setFeedback(
          "Thanks — your message has been sent. I'll get back to you shortly.",
        );
        return;
      }

      // The token was missing, expired or rejected. Clear it so a fresh one is
      // issued rather than resubmitting a token that can never pass.
      if (payload?.error === "captcha_failed") {
        setTurnstileReset((count) => count + 1);
        fail(
          "The bot check didn't pass. Please run the verification again and resend.",
        );
        return;
      }

      // The honeypot fired. The server refuses rather than pretending success,
      // because autofill can trip it for a real person.
      if (payload?.error === "honeypot") {
        fail(
          `That submission couldn't be verified, so nothing was sent. Please email ${payload?.fallbackEmail ?? fallbackEmail} instead.`,
        );
        return;
      }

      if (response.status === 400 && payload?.fields) {
        fail("Please correct the highlighted fields.", payload.fields);
        return;
      }

      // Any failure after the request was sent has already consumed the token
      // server-side, so the widget is cleared for the next attempt.
      if (response.status === 503) {
        setTurnstileReset((count) => count + 1);
        fail(
          `This deployment can't send messages yet. Please email ${
            payload?.fallbackEmail ?? fallbackEmail
          } instead.`,
        );
        return;
      }

      setTurnstileReset((count) => count + 1);
      fail(
        `Something went wrong while sending. Please try again, or email ${fallbackEmail}.`,
      );
    } catch {
      setTurnstileReset((count) => count + 1);
      fail(
        `The message couldn't be sent — please check your connection, or email ${fallbackEmail}.`,
      );
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Honeypot: hidden from sight and from assistive technology, and
          skipped by keyboard navigation. Only automated submissions fill it. */}
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden">
        <label htmlFor={fieldId("contactRef")}>Leave this field empty</label>
        <input
          id={fieldId("contactRef")}
          name="contactRef"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("name")}
            className="block text-sm font-medium text-ink"
          >
            Your name
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name.max}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={cn(FIELD_CLASS, "mt-2", !errors.name && "border-field")}
          />
          {errors.name && (
            <p id={errorId("name")} className="mt-2 text-sm text-danger">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={fieldId("email")}
            className="block text-sm font-medium text-ink"
          >
            Your email
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={CONTACT_LIMITS.email.max}
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={cn(
              FIELD_CLASS,
              "mt-2",
              !errors.email && "border-field",
            )}
          />
          {errors.email && (
            <p id={errorId("email")} className="mt-2 text-sm text-danger">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={fieldId("message")}
          className="block text-sm font-medium text-ink"
        >
          Your message
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={5}
          maxLength={CONTACT_LIMITS.message.max}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? errorId("message") : undefined}
          className={cn(
            FIELD_CLASS,
            "mt-2 resize-y",
            !errors.message && "border-field",
          )}
        />
        {errors.message && (
          <p id={errorId("message")} className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        )}
      </div>

      {turnstileSiteKey ? (
        <TurnstileWidget
          siteKey={turnstileSiteKey}
          onToken={setTurnstileToken}
          resetSignal={turnstileReset}
          onFailure={() => setCaptchaUnavailable(true)}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClass("primary", "md")}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="text-sm text-body">
          Or email{" "}
          <a
            href={`mailto:${fallbackEmail}`}
            className="font-medium text-accent hover:underline underline-offset-4"
          >
            {fallbackEmail}
          </a>
        </p>
      </div>

      {/* One live region covers every outcome. `role="status"` is polite so it
          does not interrupt; errors inside it are still announced. */}
      <div role="status" aria-live="polite" className="empty:hidden">
        {feedback && (
          <div
            className={cn(
              "flex items-start gap-2.5 rounded-lg border p-3.5 text-sm",
              status === "success"
                ? "border-success/40 bg-surface text-success"
                : "border-danger/40 bg-surface text-danger",
            )}
          >
            {status === "success" ? (
              <CircleCheckBig
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <CircleAlert
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            )}
            <span>{feedback}</span>
          </div>
        )}
      </div>
    </form>
  );
}
