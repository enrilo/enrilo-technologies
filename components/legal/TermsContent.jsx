import Link from "next/link";

// The enrilotechnologies.com website terms, shown on /terms-of-service.

export const TERMS_EFFECTIVE_FROM = "8 September, 2026";
export const TERMS_LAST_UPDATED = "3 December, 2026";

const EMAIL = "contactus@enrilotechnologies.com";

function Section({ title, children }) {
  return (
    <>
      <h2 className="mb-3 mt-10 font-sans text-[1.4rem] font-semibold">{title}</h2>
      <div className="space-y-4 text-[1.08rem] text-ink2">{children}</div>
    </>
  );
}

function Bullets({ children }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-brass underline">
      {EMAIL}
    </a>
  );
}

export default function TermsContent() {
  return (
    <>
      <p className="text-[1.08rem] text-ink2">
        These terms (&quot;Terms&quot;) govern your access to and use of this
        website, enrilotechnologies.com (the &quot;Site&quot;), operated by
        Enrilo Technologies, Vadodara, Gujarat, India (&quot;Enrilo&quot;,
        &quot;we&quot;, &quot;us&quot;, &quot;our&quot;). By using the Site,
        you agree to these Terms. If you do not agree, please do not use
        the Site.
      </p>

      <Section title="What these Terms cover">
        <p>
          These Terms cover the Site itself: browsing it, sending us an
          enquiry through the contact form, and booking a walkthrough call.
          They do not cover:
        </p>
        <Bullets>
          <li>
            <strong>AcadTracker</strong>, our product, which has its own Terms
            (see <em>AcadTracker</em> below); or
          </li>
          <li>
            <strong>Custom software projects</strong> we carry out for
            clients, which are governed by a separate written agreement (see{" "}
            <em>Custom software services</em> below).
          </li>
        </Bullets>
        <p>
          How we handle personal data collected through the Site is explained
          in our{" "}
          <Link href="/privacy" className="text-brass underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="Using the Site">
        <p>
          You may use the Site to learn about Enrilo and our services, and to
          contact us for legitimate business purposes. You agree not to:
        </p>
        <Bullets>
          <li>
            submit false, misleading, unlawful, harmful, or abusive content,
            or information about someone else without their permission;
          </li>
          <li>send spam, or use the forms or booking system in an automated way;</li>
          <li>
            try to gain unauthorised access to the Site or the systems behind
            it, or interfere with how they work; or
          </li>
          <li>scrape or harvest data from the Site at scale without our permission.</li>
        </Bullets>
        <p>
          We may block access, or ignore or delete submissions, where we
          reasonably believe these Terms have been broken.
        </p>
      </Section>

      <Section title="Enquiries and the contact form">
        <p>
          When you contact us, please give accurate details so we can reply.
          Sending an enquiry does not create a contract or any obligation on
          either side. Any estimate, proposal, timeline, or price we share in
          reply is for discussion only and becomes binding only if it is set
          out in a signed agreement.
        </p>
      </Section>

      <Section title="Booking a walkthrough">
        <p>
          You can book a free, 30-minute AcadTracker walkthrough through the
          Site. When you book:
        </p>
        <Bullets>
          <li>
            Times are shown and scheduled in India Standard Time (IST). Slots
            must be booked at least 60 minutes in advance and no more than 60
            days ahead.
          </li>
          <li>
            The call takes place on Zoho Meeting. We send the invitation and
            joining link to the email address you give, so please make sure it
            is correct.
          </li>
          <li>
            If you need to cancel or reschedule, reply to the invitation or
            email us at <EmailLink />.
          </li>
          <li>
            We may need to cancel or reschedule a call, for example because of
            illness or a technical problem. If so, we will let you know by
            email as early as we can and offer another time.
          </li>
          <li>
            A walkthrough is a demonstration only. It does not commit you to
            buy anything, and it does not give you access to AcadTracker.
          </li>
        </Bullets>
        <p>
          Your use of Zoho Meeting is also subject to Zoho&rsquo;s own terms
          and privacy policy.
        </p>
      </Section>

      <Section title="Custom software services">
        <p>
          We design and build custom web and mobile applications for clients.
          Information about these services on the Site is a general
          description, not an offer. Each project is governed by its own
          written agreement, proposal, or statement of work, which sets out
          the scope, fees, timelines, ownership of the work, and other terms.
          If that agreement conflicts with these Terms, the agreement
          prevails for that project.
        </p>
      </Section>

      <Section title="AcadTracker">
        <p>
          The Site describes AcadTracker but does not provide it. Use of
          AcadTracker is governed by AcadTracker&rsquo;s own Terms of Service
          and Terms and Conditions, which are published on the{" "}
          <a
            href="https://www.acadtracker.com/terms-of-service"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brass underline"
          >
            AcadTracker website
          </a>
          , together with any order or invoice agreed at signup. Those
          documents, not these Terms, apply to the AcadTracker product.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          The content, branding, logos, text, graphics, and design of the
          Site, including the Enrilo Technologies and AcadTracker names and
          logos, belong to Enrilo or its licensors and are protected by law.
          You may not copy, reproduce, republish, or create derivative works
          from any part of the Site without our prior written permission.
        </p>
        <p>
          If you send us ideas or feedback, we may use them without any
          obligation to you.
        </p>
      </Section>

      <Section title="Third-party services and links">
        <p>
          The Site relies on third-party services, such as Formspree for the
          contact form, Zoho for walkthrough meetings and email, and Google
          Analytics (only if you accept analytics cookies). It may also link
          to other websites, including the AcadTracker website and LinkedIn.
          We do not control these services or sites and are not responsible
          for their content, availability, or practices. They have their own
          terms and privacy policies.
        </p>
      </Section>

      <Section title="Disclaimers">
        <p>
          The Site and its content are provided &quot;as is&quot; and &quot;as
          available&quot;, for general information only. To the maximum
          extent permitted by law, we make no warranties of any kind, express
          or implied, including warranties of merchantability, fitness for a
          particular purpose, and non-infringement. We do not promise that the
          Site will be uninterrupted, error-free, or free of harmful
          components, or that its content is complete or current.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          Nothing in these Terms limits any liability that cannot be limited
          by law. Subject to that, Enrilo will not be liable for any indirect,
          incidental, special, consequential, or punitive damages, or for any
          loss of profits, revenue, data, or goodwill, arising out of or
          relating to your use of (or inability to use) the Site.
        </p>
      </Section>

      <Section title="Changes to the Site and these Terms">
        <p>
          We may change, suspend, or remove any part of the Site, including
          the booking system, at any time. We may also update these Terms.
          When we do, we will change the &ldquo;Last Updated On&rdquo; date
          above. Continuing to use the Site after a change takes effect means
          you accept the updated Terms.
        </p>
      </Section>

      <Section title="Governing law and disputes">
        <p>
          These Terms are governed by the laws of India, without regard to its
          conflict-of-laws rules. The courts at Vadodara, Gujarat have
          exclusive jurisdiction over any dispute arising from these Terms or
          your use of the Site.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these Terms: <EmailLink />
        </p>
      </Section>
    </>
  );
}
