import type { MetadataRoute } from "next";
import { editorialPages } from "@/lib/editorial";
import { legalPages } from "@/lib/legal";
import { siteOrigin } from "@/lib/share";

export const dynamic = "force-static";

// The public pages, on the canonical address and in the form the host serves
// without a redirect (no trailing slash). A new editorial or legal page joins
// by itself; /connexion and /inscription stay out (noindex). No lastModified:
// a build date stamped on every page would tell search engines nothing true.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/offres", ...editorialPages.map(({ slug }) => `/${slug}`), "/contact", ...legalPages.map(({ slug }) => `/${slug}`)];
  return paths.map((path) => ({ url: `${siteOrigin}${path}` }));
}
