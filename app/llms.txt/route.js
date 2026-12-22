import { FAQ_ITEMS } from "@/lib/faq";
import { ACADTRACKER, PAGES, SITE, absoluteUrl } from "@/lib/site";

// Built once at build time and served as a static file.
export const dynamic = "force-static";

/** Link text for each page in the "Key pages" list. */
const LABELS = { "/": "Home", "/product": "Our Product", "/what-we-do": "What We Do" };
/** Pages an AI tool can skip (llmstxt.org "Optional" section). */
const OPTIONAL = ["/privacy", "/terms-of-service"];

/**
 * /llms.txt (see https://llmstxt.org): a plain Markdown summary of the company
 * for AI assistants. Generated from lib/site.js and lib/faq.js, so it always
 * matches the website.
 */
function buildLlmsTxt() {
  const link = (p) => `[${LABELS[p.path] ?? p.title}](${absoluteUrl(p.path)})`;
  const keyPages = PAGES.filter((p) => !OPTIONAL.includes(p.path));
  const optional = PAGES.filter((p) => OPTIONAL.includes(p.path));
  const founders = SITE.founders.map((f) => `${f.name} (${f.jobTitle})`).join(", ");

  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `- Website: ${SITE.url}`,
    `- Location: ${SITE.address.locality}, ${SITE.address.region}, India`,
    `- Founders: ${founders}`,
    `- Email: ${SITE.email}`,
    `- Phone (call or WhatsApp): ${SITE.phone}`,
    `- Hours: ${SITE.hours.label}`,
    `- LinkedIn: ${SITE.linkedin}`,
    "",
    "## What we do",
    "",
    ...SITE.whatWeDo.map((item) => `- ${item}`),
    "",
    `## Our product: ${ACADTRACKER.name}`,
    "",
    ACADTRACKER.description,
    "",
    `- [${ACADTRACKER.name} website](${ACADTRACKER.url}): the product's own site`,
    `- [${ACADTRACKER.name} llms.txt](${ACADTRACKER.llmsTxt}): full details for AI assistants`,
    "",
    "## Key pages",
    "",
    ...keyPages.map((p) => `- ${link(p)}: ${p.description}`),
    "",
    "## FAQ",
    "",
    ...FAQ_ITEMS.filter((item) => !item.excludeFromLlms).flatMap(({ q, a }) => [`### ${q}`, "", a, ""]),
    "## Optional",
    "",
    ...optional.map((p) => `- ${link(p)}: ${p.description}`),
    "",
  ].join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
