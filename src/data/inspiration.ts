import type { ImageAssetId } from "@/data/image-assets";

/**
 * Conceptual furniture studies and room compositions for the Inspiration
 * gallery. Nothing here is a catalogue product: there are deliberately no
 * prices, dimensions, materials, finishes, stock or availability fields, and
 * the imagery is pending. Each entry is a design reference a visitor can bring
 * to an enquiry, not a claim that Abitim holds the piece in inventory.
 */

export type InspirationCategoryId =
  | "chairs"
  | "tables"
  | "sofas"
  | "wardrobes-storage"
  | "consoles-occasional";

export type InspirationRoomId = "living-room" | "dining-room" | "bedroom";

export type InspirationCategory = {
  id: InspirationCategoryId;
  index: string;
  name: string;
  description: string;
};

export type InspirationDesign = {
  /** Stable unique id for the conceptual study. */
  id: string;
  /** URL anchor used by enquiry references and category navigation. */
  slug: string;
  name: string;
  category: InspirationCategoryId;
  /** Short editorial description of the idea, never a specification. */
  description: string;
  /** Optional form language note; describes shape only. */
  reference?: string;
  imageAssetId: ImageAssetId;
  /** Optional room association used to group related inspiration. */
  room?: InspirationRoomId;
};

export type InspirationRoom = {
  id: InspirationRoomId;
  index: string;
  name: string;
  description: string;
  /** Caption used while the photograph is pending. */
  mediaCaption: string;
  imageAssetId: ImageAssetId;
};

export type InspirationContent = {
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
  };
  collection: {
    eyebrow: string;
    title: string;
    description: string;
    navLabel: string;
  };
  rooms: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
  };
  invitation: {
    eyebrow: string;
    title: string;
    description: string;
    action: { label: string; href: string };
  };
  designActionLabel: string;
  placeholderLabel: string;
};

export const inspirationContent: InspirationContent = {
  intro: {
    eyebrow: "Inspiration",
    title: "Find your next favourite piece.",
    description:
      "Explore furniture ideas and thoughtful interiors. Find a design you love, then let us discuss how it could be made for your space.",
    note: "These are conceptual design references, not existing Abitim products. Nothing is shown as stock, and no listing implies price or availability. Each WhatsApp enquiry opens with a message you can review before sending.",
  },
  collection: {
    eyebrow: "Furniture inspiration",
    title: "Ideas to begin with.",
    description:
      "A study collection of chairs, tables, sofas and storage. Each design is a reference for a conversation about something made for your room, rather than a catalogue listing.",
    navLabel: "Inspiration categories",
  },
  rooms: {
    eyebrow: "Room inspiration",
    title: "Furniture in the life of a room.",
    description:
      "Complete room studies show how pieces can sit together — the proportions, the space between them and the calm of a considered interior.",
    note: "Room scenes are conceptual compositions. The furniture within them is inspiration, not a list of separately available Abitim products.",
  },
  invitation: {
    eyebrow: "Custom furniture",
    title: "Have something different in mind?",
    description:
      "Found an idea you love? Tell us what caught your eye and let's discuss a piece designed around your space.",
    action: { label: "Start a custom enquiry", href: "/custom-furniture" },
  },
  designActionLabel: "Enquire About a Similar Design",
  placeholderLabel: "Photography pending",
};

export const inspirationCategories: readonly InspirationCategory[] = [
  {
    id: "chairs",
    index: "01",
    name: "Chairs",
    description:
      "Seats with a clear silhouette, from a low lounge chair to an upright dining chair.",
  },
  {
    id: "tables",
    index: "02",
    name: "Tables",
    description:
      "Surfaces that anchor a room, drawn with quiet edges and considered proportions.",
  },
  {
    id: "sofas",
    index: "03",
    name: "Sofas",
    description:
      "Deep seating composed for conversation, rest and the shape of a room.",
  },
  {
    id: "wardrobes-storage",
    index: "04",
    name: "Wardrobes & Storage",
    description:
      "Full-height and low storage that brings order without closing a room down.",
  },
  {
    id: "consoles-occasional",
    index: "05",
    name: "Consoles & Occasional",
    description:
      "The smaller pieces that complete a room — consoles, side tables and stools.",
  },
];

