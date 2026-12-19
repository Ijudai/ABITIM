export type SocialLink = {
  label: string;
  url: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  /**
   * Canonical production origin, e.g. "https://abitim.com" — no trailing slash.
   * This is the single place the verified domain is configured. While it is
   * null, metadata omits absolute URLs (canonicals stay relative) and the
   * sitemap stays empty; nothing publishes a placeholder origin such as
   * localhost. Set this value once the domain is confirmed and the absolute
   * canonical URLs, social URLs and sitemap resolve automatically.
   */
  siteUrl: string | null;
  /**
   * Verified Abitim WhatsApp number in international format, digits only, as
   * wa.me expects it (e.g. "2348012345678"). Passed through `buildWhatsAppUrl`.
   */
  whatsappNumber: string | null;
  /**
   * Verified business telephone number in international display format.
   * `buildTelUrl` strips the formatting for the `tel:` link.
   */
  phoneNumber: string | null;
  /** Verified business address, shown as written. */
  address: string | null;
  /** Remains null until a verified email address is supplied; never invent one. */
  email: string | null;
  /** Remains null until verified hours are supplied; never invent them. */
  openingHours: string | null;
  /** Remains null until a verified profile is supplied; never render placeholders. */
  instagramUrl: string | null;
  facebookUrl: string | null;
  /** Remains null until the TikTok profile exists; the icon appears once set. */
  tiktokUrl: string | null;
  /** Additional verified profiles; empty until supplied. */
  otherSocialLinks: readonly SocialLink[];
};

export const siteConfig: SiteConfig = {
  name: "Abitim Luxury Furniture Enterprise",
  description:
    "Ready-made and custom furniture, crafted in Nigeria by Abitim Luxury Furniture Enterprise.",
  siteUrl: null,
  whatsappNumber: "2348068857176",
  phoneNumber: "+234 806 885 7176",
  address: "9, Hilltop Estate, Ota Road, Lagos, Nigeria.",
  email: null,
  openingHours: null,
  instagramUrl: "https://www.instagram.com/abitimluxury/",
  facebookUrl: null,
  tiktokUrl: null,
  otherSocialLinks: [],
};
