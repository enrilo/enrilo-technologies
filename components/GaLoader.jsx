"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { CONSENT_CHANGE_EVENT, CONSENT_STORAGE_KEY } from "@/components/CookieConsent";

// Inlined at build time from NEXT_PUBLIC_GA_ID (see .env.local.example).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const ENABLED = process.env.NODE_ENV === "production" && Boolean(GA_ID);

function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

/**
 * Loads Google Analytics (GA4, gtag.js) only in production builds and only
 * after the visitor accepts cookies, including when they accept mid-session.
 */
export default function GaLoader() {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    if (!ENABLED) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the choice lives in localStorage, which is only readable after mount
    setGranted(hasConsent());

    const onChange = (e) => {
      if (e.detail?.granted) {
        setGranted(true);
      } else if (typeof window.gtag === "function") {
        // A loaded gtag.js can't be unloaded; reload so withdrawn consent takes effect now.
        window.location.reload();
      }
    };
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, []);

  if (!ENABLED || !granted) return null;
  return <GoogleAnalytics gaId={GA_ID} />;
}
