import { jsonLd } from "@/lib/json-ld";

/** Structured data for the page, as one inline script per object. */
export function JsonLd({ data }: { data: object[] }) {
  return data.map((item, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(item) }} />
  ));
}
