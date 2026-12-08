import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/share";

export const dynamic = "force-static";

// Everything may be crawled. /connexion and /inscription are not blocked here
// on purpose: a blocked page's noindex is never read; they carry it themselves.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
