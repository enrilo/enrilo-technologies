/**
 * The single source of truth for facts about Enrilo Technologies and for the
 * site's pages. Metadata, the sitemap, robots.txt, structured data and
 * llms.txt all read from here, so they can never disagree.
 *
 * Only put verified facts here. When a page's title or description changes,
 * also bump its date in lib/pageDates.js.
 */
export const SITE = {
  url: "https://www.enrilotechnologies.com",
  name: "Enrilo Technologies",
  locale: "en_US",
  language: "en",
  ogImageAlt: "Enrilo Technologies: software products and custom web & mobile apps",
  logo: "/icon-512.png",
  // Not registered yet, so no legal name. No founding date in structured data
  // (by choice), although the year is shown on the pages.
  email: "contactus@enrilotechnologies.com",
  // For WhatsApp messages and regular calls.
  phone: "+91 7016728055",
  address: {
    locality: "Vadodara",
    region: "Gujarat",
    country: "IN",
  },
  linkedin: "https://www.linkedin.com/company/enrilo-technologies",
  // Office hours as shown on the site (IST).
  hours: {
    label: "Mon to Sat, 10 AM to 6 PM IST",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "18:00",
    timeZone: "Asia/Kolkata",
  },
  founders: [
    {
      name: "Aunsh Patel",
      jobTitle: "Co-Founder & CEO",
      linkedin: "https://www.linkedin.com/in/aunsh-patel/",
    },
    // Hidden for now: uncomment to show Shoaib again.
    // {
    //   name: "Shoaib Shaikh",
    //   jobTitle: "Co-Founder & CTO",
    //   linkedin: "https://www.linkedin.com/in/shoaib98/",
    // },
  ],
  // The approved "what we are" sentence, as shown on the home and About pages.
  description:
    "Enrilo Technologies is a software company based in Vadodara, India, that builds custom web and mobile applications and its own product, AcadTracker, a CRM for study abroad and college-placement consultancies.",
  // Short description of the whole site (schema.org WebSite).
  siteDescription: "Software products and custom web and mobile application development.",
  areaServed: ["India", "Worldwide"],
  // The four lines of work, as listed on /what-we-do (used by llms.txt).
  whatWeDo: [
    "Software products: our own products, starting with AcadTracker",
    "Custom web application development (MERN stack, Next.js, PostgreSQL)",
    "Android and iOS mobile app development",
    "Ongoing support and maintenance",
  ],
  services: [
    {
      name: "Custom web and mobile application development",
      description:
        "Design and development of custom web applications, Android and iOS mobile apps, dashboards, portals, APIs, and integrations, built around a client's own workflow.",
    },
  ],
  // Topics we are an authority on (schema.org knowsAbout).
  knowsAbout: [
    "Custom software development",
    "Web application development",
    "Mobile application development",
    "CRM software",
    "Education consultancy software",
    "API integration",
    "Next.js",
    "MERN stack",
    "PostgreSQL",
  ],
};

/** Our product. Its own site is the main source of truth about it. */
export const ACADTRACKER = {
  name: "AcadTracker",
  url: "https://www.acadtracker.com",
  id: "https://www.acadtracker.com/#organization",
  llmsTxt: "https://www.acadtracker.com/llms.txt",
  linkedin: "https://www.linkedin.com/showcase/acad-tracker",
  description:
    "AcadTracker is a CRM for study abroad and domestic college-placement consultancies to manage leads, students, applications, employees, payments, and documents.",
};

/**
 * Every indexable page, in menu order. title: without the brand (the layout
 * template adds " | Enrilo Technologies"); absoluteTitle: used exactly as written.
 */
export const PAGES = [
  {
    path: "/",
    absoluteTitle: "Enrilo Technologies | Custom Web & Mobile Apps, AcadTracker",
    description:
      "Enrilo Technologies is a software company in Vadodara, India, building custom web and mobile apps and AcadTracker, a CRM for education consultancies.",
  },
  {
    path: "/about-us",
    title: "About Us",
    description:
      "A small, self-funded software team in India. How Enrilo Technologies started with AcadTracker, what we value, and why we build software around your work.",
  },
  {
    path: "/what-we-do",
    title: "Web & Mobile App Development",
    description:
      "Custom web apps, Android and iOS apps, our own software products, and long-term support, built by Enrilo Technologies in Next.js, MERN and PostgreSQL.",
  },
  {
    path: "/how-we-work",
    title: "How We Work",
    description:
      "How Enrilo Technologies runs a project in four steps: understand your work, design the fit, build, migrate and train, then support it for the long run.",
  },
  {
    path: "/product",
    title: "AcadTracker: Our CRM Product",
    description:
      "AcadTracker by Enrilo Technologies is a CRM for study abroad and college-placement consultancies: leads, applications, documents, payments and branches.",
  },
  {
    path: "/contact-us",
    title: "Contact Us",
    description:
      "Contact Enrilo Technologies about AcadTracker or a custom web or mobile app. Send us a message or email us, Mon to Sat, 10 AM to 6 PM IST.",
  },
  {
    path: "/faq",
    title: "FAQ",
    description:
      "Answers to common questions about Enrilo Technologies: who we are, our custom web and mobile app work, our product AcadTracker, and how to reach us.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How Enrilo Technologies collects, uses, and protects data through the enrilotechnologies.com website.",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service",
    description:
      "The terms for using the enrilotechnologies.com website, enquiries and walkthrough bookings, our custom software services, and AcadTracker.",
  },
];

/** Looks up a page by path; fails the build if it is missing. */
export function getPage(path) {
  const page = PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`lib/site.js: no entry in PAGES for "${path}"`);
  return page;
}

/** A page's full title as it appears in the browser tab and search results. */
export function fullTitle(page) {
  return page.absoluteTitle ?? `${page.title} | ${SITE.name}`;
}

/** Absolute URL for a site path. */
export function absoluteUrl(path) {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

/**
 * Builds a page's metadata from PAGES: title, description, canonical URL and
 * Open Graph tags. Next.js replaces (not merges) a parent's openGraph object,
 * so every page sets its own complete set here; otherwise subpages would
 * inherit the home page's og:title and og:url.
 */
export function pageMetadata(path) {
  const page = getPage(path);
  return {
    title: page.absoluteTitle ? { absolute: page.absoluteTitle } : page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      title: fullTitle(page),
      description: page.description,
      // The share card generated by app/opengraph-image.js. Listed here
      // because a page's own openGraph object drops the inherited image.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE.ogImageAlt }],
    },
  };
}
