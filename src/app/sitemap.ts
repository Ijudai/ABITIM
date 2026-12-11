import type { MetadataRoute } from "next";
import { catalogueProducts } from "@/data/catalogue";
import { navigationItems } from "@/lib/navigation";
import { absoluteUrl } from "@/lib/seo";

/**
 * Public routes only: the six navigation destinations plus any published
 * product page. `/design-system` is temporary and stays out, and no product
 * URL is listed while the verified catalogue is empty.
 *
 * Sitemap `<loc>` values must be absolute. Until `siteConfig.siteUrl` carries
 * the verified domain the sitemap is empty rather than publishing localhost or
 * a guessed origin.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigationItems.map(({ href }) => href),
    ...catalogueProducts.map(({ slug }) => `/furniture/${slug}`),
  ];

  return paths.flatMap((path) => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
