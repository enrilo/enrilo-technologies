/**
 * FAQ content for /faq. The visible page and its FAQPage structured data are
 * both built from this one list, so they can never differ.
 *
 * Answers are plain text and written to make sense on their own, because AI
 * assistants often quote a single answer. Only use verified facts. When this
 * file changes, bump "/faq" in lib/pageDates.js.
 */
import { SITE } from "@/lib/site";

export const FAQ_SECTIONS = [
  {
    title: "About Enrilo Technologies",
    items: [
      {
        q: "What is Enrilo Technologies?",
        a: "Enrilo Technologies is a software company based in Vadodara, India, that builds custom web and mobile applications and its own product, AcadTracker, a CRM for study abroad and college-placement consultancies.",
      },
      {
        q: "Where is Enrilo Technologies based?",
        a: "Enrilo Technologies is based in Vadodara, Gujarat, India, and works with businesses in India and around the world.",
      },
      {
        q: "Who founded Enrilo Technologies?",
        // Hidden for now: restore this answer (and remove the one below) to show Shoaib again.
        // a: "Enrilo Technologies was co-founded in 2026 by Aunsh Patel, the company's CEO, and Shoaib Shaikh, its CTO. Both are full stack developers with 7+ years of experience in custom software development.",
        a: "Enrilo Technologies was co-founded in 2026 by Aunsh Patel, the company's CEO, a full stack developer with 7+ years of experience in custom software development.",
      },
      {
        q: "Is Enrilo Technologies self-funded?",
        a: "Yes. Enrilo Technologies is self-funded, which means it takes on only the projects it can do justice to, and the same people who scope a project stay on to support it.",
      },
    ],
  },
  {
    title: "Services",
    items: [
      {
        q: "What services does Enrilo Technologies offer?",
        a: "Enrilo Technologies offers four services: its own software products (starting with AcadTracker), custom web application development, Android and iOS mobile app development, and ongoing support and maintenance for the software it builds.",
      },
      {
        q: "What kinds of web applications does Enrilo Technologies build?",
        a: "Enrilo Technologies builds customer and client portals, internal tools and admin dashboards, booking and workflow systems, and company and product websites, designed around how each business already works.",
      },
      {
        q: "Does Enrilo Technologies build mobile apps?",
        a: "Yes. Enrilo Technologies builds Android and iOS apps, including field and operations apps for teams away from a desk, customer-facing apps, and apps that sync with an existing web platform. It also helps with publishing and app store listings.",
      },
      {
        q: "Which technologies does Enrilo Technologies use?",
        a: "Enrilo Technologies builds web applications with the MERN stack and Next.js, backed by PostgreSQL, so they load fast, hold up under real traffic, and are easy for another engineer to pick up later.",
      },
      {
        q: "Does Enrilo Technologies support software after launch?",
        a: "Yes. After launch, Enrilo Technologies keeps maintaining and improving what it builds: bug fixes, uptime monitoring, ongoing feature improvements and onboarding for new team members, with a direct line to the people who built it.",
      },
    ],
  },
  {
    title: "How we work",
    items: [
      {
        q: "How does a project with Enrilo Technologies work?",
        a: "Every project follows four steps: understand how your work moves today, design the software around your existing process, build in short cycles while migrating your data and training your team, and then support it for the long run.",
      },
      {
        q: "Will I speak directly with the developers?",
        a: "Yes. At Enrilo Technologies you speak directly with the people writing the code, with no account manager relaying messages in between.",
      },
    ],
  },
  {
    title: "AcadTracker",
    items: [
      {
        q: "What is AcadTracker?",
        a: "AcadTracker is a CRM built by Enrilo Technologies for study abroad and domestic college-placement consultancies. It brings enquiries, applications, documents and payments together in one place. Learn more at www.acadtracker.com.",
      },
      {
        q: "Who is AcadTracker for?",
        a: "AcadTracker is built for study abroad and overseas education agencies, domestic and international college-placement consultancies, multi-branch consultancy networks, and teams replacing spreadsheets or legacy CRMs.",
      },
      {
        q: "What does AcadTracker handle?",
        a: "AcadTracker handles lead and applicant tracking, student records and document management, college and university application pipelines, employee and branch-level access, and payments and plan management.",
      },
      {
        q: "Who uses AcadTracker?",
        // Names a client, which the owner wants kept out of llms.txt.
        excludeFromLlms: true,
        a: "AcadTracker is built for study abroad, overseas education and college-placement consultancies, including multi-branch networks. EdMission Consulting (edmissionconsulting.com) is one of the consultancies using it.",
      },
      {
        q: "How can I see AcadTracker in action?",
        a: "You can book a free walkthrough of AcadTracker from the Our Product page on this website, or visit www.acadtracker.com.",
      },
    ],
  },
  {
    title: "Contact",
    items: [
      {
        q: "How can I contact Enrilo Technologies?",
        a: `You can send a message through the contact form on the Contact Us page, email ${SITE.email}, or call or WhatsApp ${SITE.phone}. The team is available Monday to Saturday, 10 AM to 6 PM IST.`,
      },
    ],
  },
];

/** Every question, in page order. */
export const FAQ_ITEMS = FAQ_SECTIONS.flatMap((section) => section.items);

/** schema.org Question nodes for the FAQPage structured data. */
export function faqQuestions() {
  return FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  }));
}
