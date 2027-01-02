import Image from "next/image";
import BookWalkthroughButton from "@/components/BookWalkthroughButton";
import acadtrackerLogo from "../assets/images/acadtracker/with-tagline/acadtrack-with-tagline-1920x1080.png";
import edmissionLogo from "../assets/images/clients/edmission-consulting-logo.png";
import Eyebrow from "@/components/Eyebrow";
import TrackedLink from "@/components/TrackedLink";
import { ACADTRACKER, pageMetadata } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, pageGraph } from "@/lib/structuredData";

export const metadata = pageMetadata("/product");

export default function ProductPage() {
  return (
    <>
      <JsonLd data={pageGraph("/product", {
          extra: {
            about: { "@type": "Organization", "@id": ACADTRACKER.id, name: ACADTRACKER.name, url: ACADTRACKER.url },
            mentions: { "@id": ORG_ID },
          },
        })} />
    <section className="bg-paper2" id="product">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-14 flex flex-col gap-4">
          <Eyebrow>Our Product</Eyebrow>
          <h1 className="max-w-[22ch] text-[clamp(1.85rem,3.2vw,2.55rem)] text-ink">
            AcadTracker, a CRM built for education consultancies.
          </h1>
        </div>
        <div>
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-xl shadow-ink/10">
              <TrackedLink event="acadtracker_click" eventParams={{ location: "product_image" }} href="https://www.acadtracker.com" target="_blank" rel="noopener noreferrer" className="block bg-ink">
                <Image src={acadtrackerLogo} alt="AcadTracker: empowering consultancies, simplifying admissions" priority={false} sizes="(max-width: 768px) 100vw, 700px" className="h-auto w-full object-contain" />
              </TrackedLink>

              <div className="p-6 sm:p-10">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="text-[1.5rem] font-serif font-semibold text-ink">
                    AcadTracker
                  </span>
                  <span className="ml-2 text-[0.95rem] text-slatesoft">
                    a product by Enrilo Technologies
                  </span>
                </div>
                <span className="rounded-full border border-brass bg-brass/10 px-3 py-1 text-[0.9rem] text-brassdark">
                  Live
                </span>
              </div>
              <p className="mb-2 max-w-[62ch] text-[1.12rem] text-slate">
                AcadTracker brings enquiries, applications, documents,
                and payments together in one place, built for
                study-abroad consultancies and domestic
                college-placement consultancies running across
                multiple branches.
              </p>
              <p className="mb-7 text-[1.12rem] text-slate">
                Learn more at{" "}
                <TrackedLink event="acadtracker_click" eventParams={{ location: "product_link" }} href="https://www.acadtracker.com" target="_blank" rel="noopener noreferrer" className="font-medium text-brassdark underline underline-offset-2">
                  acadtracker.com
                </TrackedLink>{" "}
                or follow AcadTracker on{" "}
                <a href="https://www.linkedin.com/showcase/acad-tracker" target="_blank" rel="noopener noreferrer" className="font-medium text-brassdark underline underline-offset-2">
                  LinkedIn
                </a>
                .
              </p>
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div className="rounded-2xl bg-paper2 p-5">
                  <h2 className="mb-2.5 text-[1.08rem] font-semibold font-sans text-slatesoft">
                    What it handles
                  </h2>
                  <ul className="m-0 list-disc space-y-2 pl-5 text-[1.09rem] text-ink2">
                    <li>Lead and applicant tracking, end to end</li>
                    <li>Student records and document management</li>
                    <li>College and university application pipelines</li>
                    <li>Employee and branch-level access</li>
                    <li>Payments and plan management</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-paper2 p-5">
                  <h2 className="mb-2.5 text-[1.08rem] font-semibold font-sans text-slatesoft">
                    Built for
                  </h2>
                  <ul className="m-0 list-disc space-y-2 pl-5 text-[1.09rem] text-ink2">
                    <li>Study abroad and overseas education agencies</li>
                    <li>Domestic & international college-placement consultancies</li>
                    <li>Multi-branch consultancy networks</li>
                    <li>Teams replacing spreadsheets or legacy CRMs</li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <BookWalkthroughButton className="inline-flex items-center gap-2 rounded-full bg-ink2 text-white px-6 py-3.5 text-[1.09rem] font-semibold no-underline shadow-lg shadow-ink/20 transition-colors hover:bg-ink" />
              </div>
              </div>

              <div className="border-t border-ink/10 bg-paper2 px-6 py-5 sm:px-10">
                <a href="https://www.edmissionconsulting.com/" target="_blank" rel="noopener noreferrer" aria-label="EdMission Consulting (opens in a new tab)" className="group flex flex-col items-start gap-3 no-underline sm:flex-row sm:items-center sm:gap-6">
                  <span className="text-[0.95rem] font-semibold uppercase tracking-wider text-slatesoft">
                    Used by
                  </span>
                  <Image src={edmissionLogo} alt="EdMission Consulting logo" sizes="160px" className="h-auto w-[160px] shrink-0" />
                  <span>
                    <span className="block font-serif font-semibold text-[1.08rem] text-ink">
                      EdMission Consulting
                    </span>
                    <span className="block text-[0.98rem] text-brassdark underline underline-offset-2 group-hover:text-ink">
                      edmissionconsulting.com
                    </span>
                  </span>
                </a>
              </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
