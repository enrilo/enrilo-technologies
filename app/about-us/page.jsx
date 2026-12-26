import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import aunshPhoto from "../assets/images/team/aunsh-patel.jpg";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, pageGraph, personId } from "@/lib/structuredData";

export const metadata = pageMetadata("/about-us");

const AT_A_GLANCE = [
  { label: "Founded", value: "2026" },
  { label: "Based in", value: "Vadodara, Gujarat, India" },
  { label: "Model", value: "Self-funded, hands-on" },
];

const VALUES = [
  {
    title: "Built around your work",
    text: "Software shaped to how your team already operates, not a template you're expected to adapt to.",
  },
  {
    title: "One team, start to finish",
    text: "You speak directly with the people writing the code, with no account manager relaying messages in between.",
  },
  {
    title: "Built to last",
    text: "We plan for years of upkeep, not a quick handoff and an exit.",
  },
];

const TEAM = [
  {
    name: "Aunsh Patel",
    role: "Co-Founder & CEO",
    bio: "Aunsh co-founded Enrilo Technologies in 2026 and, as CEO, guides what the company builds, who it builds for and how it grows, backed by 7+ years of building custom software. As a full stack developer, Aunsh brings experience across both web and mobile applications.",
    // A static image import. Without one, the card shows the person's initials.
    photo: aunshPhoto,
    linkedin: "https://www.linkedin.com/in/aunsh-patel/",
  },
  // Hidden for now: uncomment to show Shoaib again.
  // {
  //   name: "Shoaib Shaikh",
  //   role: "Co-Founder & CTO",
  //   bio: "Shoaib co-founded Enrilo Technologies in 2026 and, as CTO, leads how the company designs and builds its software. A full stack developer with 7+ years of experience, he brings deep backend expertise, from REST APIs and microservices to PostgreSQL.",
  //   // Photo to come: until then the card shows his initials.
  //   photo: null,
  //   linkedin: "https://www.linkedin.com/in/shoaib98/",
  // },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** Compact horizontal founder card: text on the left, a 3:4 portrait photo on the right. */
function FounderCard({ person }) {
  const initials = person.name.split(" ").map((w) => w[0]).join("");
  return (
    <article className="flex w-full max-w-[720px] flex-col-reverse gap-5 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:min-h-[260px] sm:flex-row sm:items-start sm:justify-between sm:p-7 lg:max-w-none">
      <div className="min-w-0 flex-1">
        <h3 className="font-serif font-semibold text-[1.45rem] leading-tight text-ink">{person.name}</h3>
        <p className="mt-1 font-serif text-[1.1rem] text-brassdark">{person.role}</p>
        <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[1rem] font-medium text-[#0A66C2] no-underline hover:underline">
          <LinkedInIcon />
          LinkedIn Profile
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        {person.bio && (
          <>
            <div className="my-4 h-px w-full bg-ink/10" />
            <p className="text-[1.06rem] text-ink2">{person.bio}</p>
          </>
        )}
      </div>
      {person.photo ? (
        <Image src={person.photo} alt={`${person.name}, ${person.role}`} sizes="180px" className="h-[240px] w-[180px] shrink-0 rounded-xl object-cover object-top" />
      ) : (
        <div aria-hidden="true" className="flex h-[240px] w-[180px] shrink-0 items-center justify-center rounded-xl bg-brass/15 font-serif text-[2rem] font-semibold text-brassdark">
          {initials}
        </div>
      )}
    </article>
  );
}

const h2Class = "text-[clamp(1.6rem,2.6vw,2.1rem)] text-ink";
const textClass = "max-w-[62ch] text-[1.18rem] text-ink2";

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={pageGraph("/about-us", {
          type: "AboutPage",
          extra: { mainEntity: { "@id": ORG_ID } },
          nodes: TEAM.filter((p) => p.photo).map((p) => ({
            "@type": "Person",
            "@id": personId(p.name),
            image: absoluteUrl(p.photo.src),
          })),
        })} />
      {/* INTRO */}
      <section className="bg-paper">
        <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-4">
            <h1 className="max-w-[26ch] text-[clamp(1.85rem,3.2vw,2.55rem)] text-ink">
              About Enrilo Technologies
            </h1>
            <p className={textClass}>
              Enrilo Technologies is a software company based in Vadodara,
              India, that builds custom web and mobile applications and its
              own product, AcadTracker, a CRM for study abroad and
              college-placement consultancies.
            </p>
          </div>
          <dl className="mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
            {AT_A_GLANCE.map((item) => (
              <div key={item.label} className="rounded-2xl bg-paper2 px-4 py-3.5">
                <dt className="text-[0.9rem] text-slatesoft">{item.label}</dt>
                <dd className="mt-0.5 font-serif font-semibold text-[1.08rem] text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* STORY + MISSION */}
      <section className="bg-paper2">
        <div className="mx-auto grid max-w-shell grid-cols-1 gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className={h2Class}>Our story</h2>
            <p className={`mt-4 ${textClass}`}>
              We started by building AcadTracker for study-abroad and
              college-placement consultancies who were running their business
              on spreadsheets and tools that were never built for how they
              actually work. Shaping the software around the business, rather
              than forcing the business to adapt, is still how we approach
              every project, whether it is our own product or something custom
              for you.
            </p>
            <p className={`mt-4 ${textClass}`}>
              Being self-funded means we pick projects we can genuinely do
              justice to, rather than stretching one team across more than it
              can handle well. That discipline is why the same people who
              scope your project are still the ones supporting it years later.
            </p>
          </div>
          <div>
            <h2 className={h2Class}>Our mission</h2>
            <p className="mt-4 rounded-2xl border-l-4 border-brass bg-white p-6 font-serif text-[1.25rem] text-ink shadow-sm">
              To shape software around the way a business already works,
              rather than forcing the business to adapt to the software.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-paper">
        <div className="mx-auto max-w-shell px-5 py-16 sm:px-8 sm:py-20">
          <h2 className={h2Class}>What we value</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                <h3 className="font-serif font-semibold text-[1.12rem] text-ink">{v.title}</h3>
                <p className="mt-1.5 text-[1.06rem] text-slate">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-paper2">
        <div className="mx-auto max-w-shell px-5 py-16 sm:px-8 sm:py-[72px]">
          <h2 className={h2Class}>Who we are</h2>
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-2">
            {TEAM.map((person) => (
              <li key={person.name} className="flex">
                <FounderCard person={person} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-shell flex-col items-start gap-5 px-5 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <h2 className="text-[clamp(1.5rem,2.4vw,1.95rem)] text-paper">Want to work with us?</h2>
          <TrackedLink next event="contact_click" eventParams={{ location: "about_us" }} href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[1.09rem] font-semibold text-ink no-underline shadow-lg shadow-brass/20 transition-colors hover:bg-[#c79549]">
            Get in touch
          </TrackedLink>
        </div>
      </section>
    </>
  );
}
