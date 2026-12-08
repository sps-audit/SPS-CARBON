// A schema.org data block for search engines. It is never executed (so the
// Content-Security-Policy does not apply); "<" is escaped so no value can close
// the script element.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
