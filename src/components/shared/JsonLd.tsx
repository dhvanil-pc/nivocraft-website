import { type JsonLdObject, serializeJsonLd } from '@/lib/seo/json-ld';

interface JsonLdProps {
  data: JsonLdObject | JsonLdObject[];
}

/** Renders structured data. Server component: adds no client JavaScript. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Safe: serializeJsonLd escapes "<" so content cannot close the script tag.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
