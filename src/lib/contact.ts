import { siteConfig, type SocialLink } from "@/lib/site";

export type SocialPlatform = "instagram" | "facebook" | "tiktok" | "website";

export type VerifiedSocialLink = SocialLink & {
  platform: SocialPlatform;
};

/**
 * Builds a `tel:` link from the configured international display number.
 * The country code is preserved; formatting characters are removed.
 */
export function buildTelUrl(phoneNumber: string | null): string | null {
  if (!phoneNumber) {
    return null;
  }

  const digits = phoneNumber.replace(/\D/g, "");
  return digits ? `tel:+${digits}` : null;
}

/**
 * Returns only the social profiles that have verified URLs in the central
 * configuration. Empty slots are omitted so no placeholder icon is rendered.
 */
export function getVerifiedSocialLinks(): readonly VerifiedSocialLink[] {
  const links: VerifiedSocialLink[] = [];

  if (siteConfig.instagramUrl) {
    links.push({
      label: "Instagram",
      url: siteConfig.instagramUrl,
      platform: "instagram",
    });
  }
  if (siteConfig.facebookUrl) {
    links.push({
      label: "Facebook",
      url: siteConfig.facebookUrl,
      platform: "facebook",
    });
  }
  if (siteConfig.tiktokUrl) {
    links.push({
      label: "TikTok",
      url: siteConfig.tiktokUrl,
      platform: "tiktok",
    });
  }

  for (const link of siteConfig.otherSocialLinks) {
    links.push({ ...link, platform: "website" });
  }

  return links;
}
