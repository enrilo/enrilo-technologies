import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import { FAQ_SECTIONS, faqQuestions } from "@/lib/faq";
import { formatDisplayDate, pageDate } from "@/lib/pageDates";
import { pageMetadata } from "@/lib/site";
import { pageGraph } from "@/lib/structuredData";

export const metadata = pageMetadata("/faq");

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/**
 * FAQ page. Each question is a native <details> row, so every answer is in
 * the server HTML and works without JavaScript; crawlers see all of it.
 */
export default function FaqPage() {
  return (
    <>
      <JsonLd data={pageGraph("/faq", { type: "FAQPage", extra: { mainEntity: faqQuestions() } })} />

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
          <h1 className="text-[clamp(1.9rem,3.4vw,2.4rem)] text-ink">Frequently asked questions</h1>
          <p className="mt-2 text-md font-semibold text-slate">
            Last updated: {formatDisplayDate(pageDate("/faq"))}
          </p>

          {FAQ_SECTIONS.map((section) => (
            <div key={section.title} className="mt-12">
              <h2 id={slug(section.title)} className="font-sans text-[1.4rem] font-semibold text-ink">
                {section.title}
              </h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
                {section.items.map((item) => (
                  <details key={item.q} className="group border-b border-ink/10 last:border-b-0">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 hover:bg-paper2/60 sm:px-6 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-serif text-[1.12rem] font-semibold text-ink">{item.q}</h3>
                      <span aria-hidden="true" className="mt-0.5 shrink-0 text-[1.4rem] leading-none text-brassdark transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-[1.08rem] text-ink2 sm:px-6">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl bg-paper2 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="font-serif text-[1.25rem] text-ink">Still have a question?</p>
            <TrackedLink next event="contact_click" eventParams={{ location: "faq" }} href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[1.09rem] font-semibold text-ink no-underline shadow-lg shadow-brass/20 transition-colors hover:bg-[#c79549]">
              Contact Us
            </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