export const inspirationDesigns: readonly InspirationDesign[] = [
  {
    id: "chair-curve-lounge",
    slug: "curve-lounge-chair",
    name: "Curve Lounge Chair",
    category: "chairs",
    description:
      "A low chair with a curved back and an open seat, composed to sit quietly beside a window.",
    reference: "Curved back, low seat, slender tapered legs.",
    imageAssetId: "inspiration.furniture.curve-lounge-chair",
    room: "living-room",
  },
  {
    id: "chair-ladder-dining",
    slug: "ladder-dining-chair",
    name: "Ladder Dining Chair",
    category: "chairs",
    description:
      "An upright dining chair with a ladder back, drawn to sit in a row around a long table.",
    reference: "Ladder back, straight frame, generous seat.",
    imageAssetId: "inspiration.furniture.ladder-dining-chair",
    room: "dining-room",
  },
  {
    id: "chair-arc-occasional",
    slug: "arc-occasional-chair",
    name: "Arc Occasional Chair",
    category: "chairs",
    description:
      "A compact chair with a rounded shell, for the corner of a bedroom or a quiet reading spot.",
    reference: "Rounded shell, compact footprint, low arms.",
    imageAssetId: "inspiration.furniture.arc-occasional-chair",
    room: "bedroom",
  },
  {
    id: "table-seam-dining",
    slug: "seam-dining-table",
    name: "Seam Dining Table",
    category: "tables",
    description:
      "A long dining table with a fine central seam and a plain trestle base, so the tabletop reads as one calm line.",
    reference: "Central seam, trestle base, softened edge.",
    imageAssetId: "inspiration.furniture.seam-dining-table",
    room: "dining-room",
  },
  {
    id: "table-halo-coffee",
    slug: "halo-coffee-table",
    name: "Halo Coffee Table",
    category: "tables",
    description:
      "A low round table with a softened edge, sized to leave the centre of a living room open.",
    reference: "Round top, soft edge, low base.",
    imageAssetId: "inspiration.furniture.halo-coffee-table",
    room: "living-room",
  },
  {
    id: "table-column-side",
    slug: "column-side-table",
    name: "Column Side Table",
    category: "tables",
    description:
      "A small table on a single column, for the side of a chair or bed where a surface is needed.",
    reference: "Single column, compact round top.",
    imageAssetId: "inspiration.furniture.column-side-table",
    room: "bedroom",
  },
  {
    id: "sofa-soft-edge",
    slug: "soft-edge-sofa",
    name: "Soft Edge Sofa",
    category: "sofas",
    description:
      "A deep sofa with softened edges and a low back, arranged for long conversations rather than formal seating.",
    reference: "Deep seat, low back, softened silhouette.",
    imageAssetId: "inspiration.furniture.soft-edge-sofa",
    room: "living-room",
  },
  {
    id: "sofa-bench-seat",
    slug: "bench-seat-sofa",
    name: "Bench Seat Sofa",
    category: "sofas",
    description:
      "A clean-lined sofa raised on a slender base, with a seat that reads almost architectural.",
    reference: "Slender base, straight lines, loose back cushions.",
    imageAssetId: "inspiration.furniture.bench-seat-sofa",
    room: "living-room",
  },
  {
    id: "sofa-corner-return",
    slug: "corner-return-sofa",
    name: "Corner Return Sofa",
    category: "sofas",
    description:
      "A corner sofa that turns the edge of a room into a place to gather, with a continuous low back.",
    reference: "Corner return, continuous back, generous seat depth.",
    imageAssetId: "inspiration.furniture.corner-return-sofa",
    room: "living-room",
  },
  {
    id: "storage-slatted-wardrobe",
    slug: "slatted-wardrobe",
    name: "Slatted Wardrobe",
    category: "wardrobes-storage",
    description:
      "A full-height wardrobe with vertical slats and flush handles, closing a bedroom wall without visual noise.",
    reference: "Vertical slats, full height, flush handles.",
    imageAssetId: "inspiration.furniture.slatted-wardrobe",
    room: "bedroom",
  },
  {
    id: "storage-low-console-chest",
    slug: "low-console-chest",
    name: "Low Console Chest",
    category: "wardrobes-storage",
    description:
      "A long, low chest of drawers on a simple base, for the end of a bed or a hallway.",
    reference: "Long low proportion, plain base, flush drawers.",
    imageAssetId: "inspiration.furniture.low-console-chest",
    room: "bedroom",
  },
  {
    id: "storage-open-shelf-wall",
    slug: "open-shelf-wall",
    name: "Open Shelf Wall",
    category: "wardrobes-storage",
    description:
      "Open shelving above a closed lower section, for books, objects and the everyday things a room collects.",
    reference: "Open upper shelves, closed lower cabinet.",
    imageAssetId: "inspiration.furniture.open-shelf-wall",
    room: "living-room",
  },
  {
    id: "console-waterfall",
    slug: "waterfall-console",
    name: "Waterfall Console",
    category: "consoles-occasional",
    description:
      "A narrow console whose top folds down into its legs, so the whole piece reads as one unbroken line.",
    reference: "Waterfall edge, narrow depth, continuous line.",
    imageAssetId: "inspiration.furniture.waterfall-console",
    room: "living-room",
  },
  {
    id: "console-round-mirror",
    slug: "round-mirror-console",
    name: "Round Mirror Console",
    category: "consoles-occasional",
    description:
      "A slim console composed with a round mirror above it, as one quiet moment at an entry.",
    reference: "Slim console, round mirror, low styling.",
    imageAssetId: "inspiration.furniture.round-mirror-console",
    room: "bedroom",
  },
  {
    id: "console-step-stool",
    slug: "step-stool",
    name: "Step Stool",
    category: "consoles-occasional",
    description:
      "A small stepped stool that can move between a chair, a bed and a shelf, always within reach.",
    reference: "Two steps, compact footprint, open handle.",
    imageAssetId: "inspiration.furniture.step-stool",
    room: "bedroom",
  },
];

