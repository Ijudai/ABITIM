import {
  getInspirationCategory,
  type InspirationDesign,
} from "@/data/inspiration";

/**
 * Builds the prefilled WhatsApp message for an inspiration enquiry. It names
 * the conceptual design and its category, states plainly that this is a
 * reference rather than a catalogue purchase, and leaves price, dimensions,
 * materials and availability for the conversation — none of them is known.
 */
export function buildInspirationEnquiryMessage(
  design: Pick<InspirationDesign, "name" | "slug" | "category">,
): string {
  const category = getInspirationCategory(design.category);
  const categoryContext = category ? ` (${category.name})` : "";
  return `Hello Abitim Luxury Furniture Enterprise, I'm enquiring about a design similar to "${design.name}"${categoryContext} in your Inspiration gallery. I understand it is a conceptual reference, not an existing product. I'd like to discuss having something similar or adapted made for my space. Reference: /inspiration#${design.slug}`;
}
