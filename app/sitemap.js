import { PAGES, absoluteUrl } from "@/lib/site";
import { pageDate } from "@/lib/pageDates";

// Built from the page list and each page's real last-changed date (never the
// build time). changeFrequency and priority are left out: Google ignores them.
export default function sitemap() {
  return PAGES.map(({ path }) => ({
    url: absoluteUrl(path),
    lastModified: pageDate(path),
  }));
}
