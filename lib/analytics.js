/**
 * The single place that sends Google Analytics events.
 * Never call window.gtag or push to window.dataLayer anywhere else.
 *
 * GA only loads in production builds after the visitor accepts cookies
 * (see components/GaLoader.jsx). Until then window.gtag does not exist
 * and trackEvent quietly does nothing.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
