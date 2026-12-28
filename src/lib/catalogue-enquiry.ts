import { getCatalogueCategory, type MadeToOrderPiece } from "@/data/catalogue";

/**
 * Builds the prefilled WhatsApp message for a made-to-order piece enquiry. It
 * names the piece and its room and leaves dimensions, materials, finishes,
 * pricing and timing for the conversation — none of them is known.
 */
export function buildMadeToOrderEnquiryMessage(
  piece: Pick<MadeToOrderPiece, "name" | "id" | "room">,
): string {
  const category = getCatalogueCategory(piece.room);
  const roomContext = category ? ` from your ${category.name} collection` : "";
  return `Hello Abitim Luxury Furniture Enterprise, I'm enquiring about the "${piece.name}"${roomContext} in your made-to-order range. I'd like to discuss having it made for my space — dimensions, materials and finishes. Reference: /furniture#${piece.id}`;
}
