import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Every public page is crawlable. `/design-system` is not disallowed here: it
 * is unlinked and sends `noindex, nofollow`, and a crawler has to be allowed
 * to fetch it for that directive to take effect.
 *
 * The `Sitemap:` line appears only once a production origin is configured, so
 * no localhost or placeholder host is ever published.
 */
export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteUrl("/sitemap.xml");

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    ...(sitemap ? { sitemap } : {}),
  };
}
