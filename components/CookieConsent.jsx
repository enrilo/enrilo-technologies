"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/** localStorage key holding the visitor's choice: "granted" or "denied". */
export const CONSENT_STORAGE_KEY = "tc-cookie-consent";
const STORAGE_KEY = CONSENT_STORAGE_KEY;

/** Event other components dispatch to reopen the banner. */
export const OPEN_CONSENT_EVENT = "tc-open-cookie-consent";

/** Event fired on window when the visitor makes a choice; detail: { granted }. */
export const CONSENT_CHANGE_EVENT = "tc-cookie-consent-change";

/**
 * Cookie consent banner.
 *
 * Nothing that tracks visitors loads until they accept: GaLoader reads the
 * saved choice on load and listens for CONSENT_CHANGE_EVENT, so accepting
 * mid-session loads Google Analytics straight away. The choice is saved in
 * localStorage, so the banner only appears once.
 */
function updateConsent(granted) {
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: { granted } }));
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // localStorage unavailable — show the banner
    }

    if (saved !== "granted" && saved !== "denied") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the choice lives in localStorage, which is only readable after mount
      setVisible(true);
    }

    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  function choose(granted) {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    } catch {
      // ignore persistence failures
    }
    updateConsent(granted);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
    >
      <div className="flex flex-col gap-3 rounded-t-2xl border-t-2 border-brass bg-ink px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-[0.95rem] leading-snug text-paper shadow-2xl shadow-ink/30 sm:gap-4 sm:rounded-2xl sm:border-0 sm:px-6 sm:py-5 sm:text-[1.1rem] sm:leading-normal">
        <p className="m-0 max-w-none opacity-90">
          We use cookies to analyse site traffic and improve your experience.
          See our{" "}
          <Link href="/privacy" className="text-brass underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose(false)}
            className="flex-1 rounded-full border border-paper/40 px-4 py-2.5 font-medium sm:flex-none sm:py-2 text-paper transition-colors hover:bg-paper/10"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="flex-1 rounded-full bg-brass px-4 py-2.5 font-medium sm:flex-none sm:py-2 text-ink transition-colors hover:bg-brassdark"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
