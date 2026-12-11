import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Normalised production origin without a trailing slash, or null while the
 * verified domain is unknown. Everything that needs an absolute URL derives
 * from this one function, so supplying `siteConfig.siteUrl` is the only change
 * needed at launch.
 */
export function getSiteUrl(): string | null {
  if (!siteConfig.siteUrl) {
    return null;
  }

  return siteConfig.siteUrl.replace(/\/+$/, "");
}

/** Absolute URL for a root-relative path, or null while no origin is configured. */
export function absoluteUrl(path: string): string | null {
  const base = getSiteUrl();

  if (!base) {
    return null;
  }

  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetadataOptions = {
  /** Page title without the brand. */
  title: string;
  description: string;
  /** Route path used for the canonical link. */
  path: string;
  /**
   * Use the title exactly as written instead of running it through the
   * `%s | Abitim Luxury Furniture Enterprise` template. Only the homepage
   * needs this, because its title already leads with the brand name.
   */
  absoluteTitle?: boolean;
};

/**
 * Shared metadata shape for every public page: unique title, description and
 * relative canonical, plus Open Graph and Twitter fields that mirror them.
 * The og image comes from `app/opengraph-image.tsx`.
 *
 * While no production origin is configured, `og:url` and the image are left
 * out entirely. Next.js would otherwise fill the image URL with a localhost
 * fallback origin, which must never be published; the file-based image returns
 * automatically once `siteConfig.siteUrl` is set.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const socialTitle = absoluteTitle
    ? title
    : `${title} | ${siteConfig.name}`;
  const url = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      ...(url ? { url } : { images: [] }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
