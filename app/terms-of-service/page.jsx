import TermsContent, { TERMS_EFFECTIVE_FROM } from "@/components/legal/TermsContent";

import { pageMetadata } from "@/lib/site";
import { formatDisplayDate, pageDate } from "@/lib/pageDates";
import JsonLd from "@/components/JsonLd";
import { pageGraph } from "@/lib/structuredData";

export const metadata = pageMetadata("/terms-of-service");

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={pageGraph("/terms-of-service")} />
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="mb-2 text-[clamp(1.9rem,3.4vw,2.4rem)]">Terms of Service</h1>
      <p className="mb-10 text-md font-semibold text-slate">
        Effective From: {TERMS_EFFECTIVE_FROM}.
        <br />
        Last Updated On: {formatDisplayDate(pageDate("/terms-of-service"))}.
      </p>

      <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-10">
        <TermsContent />
      </div>
    </div>
    </>
  );
}
