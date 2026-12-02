"use client";

import { useEffect, useRef, useState } from "react";
import { TURNSTILE_ACTION } from "@/lib/contact";

/**
 * Cloudflare Turnstile widget.
 *
 * Loads Cloudflare's script once, renders the widget explicitly (so it can be
 * reset after each submission — tokens are single-use), and reports the token
 * upward. Rendered only when a site key is configured, so the form keeps
 * working unchanged when Turnstile is switched off.
 */

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_ID = "cf-turnstile-script";
const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstile(): Promise<TurnstileApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile needs a browser"));
  }
  if (window.turnstile) return Promise.resolve(window.turnstile);

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(
      SCRIPT_ID,
    ) as HTMLScriptElement | null;
    const script = existing ?? document.createElement("script");

    script.addEventListener(
      "load",
      () => {
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error("Turnstile script loaded but API is missing"));
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => reject(new Error("Failed to load the Turnstile script")),
      { once: true },
    );

    if (!existing) {
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });
}

interface TurnstileWidgetProps {
  siteKey: string;
  /** Receives the token, or `null` when it expires or errors. */
  onToken: (token: string | null) => void;
  /** Increment to clear the widget and its token after a submission. */
  resetSignal: number;
  /**
   * Called when the challenge cannot load at all (blocked script, outage).
   * The form uses this to stop asking for a verification that will never
   * appear.
   */
  onFailure?: () => void;
}

export function TurnstileWidget({
  siteKey,
  onToken,
  resetSignal,
  onFailure,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);
  const onFailureRef = useRef(onFailure);
  const [failed, setFailed] = useState(false);

  // Keep the latest callbacks without re-rendering the widget.
  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  useEffect(() => {
    onFailureRef.current = onFailure;
  }, [onFailure]);

  useEffect(() => {
    let cancelled = false;

    loadTurnstile()
      .then((api) => {
        if (cancelled || widgetRef.current || !containerRef.current) return;
        const theme =
          document.documentElement.dataset.theme === "dark" ? "dark" : "light";
        widgetRef.current = api.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          action: TURNSTILE_ACTION,
          callback: (token: string) => onTokenRef.current(token),
          "expired-callback": () => onTokenRef.current(null),
          "error-callback": () => onTokenRef.current(null),
        });
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
          onFailureRef.current?.();
        }
      });

    return () => {
      cancelled = true;
      if (widgetRef.current && window.turnstile) {
        window.turnstile.remove(widgetRef.current);
        widgetRef.current = null;
      }
    };
  }, [siteKey]);

  // A fresh token is needed for every attempt.
  useEffect(() => {
    if (resetSignal === 0) return;
    if (widgetRef.current && window.turnstile) {
      window.turnstile.reset(widgetRef.current);
      onTokenRef.current(null);
    }
  }, [resetSignal]);

  if (failed) {
    return (
      <p className="text-sm text-danger">
        The verification widget could not load. Please refresh the page, or
        email directly using the address below.
      </p>
    );
  }

  return (
    <div>
      <div ref={containerRef} className="min-h-[65px]" />
      <p className="mt-1 text-xs text-body">
        Protected by Cloudflare Turnstile. No puzzle to solve.
      </p>
    </div>
  );
}
