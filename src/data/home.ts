import { customEnquiryMessage } from "@/data/custom-furniture";

export type HomeHeroAction = {
  label: string;
  href: string;
};

export type HomeHeroContent = {
  headline: readonly [string, string, string];
  description: string;
  primaryAction: HomeHeroAction;
  whatsappAction: {
    label: string;
    message: string;
  };
};

/**
 * Provisional homepage copy. The primary action points at the catalogue; the
 * secondary action opens WhatsApp directly with the shared custom-enquiry
 * message, so a visitor can start a conversation without leaving the hero.
 * The verified number lives in `src/lib/site.ts` and is passed through
 * `buildWhatsAppUrl`; no page component hardcodes it.
 */
export const homeHero: HomeHeroContent = {
  headline: ["Furniture for", "the spaces you", "call home."],
  description:
    "Browse ready-made pieces, or commission something made to your brief — furniture for contemporary Nigerian living.",
  primaryAction: { label: "Explore furniture", href: "/furniture" },
  whatsappAction: {
    label: "Discuss a furniture project",
    message: customEnquiryMessage,
  },
};
