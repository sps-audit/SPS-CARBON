import type { Metadata } from "next";

/* The card shown when a page is shared on LinkedIn, WhatsApp, X or by e-mail. */

// The site's one public address (8 Dec 2026). Fixed in the code, never read
// from the environment: sps-carbon.vercel.app serves the same pages, and every
// canonical link, the sitemap, robots.txt, the share cards and the structured
// data must name this address, whatever host built the site.
export const siteOrigin = "https://carbone.safe-perform.com";

// One card per page (public/images/partage), drawn in the site's own type and
// colours; pages without their own card use the home card.
export const shareCards = ["accueil", "plateforme", "solutions", "methodologie", "cabinet", "offres", "contact"] as const;
export type ShareCard = (typeof shareCards)[number];

export function shareMetadata(
  title: string,
  description: string,
  card: ShareCard = "accueil",
): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [
    { url: `/images/partage/${card}.jpg`, width: 1200, height: 630, alt: `${title.replace(/ \| SPS-CARBON$/, "")}, SPS-CARBON par SAFEPERFORM SOLUTIONS` },
  ];
  return {
    openGraph: { title, description, locale: "fr_MA", type: "website", siteName: "SPS-CARBON", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