export const inspirationRooms: readonly InspirationRoom[] = [
  {
    id: "living-room",
    index: "01",
    name: "The Living Room",
    description:
      "A room arranged around conversation: a deep sofa, a low round table and one chair pulled slightly out of line.",
    mediaCaption:
      "Conceptual living-room study. Final photography will show a considered Abitim interior in warm, natural light.",
    imageAssetId: "inspiration.room.living-room",
  },
  {
    id: "dining-room",
    index: "02",
    name: "The Dining Room",
    description:
      "A long table under a simple pendant, with chairs set back far enough to let the room breathe.",
    mediaCaption:
      "Conceptual dining-room study. Final photography will show a considered Abitim interior in warm, natural light.",
    imageAssetId: "inspiration.room.dining-room",
  },
  {
    id: "bedroom",
    index: "03",
    name: "The Bedroom",
    description:
      "A full-height wardrobe, a low chest and a single chair, held together by a calm, continuous line.",
    mediaCaption:
      "Conceptual bedroom study. Final photography will show a considered Abitim interior in warm, natural light.",
    imageAssetId: "inspiration.room.bedroom",
  },
];

export function getInspirationCategory(
  id: InspirationCategoryId,
): InspirationCategory | undefined {
  return inspirationCategories.find((category) => category.id === id);
}

export function getInspirationDesignsByCategory(
  category: InspirationCategoryId,
): readonly InspirationDesign[] {
  return inspirationDesigns.filter((design) => design.category === category);
}

export function getInspirationDesign(
  slug: string,
): InspirationDesign | undefined {
  return inspirationDesigns.find((design) => design.slug === slug);
}
