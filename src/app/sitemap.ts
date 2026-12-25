import type { MetadataRoute } from "next";
import { legalPages } from "@/lib/legal";
import { siteOrigin } from "@/lib/share";

export const dynamic = "force-static";

// The public pages, on the canonical address, as the host serves them. /connexion and /inscription stay out (noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/contact", "/souscrire", ...legalPages.map(({ slug }) => `/${slug}`)];
  return paths.map((path) => ({ url: `${siteOrigin}${path}` }));
}
