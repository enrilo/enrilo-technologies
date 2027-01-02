import ContactForm from "@/components/ContactForm";
import Eyebrow from "@/components/Eyebrow";
import TrackedLink from "@/components/TrackedLink";
import { ACADTRACKER, SITE, pageMetadata } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, pageGraph } from "@/lib/structuredData";

export const metadata = pageMetadata("/contact-us");

const groupTitle = "text-[0.85rem] font-semibold uppercase tracking-wider text-slatesoft";
const linkClass = "text-brassdark underline underline-offset-2 hover:text-ink";

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
const MailIcon = () => <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>;
const PhoneIcon = () => <Icon><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Icon>;
const ClockIcon = () => <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
const PinIcon = () => <Icon><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></Icon>;

/** One contact detail: a small brass icon, a grey label, and the value. */
function DetailRow({ icon, label, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brassdark">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[0.88rem] text-slatesoft">{label}</span>
        <span className="block break-words text-[1.04rem] text-ink">{children}</span>
      </span>
    </li>
  );
}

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
          <aside className="rounded-3xl bg-paper2 p-6 sm:p-8">
            <h2 className={groupTitle}>Get in touch</h2>
            <ul className="m-0 mt-4 flex list-none flex-col gap-4 p-0">
              <DetailRow icon={<MailIcon />} label="Email">
                <TrackedLink event="email_click" eventParams={{ location: "contact_us" }} href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email.split("@")[0]}@<wbr />{SITE.email.split("@")[1]}</TrackedLink>
              </DetailRow>
              <DetailRow icon={<PhoneIcon />} label="Call or WhatsApp">
                <TrackedLink event="phone_click" eventParams={{ location: "contact_us" }} href={`tel:${SITE.phone.replace(/\s/g, "")}`} className={linkClass}>{SITE.phone}</TrackedLink>
              </DetailRow>
              <DetailRow icon={<ClockIcon />} label="Hours">{SITE.hours.label}</DetailRow>
              <DetailRow icon={<PinIcon />} label="Based Out Of">Vadodara, Gujarat, India</DetailRow>
            </ul>

            <div className="my-6 h-px bg-ink/10" />

            <h2 className={groupTitle}>LinkedIn</h2>
            <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[1.04rem]">
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>{SITE.name}</a>
              </li>
              {SITE.founders.map((f) => (
                <li key={f.name}>
                  <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>{f.name}</a>
                  <span className="text-slatesoft">, {f.jobTitle}</span>
                </li>
              ))}
            </ul>

            <div className="my-6 h-px bg-ink/10" />

            <h2 className={groupTitle}>Our product</h2>
            <p className="mt-3 text-[1.04rem] text-ink2">
              <span className="font-serif font-semibold text-ink">{ACADTRACKER.name}</span>
              <span className="text-slatesoft">, a CRM for education consultancies</span>
            </p>
            <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[1.04rem]">
              <TrackedLink event="acadtracker_click" eventParams={{ location: "contact_us" }} href={ACADTRACKER.url} target="_blank" rel="noopener noreferrer" className={linkClass}>acadtracker.com</TrackedLink>
              <a href={ACADTRACKER.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
            </p>
          </aside>
        </div>
      </div>
    </section>
    </>
  );
}
