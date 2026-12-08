import { cabinetContact } from "./cabinet";
import { company } from "./company";
import { plans } from "./offers";
import { siteOrigin } from "./share";

/*
 * Structured data (schema.org, JSON-LD) read by search engines: who publishes
 * the site, the site's name, and the three formulas. Built only from the facts
 * the site already states (company.ts, cabinet.ts, offers.ts): nothing here is
 * written twice, and no price is given since none is published.
 */

const organizationId = `${siteOrigin}/#organization`;

// "Lotissement BREIJA, lot 11, Bureau 6, étage 2, 24000 El Jadida, Maroc"
// split into its parts: street, then postal code and town.
function postalAddress() {
  const parts = company.address.split(", ");
  const [postalCode, ...town] = (parts.at(-2) ?? "").split(" ");
  return {
    "@type": "PostalAddress",
    streetAddress: parts.slice(0, -2).join(", "),
    postalCode,
    addressLocality: town.join(" "),
    addressCountry: "MA",
  };
}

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
  address: postalAddress(),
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

/** /offres: the three formulas, each one a service of the firm. */
export const offersStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    ...plans.map((plan) => ({
      "@type": "Service",
      "@id": `${siteOrigin}/offres#${plan.id}`,
      name: plan.name,
      description: `${plan.scope}. ${plan.text}`,
      url: `${siteOrigin}${plan.href}`,
      provider: { "@id": organizationId },
      brand: { "@type": "Brand", name: company.brand },
      areaServed: { "@type": "Country", name: "Maroc" },
    })),
  ],
};
