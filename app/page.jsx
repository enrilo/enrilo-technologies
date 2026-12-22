import Link from "next/link";
import HeroSchematic from "@/components/HeroSchematic";
import TrackedLink from "@/components/TrackedLink";
import Eyebrow from "@/components/Eyebrow";
import { pageMetadata } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { pageGraph } from "@/lib/structuredData";

export const metadata = pageMetadata("/");

const linkClass = "mt-6 inline-flex w-fit items-center gap-2 text-[1.12rem] font-medium text-brassdark no-underline hover:underline";

/** A short block on the home page that leads to a section's own page. */
function Teaser({ id, bg, eyebrow, heading, children }) {
  return (
    <section className={bg} id={id}>
      <div className="mx-auto max-w-shell px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="max-w-[26ch] text-[clamp(1.85rem,3.2vw,2.55rem)] text-ink">{heading}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

const listClass = "m-0 mt-2 grid max-w-[68ch] list-disc grid-cols-1 gap-x-8 gap-y-2 pl-5 text-[1.12rem] text-ink2 sm:grid-cols-2";

export default function Home() {
  return (
    <>
      <JsonLd data={pageGraph("/")} />
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="absolute inset-0 bg-blueprint-grid bg-grid opacity-50"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent 92%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 92%)",
          }}
        />
        <div className="relative mx-auto grid max-w-shell grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:py-24">
          <div>
            <h1 className="max-w-[16ch] text-[clamp(2.3rem,4.6vw,3.6rem)]">
              Software built with the same care a craftsperson gives a tool.
            </h1>
            <p className="mt-5 max-w-[52ch] text-[1.22rem] font-medium text-paper">
              Enrilo Technologies is a software company based in Vadodara,
              India, that builds custom web and mobile applications and its
              own product, AcadTracker, a CRM for study abroad and
              college-placement consultancies.
            </p>
            <span className="mt-5 inline-flex w-fit font-semibold items-center rounded-full border border-paper/20 bg-paper/5 px-3.5 py-1.5 text-[0.95rem] tracking-wide text-paper sm:px-4 sm:text-[1.1rem]">
              Based in India, building for the world
            </span>
            <p className="mt-5 max-w-[48ch] text-[1.18rem] text-paper/80">
              We build our own software products alongside custom web and
              mobile applications for businesses whose day-to-day work does
              not fit neatly into off-the-shelf tools. AcadTracker, our CRM
              for education consultancies, is where our story began, not
              where it ends.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/what-we-do" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[1.09rem] font-semibold text-ink no-underline shadow-lg shadow-brass/20 transition-colors hover:bg-[#c79549]">
                What We Do
              </Link>
              <TrackedLink next event="contact_click" eventParams={{ location: "hero" }} href="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-[1.09rem] font-semibold text-paper no-underline transition-colors hover:border-paper hover:bg-paper/5">
                Get in touch
              </TrackedLink>
            </div>
            <dl className="mt-11 grid max-w-[48ch] grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-paper/10 bg-paper/5 px-4 py-3.5">
                <dt className="font-serif font-semibold text-[1.22rem] text-paper">2026</dt>
                <dd className="mt-0.5 text-[1.02rem] text-paper/60">
                  Year founded
                </dd>
              </div>
              <div className="rounded-2xl border border-paper/10 bg-paper/5 px-4 py-3.5">
                <dt className="font-serif font-semibold text-[1.22rem] text-paper">
                  Product + custom
                </dt>
                <dd className="mt-0.5 text-[1.02rem] text-paper/60">
                  Two sides of one team
                </dd>
              </div>
              <div className="col-span-2 rounded-2xl border border-paper/10 bg-paper/5 px-4 py-3.5 sm:col-span-1">
                <dt className="font-serif font-semibold text-[1.22rem] text-paper">
                  Web &amp; mobile
                </dt>
                <dd className="mt-0.5 text-[1.02rem] text-paper/60">
                  End to end, in-house
                </dd>
              </div>
            </dl>
          </div>
          <div className="mx-auto w-full max-w-[260px] md:max-w-none">
            <HeroSchematic />
          </div>
        </div>
      </section>

      <Teaser id="about" bg="bg-paper" eyebrow="About Us" heading="A small, self-funded team building one product of our own and custom software for clients.">
        <p className="max-w-[58ch] text-[1.18rem] text-ink2">
          We started by building AcadTracker for study-abroad and
          college-placement consultancies who were running their business on
          spreadsheets and tools that were never built for how they actually
          work.
        </p>
        <Link href="/about-us" className={linkClass}>
          Read more about us →
        </Link>
      </Teaser>

      <Teaser id="process" bg="bg-paper2" eyebrow="How We Work" heading="Four steps from the first call to daily use.">
        <ol className={listClass.replace("list-disc", "list-decimal")}>
          <li>Understand the work</li>
          <li>Design the fit</li>
          <li>Build, migrate, and train</li>
          <li>Support for the long run</li>
        </ol>
        <Link href="/how-we-work" className={linkClass}>
          Read more about how we work →
        </Link>
      </Teaser>

      <Teaser id="product" bg="bg-paper" eyebrow="Our Product" heading="AcadTracker, a CRM built for education consultancies.">
        <p className="max-w-[62ch] text-[1.18rem] text-ink2">
          AcadTracker brings enquiries, applications, documents, and payments
          together in one place, built for study-abroad consultancies and
          domestic college-placement consultancies running across multiple
          branches.
        </p>
        <Link href="/product" className={linkClass}>
          Read more about AcadTracker →
        </Link>
      </Teaser>

      <Teaser id="contact" bg="bg-paper2" eyebrow="Contact Us" heading="Let&apos;s talk about AcadTracker or a project of your own.">
        <p className="max-w-[58ch] text-[1.18rem] text-ink2">
          contactus@enrilotechnologies.com
          <br />
          Mon to Sat, 10 AM to 6 PM IST
        </p>
        <TrackedLink next event="contact_click" eventParams={{ location: "home_contact" }} href="/contact-us" className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[1.09rem] font-semibold text-ink no-underline shadow-lg shadow-brass/20 transition-colors hover:bg-[#c79549]">
          Contact Us
        </TrackedLink>
      </Teaser>
    </>
  );
}
