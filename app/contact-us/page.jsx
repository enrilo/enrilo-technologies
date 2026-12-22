import ContactForm from "@/components/ContactForm";
import Eyebrow from "@/components/Eyebrow";
import { pageMetadata } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, pageGraph } from "@/lib/structuredData";

export const metadata = pageMetadata("/contact-us");

export default function ContactUsPage() {
  return (
    <>
      <JsonLd data={pageGraph("/contact-us", { type: "ContactPage", extra: { mainEntity: { "@id": ORG_ID } } })} />
    <section className="bg-paper" id="contact">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-14 flex flex-col gap-4">
          <Eyebrow>Contact Us</Eyebrow>
          <h1 className="max-w-[22ch] text-[clamp(1.85rem,3.2vw,2.55rem)] text-ink">
            Let&apos;s talk about AcadTracker or a project of your own.
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_320px]">
          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
          <div className="rounded-3xl bg-paper2 p-6 sm:p-8">
            <h2 className="font-serif font-semibold text-[1.13rem] text-ink">Direct</h2>
            <p className="mb-1.5 text-[1.09rem] text-slate">
              contactus@enrilotechnologies.com
            </p>
            <p className="mb-1.5 text-[1.09rem] text-slate">
              <a href="https://www.linkedin.com/in/aunsh-patel/" target="_blank" rel="noopener noreferrer" className="text-brassdark underline underline-offset-2">
                Aunsh Patel on LinkedIn
              </a>
            </p>
            <p className="mb-1.5 text-[1.09rem] text-slate">
              <a href="https://www.linkedin.com/in/shoaib98/" target="_blank" rel="noopener noreferrer" className="text-brassdark underline underline-offset-2">
                Shoaib Shaikh on LinkedIn
              </a>
            </p>
            <p className="mb-7 text-[1.09rem] text-slate">
              Mon to Sat, 10 AM to 6 PM IST
            </p>
            <h2 className="font-serif font-semibold text-[1.13rem] text-ink">
              Based in
            </h2>
            <p className="mb-7 text-[1.09rem] text-slate">India</p>
            <h2 className="font-serif font-semibold text-[1.13rem] text-ink">
              Enrilo Technologies
            </h2>
            <p className="mb-7 text-[1.09rem] text-slate">
              <a href="https://www.linkedin.com/company/enrilo-technologies" target="_blank" rel="noopener noreferrer" className="text-brassdark underline underline-offset-2">
                LinkedIn Page
              </a>
            </p>
            <h2 className="font-serif font-semibold text-[1.13rem] text-ink">
              AcadTracker, our product
            </h2>
            <p className="mb-1.5 text-[1.09rem] text-slate">
              <a href="https://www.acadtracker.com" target="_blank" rel="noopener noreferrer" className="text-brassdark underline underline-offset-2">
                acadtracker.com
              </a>
            </p>
            <p className="mb-1.5 text-[1.09rem] text-slate">
              <a href="https://www.linkedin.com/showcase/acad-tracker" target="_blank" rel="noopener noreferrer" className="text-brassdark underline underline-offset-2">
                LinkedIn Page
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
