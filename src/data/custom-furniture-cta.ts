import { customEnquiryMessage } from "@/data/custom-furniture";

export type CustomFurnitureCtaContent = {
  eyebrow: string;
  title: string;
  description: string;
  action: {
    label: string;
    href: string;
  };
  whatsapp: {
    label: string;
    message: string;
  };
};

/**
 * Provisional invitation copy. The action points at the `/custom-furniture`
 * page, which now carries the WhatsApp enquiry flow. No timelines, free
 * consultations, guaranteed customisation, pricing, delivery or material
 * claims are made.
 */
export const customFurnitureCta: CustomFurnitureCtaContent = {
  eyebrow: "Made around your ideas",
  title: "Have something different in mind?",
  description:
    "Your space, your preferences, your idea. Tell us what you have in mind, and let's explore the possibilities of creating furniture around your needs.",
  action: {
    label: "Discuss your idea",
    href: "/custom-furniture",
  },
  whatsapp: {
    label: "Enquire on WhatsApp",
    message: customEnquiryMessage,
  },
};
