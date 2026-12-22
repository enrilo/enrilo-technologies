import { PAGES } from "@/lib/site";

/**
 * The date each page's content last changed (YYYY-MM-DD).
 *
 * Used for the sitemap's lastModified, the visible "Last Updated On" lines on
 * the legal pages, and dateModified in structured data. Never use the build
 * time.
 *
 * RULE: whenever a page's content, title or description changes, set its date
 * here to the day the change goes live.
 */
export const PAGE_DATES = {
  "/": "2026-12-22",
  "/about-us": "2026-12-22",
  "/what-we-do": "2026-12-22",
  "/how-we-work": "2026-12-22",
  "/product": "2026-12-22",
  "/contact-us": "2026-12-22",
  "/faq": "2026-12-22",
  "/privacy": "2026-09-08",
  "/terms-of-service": "2026-12-03",
};

// Fail the build if a page is missing a date, or a date is malformed.
for (const { path } of PAGES) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(PAGE_DATES[path] ?? "")) {
    throw new Error(`lib/pageDates.js: missing or invalid date for "${path}"`);
  }
}

/** A page's last-changed date as YYYY-MM-DD. */
export function pageDate(path) {
  return PAGE_DATES[path];
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-03" -> "3 December, 2026" (the style used on the legal pages). */
export function formatDisplayDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]}, ${year}`;
}
