import {
  getCatalogueCategory,
  type CatalogueProduct,
} from "@/data/catalogue";

/**
 * Builds the prefilled WhatsApp message for a product enquiry. Only the
 * piece's identity is required, so the message remains usable when dimensions,
 * materials, finishes, availability or photography are still missing.
 */
export function buildProductEnquiryMessage(
  product: Pick<CatalogueProduct, "name" | "slug" | "room">,
): string {
  const category = getCatalogueCategory(product.room);
  const roomContext = category ? ` from the ${category.name} collection` : "";
  return `Hello Abitim Luxury Furniture Enterprise, I'd like to ask about ${product.name}${roomContext}. Catalogue reference: /furniture/${product.slug}. Please could you tell me about availability, pricing and any customisation options?`;
}
