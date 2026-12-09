"use client";

import { useEffect, useRef } from "react";

/**
 * Spam protection for the lead forms.
 *
 * 1. Honeypot: an input real visitors never see or fill. Bots that fill every
 *    field get caught by nexon (field name `_gotcha`).
 * 2. Cloudflare Turnstile: shown only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is
 *    set. Its token goes to nexon, which checks it with Cloudflare.
 */

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const SCRIPT_ID = "cf-turnstile-script";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function loadTurnstile(): Promise<TurnstileApi> {
  return new Promise((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")),
    );
    script.addEventListener("error", () => reject(new Error("Turnstile failed to load")));
  });
}

interface SpamProtectionProps {
  honeypot: string;
  onHoneypotChange: (value: string) => void;
  onToken: (token: string) => void;
  /** Change this number to get a fresh token (each token works once). */
  resetKey?: number;
  theme?: "light" | "dark" | "auto";
}

export default function SpamProtection({
  honeypot,
  onHoneypotChange,
  onToken,
  resetKey = 0,
  theme = "dark",
}: SpamProtectionProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !boxRef.current) return;
    let widgetId: string | null = null;
    let cancelled = false;
    onTokenRef.current("");

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !boxRef.current) return;
        widgetId = turnstile.render(boxRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme,
          callback: (token: string) => onTokenRef.current(token),
          "expired-callback": () => onTokenRef.current(""),
          "error-callback": () => onTokenRef.current(""),
        });
      })
      .catch((err) => console.error(err));

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [resetKey, theme]);

  return (
    <>
      {/* Honeypot: off-screen, not focusable, ignored by password managers. */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
      >
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input
          id="_gotcha"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => onHoneypotChange(e.target.value)}
        />
      </div>
      {TURNSTILE_SITE_KEY && <div ref={boxRef} className="min-h-[65px]" />}
    </>
  );
}
