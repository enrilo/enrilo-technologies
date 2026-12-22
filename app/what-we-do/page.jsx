import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import Eyebrow from "@/components/Eyebrow";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Web & Mobile App Development",
  description:
    "Custom web apps, Android and iOS apps, our own software products, and long-term support, built by Enrilo Technologies in Next.js, MERN and PostgreSQL.",
  path: "/what-we-do",
});

export default function WhatWeDoPage() {
  return (
    <section className="bg-paper2" id="services">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-14 flex flex-col gap-4">
          <Eyebrow>What We Do</Eyebrow>
          <h1 className="max-w-[26ch] text-[clamp(1.85rem,3.2vw,2.55rem)] text-ink">
            Products, web builds, mobile apps, and the support that
            follows.
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-6">
          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
              <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brass/15 font-serif font-semibold text-[1.13rem] text-brassdark">
                01
              </span>
              <h2 className="font-serif text-[1.4rem] text-ink">
                Software Products
              </h2>
              <p className="mt-3 max-w-[68ch] text-[1.13rem] text-ink2">
                We build and run our own products, so we hit every
                rough edge ourselves long before a client ever would.
                AcadTracker is the first: a CRM for study-abroad and
                domestic education consultancies that covers everything
                from the first enquiry to a confirmed admission. It is
                a business we operate day to day, not a side project,
                so every feature has to earn its place before it ships.
              </p>
              <ul className="m-0 mt-4 grid grid-cols-1 gap-x-8 gap-y-2 list-disc pl-5 text-[1.08rem] text-ink2 sm:grid-cols-2">
                <li>Lead and applicant tracking, end to end</li>
                <li>Student records and document management</li>
                <li>Multi-branch and multi-user access</li>
                <li>Payments and plan management</li>
              </ul>
              <Link href="/product" className="mt-5 inline-flex items-center gap-2 text-[1.12rem] font-medium text-brassdark no-underline hover:underline">
                More about AcadTracker →
              </Link>
            </div>

            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
              <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brass/15 font-serif font-semibold text-[1.13rem] text-brassdark">
                02
              </span>
              <h2 className="font-serif text-[1.4rem] text-ink">
                Web Development
              </h2>
              <p className="mt-3 max-w-[68ch] text-[1.13rem] text-ink2">
                When off-the-shelf tools fall short, we design and build
                the web application your business actually runs on. We
                work in the MERN stack and Next.js, backed by
                PostgreSQL, so what you get loads fast, holds up under
                real traffic, and is easy for another engineer to pick
                up down the line.
              </p>
              <ul className="m-0 mt-4 grid grid-cols-1 gap-x-8 gap-y-2 list-disc pl-5 text-[1.08rem] text-ink2 sm:grid-cols-2">
                <li>Customer and client portals</li>
                <li>Internal tools and admin dashboards</li>
                <li>Booking and workflow systems</li>
                <li>Company and product websites</li>
              </ul>
              <TrackedLink next event="contact_click" eventParams={{ location: "what_we_do" }} href="/contact-us" className="mt-5 inline-flex items-center gap-2 text-[1.12rem] font-medium text-brassdark no-underline hover:underline">
                Tell us what you need →
              </TrackedLink>
            </div>

            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
              <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brass/15 font-serif font-semibold text-[1.13rem] text-brassdark">
                03
              </span>
              <h2 className="font-serif text-[1.4rem] text-ink">
                Mobile Development
              </h2>
              <p className="mt-3 max-w-[68ch] text-[1.13rem] text-ink2">
                For teams and customers who need it in their pocket, we
                build Android and iOS apps that feel genuinely native
                rather than a website wrapped in an app shell, for
                field teams working away from a desk and for
                customer-facing apps people open every day.
              </p>
              <ul className="m-0 mt-4 grid grid-cols-1 gap-x-8 gap-y-2 list-disc pl-5 text-[1.08rem] text-ink2 sm:grid-cols-2">
                <li>Field and operations apps</li>
                <li>Customer-facing apps</li>
                <li>Apps that sync with your existing web platform</li>
                <li>Publishing and app store listing support</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
              <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brass/15 font-serif font-semibold text-[1.13rem] text-brassdark">
                04
              </span>
              <h2 className="font-serif text-[1.4rem] text-ink">
                Support &amp; Maintenance
              </h2>
              <p className="mt-3 max-w-[68ch] text-[1.13rem] text-ink2">
                Launch is where the relationship starts, not where it
                ends. We keep maintaining and improving what we build:
                fixing issues, shipping small improvements, and adjusting
                as your business changes, with a direct line to the
                person who actually knows your project, instead of a
                ticket queue.
              </p>
              <ul className="m-0 mt-4 grid grid-cols-1 gap-x-8 gap-y-2 list-disc pl-5 text-[1.08rem] text-ink2 sm:grid-cols-2">
                <li>Bug fixes and uptime monitoring</li>
                <li>Ongoing feature improvements</li>
                <li>Onboarding for new team members</li>
                <li>A direct line to your original team</li>
              </ul>
            </div>
        </div>
      </div>
    </section>
  );
}
