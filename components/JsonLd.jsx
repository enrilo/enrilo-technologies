import { jsonLdString } from "@/lib/structuredData";

/** Renders one schema.org JSON-LD block, in the server HTML. */
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
