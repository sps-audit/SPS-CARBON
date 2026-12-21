import { cabinetContact } from "./cabinet";
import { company } from "./company";
import { siteOrigin } from "./share";

/*
 * Structured data (schema.org, JSON-LD) read by search engines: who publishes
 * the site, the site's name, and what it offers. Built only from the facts
 * the site already states (company.ts, cabinet.ts): nothing here is
 * written twice, and no price is given since none is published.
 */

const organizationId = `${siteOrigin}/#organization`;

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: "SAFEPERFORM SOLUTIONS",
  legalName: company.name,
  description: company.activity,
  url: siteOrigin,
  logo: { "@type": "ImageObject", url: `${siteOrigin}/brand/email/safeperform.png`, width: 144, height: 126 },
  email: cabinetContact.email,
  telephone: cabinetContact.phoneHref.replace(/^tel:/, ""),
  areaServed: { "@type": "Country", name: "Maroc" },
  taxID: company.fiscal,
  identifier: [
    { "@type": "PropertyValue", propertyID: "ICE", value: company.ice },
    { "@type": "PropertyValue", propertyID: "RC", value: company.rc },
  ],
  brand: { "@type": "Brand", name: company.brand },
};

/** Home page: the firm behind the site, and the site's own name. */
export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      name: company.brand,
      url: siteOrigin,
      inLanguage: "fr",
      publisher: { "@id": organizationId },
    },
  ],
};

