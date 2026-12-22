import { ACADTRACKER, SITE, absoluteUrl, fullTitle, getPage } from "@/lib/site";
import { pageDate } from "@/lib/pageDates";

/**
 * schema.org JSON-LD for the site, built only from lib/site.js and
 * lib/pageDates.js so it can never disagree with the pages.
 *
 * IDs:
 * - the Organization's "@id" must stay exactly
 *   https://www.enrilotechnologies.com/#organization, because acadtracker.com
 *   references it as AcadTracker's parentOrganization.
 * - no foundingDate (by choice) and no legalName (not registered yet).
 */
export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

function slug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** Each founder's stable id, anchored on the About Us page. */
export function personId(name) {
  return `${absoluteUrl("/about-us")}#${slug(name)}`;
}

function founder(person) {
  return {
    "@type": "Person",
    "@id": personId(person.name),
    name: person.name,
    jobTitle: person.jobTitle,
    sameAs: [person.linkedin],
    worksFor: { "@id": ORG_ID },
  };
}

/** Site-wide graph: the Organization and the WebSite. Rendered in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}${SITE.logo}`,
          width: 512,
          height: 512,
        },
        description: SITE.description,
        email: SITE.email,
        telephone: SITE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.address.locality,
          addressRegion: SITE.address.region,
          addressCountry: SITE.address.country,
        },
        areaServed: SITE.areaServed.map((name) => ({
          "@type": name === "Worldwide" ? "Place" : "Country",
          name,
        })),
        sameAs: [SITE.linkedin],
        founder: SITE.founders.map(founder),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: SITE.email,
          telephone: SITE.phone,
          availableLanguage: ["English"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: SITE.hours.days,
            // India Standard Time (UTC+05:30).
            opens: `${SITE.hours.opens}:00+05:30`,
            closes: `${SITE.hours.closes}:00+05:30`,
          },
        },
        knowsAbout: SITE.knowsAbout,
        makesOffer: SITE.services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", ...service, provider: { "@id": ORG_ID } },
        })),
        // AcadTracker is described in full on its own site; acadtracker.com
        // points back here with parentOrganization.
        subOrganization: {
          "@type": "Organization",
          "@id": ACADTRACKER.id,
          name: ACADTRACKER.name,
          url: ACADTRACKER.url,
          description: ACADTRACKER.description,
          sameAs: [ACADTRACKER.linkedin],
          parentOrganization: { "@id": ORG_ID },
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        description: SITE.siteDescription,
        publisher: { "@id": ORG_ID },
        inLanguage: SITE.language,
      },
    ],
  };
}

/**
 * The graph for one page: a WebPage (or AboutPage, ContactPage) with its own
 * dateModified, plus a Home > Page breadcrumb on every page except the home page.
 *
 * type: schema.org page type. extra: fields merged into the page node.
 * nodes: further nodes for the same graph (e.g. a founder's photo).
 */
export function pageGraph(path, { type = "WebPage", extra = {}, nodes: moreNodes = [] } = {}) {
  const page = getPage(path);
  const url = absoluteUrl(path);
  const isHome = path === "/";
  const nodes = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: fullTitle(page),
      description: page.description,
      inLanguage: SITE.language,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      dateModified: pageDate(path),
      ...(isHome ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      ...extra,
    },
  ];
  if (!isHome) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: page.title ?? fullTitle(page), item: url },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": [...nodes, ...moreNodes] };
}

/** Serialises JSON-LD safely for a <script> tag (no "</script>" breakout). */
export function jsonLdString(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
