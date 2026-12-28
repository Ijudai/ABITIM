import {
  homeCollections,
  type CollectionMotif,
} from "@/data/collections";

export type CatalogueLink = {
  label: string;
  href: string;
};

export type CatalogueCategory = {
  id: CollectionMotif;
  index: string;
  name: string;
  description: string;
  lead: string;
  mediaCaption: string;
};

const categoryLeads: Record<CollectionMotif, string> = {
  "living-room":
    "Seating, tables and storage considered for the room where you gather and unwind.",
  dining:
    "Tables and seating made for shared meals, from everyday breakfasts to longer evenings.",
  "bedroom-storage":
    "Beds, wardrobes and storage that bring calm, order and character to personal spaces.",
};

/**
 * The three categories are the ones already established on the homepage. Their
 * names, indices, descriptions and captions come from `homeCollections` so the
 * two pages cannot drift; only the room-specific lead is added here.
 */
export const catalogueCategories: readonly CatalogueCategory[] =
  homeCollections.items.map((item) => ({
    ...item,
    lead: categoryLeads[item.id],
  }));

/** Which part a photograph plays in a piece's gallery. */
export type ProductImageRole = "primary" | "additional" | "detail" | "lifestyle";

export type ProductImage = {
  /** Public path to an approved photograph of this exact piece. */
  src: string;
  /** Describes the photograph itself; never a claim about the product. */
  alt: string;
  role: ProductImageRole;
  /** CSS `object-position` when the crop needs a focal point. */
  focalPoint?: string;
};

export type ProductDimension = {
  label: string;
  value: string;
};

export type ProductOffering =
  | "ready-made"
  | "customisable"
  | "ready-made-and-customisable";

/**
 * A catalogue piece. Every field beyond the identity of the piece is nullable
 * because Abitim has not supplied pricing, measurements, materials, finishes or
 * availability yet: unknown information stays `null` rather than being guessed.
 *
 * Entries may only be added for verified, photographed pieces. A conceptual or
 * AI-generated image of a generic interior is not a photograph of a product and
 * must not be added to `images`. `relatedSlugs` is an optional editorial
 * override; suggestions otherwise derive from the same room.
 */
export type CatalogueProduct = {
  slug: string;
  name: string;
  room: CollectionMotif;
  /** Furniture type, e.g. "Lounge chair", when Abitim has named one. */
  type: string | null;
  summary: string;
  /** Paragraphs of verified detail; null until the client supplies copy. */
  description: readonly string[] | null;
  offering: ProductOffering;
  /** Verified availability wording, e.g. "Made to order"; never inferred. */
  availability: string | null;
  dimensions: readonly ProductDimension[] | null;
  materials: readonly string[] | null;
  finishes: readonly string[] | null;
  images: readonly ProductImage[];
  featured: boolean;
  /** Optional manual order; ties fall back to name. Featured pieces lead. */
  displayOrder?: number;
  relatedSlugs?: readonly string[];
};

/**
 * Verified product entries belong here once the client supplies names, details
 * and photography of actual pieces. The catalogue renders its intentional empty
 * state while this list is empty; no provisional or fictional product is added
 * to fill the page.
 */
export const catalogueProducts: readonly CatalogueProduct[] = [];

function compareProducts(a: CatalogueProduct, b: CatalogueProduct): number {
  if (a.featured !== b.featured) {
    return a.featured ? -1 : 1;
  }

  const orderA = a.displayOrder ?? Number.MAX_SAFE_INTEGER;
  const orderB = b.displayOrder ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) {
    return orderA - orderB;
  }

  return a.name.localeCompare(b.name);
}

/** The catalogue in presentation order: featured pieces first, then display order. */
export function getOrderedProducts(): readonly CatalogueProduct[] {
  return [...catalogueProducts].sort(compareProducts);
}

export function getProductBySlug(slug: string): CatalogueProduct | undefined {
  return catalogueProducts.find((product) => product.slug === slug);
}

export function getProductsByRoom(
  room: CollectionMotif,
): readonly CatalogueProduct[] {
  return getOrderedProducts().filter((product) => product.room === room);
}

/**
 * Curated related pieces first, then other pieces from the same room. Returns
 * fewer than `limit` when the catalogue has nothing else to suggest.
 */
export function getRelatedProducts(
  product: CatalogueProduct,
  limit = 3,
): readonly CatalogueProduct[] {
  const related: CatalogueProduct[] = [];
  const seen = new Set<string>([product.slug]);

  for (const slug of product.relatedSlugs ?? []) {
    if (related.length === limit) break;
    const candidate = getProductBySlug(slug);
    if (candidate && !seen.has(candidate.slug)) {
      related.push(candidate);
      seen.add(candidate.slug);
    }
  }

  for (const candidate of getOrderedProducts()) {
    if (related.length === limit) break;
    if (candidate.room === product.room && !seen.has(candidate.slug)) {
      related.push(candidate);
      seen.add(candidate.slug);
    }
  }

  return related;
}

export function getCatalogueCategory(
  room: CollectionMotif,
): CatalogueCategory | undefined {
  return catalogueCategories.find((category) => category.id === room);
}

export type CatalogueProductContent = {
  detailsEyebrow: string;
  detailsTitle: string;
  specificationsTitle: string;
  specificationsNote: string;
  relatedEyebrow: string;
  relatedTitle: string;
  offeringLabel: string;
  availabilityLabel: string;
  enquiryLabel: string;
  enquiryNote: string;
  customLink: CatalogueLink;
  offeringLabels: Record<ProductOffering, string>;
  galleryEmpty: string;
  galleryEmptyLabel: string;
  imageRoleLabels: Record<ProductImageRole, string>;
  viewer: {
    titlePrefix: string;
    expandLabel: string;
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
    zoomInLabel: string;
    zoomOutLabel: string;
    hint: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    description: string;
    backLink: CatalogueLink;
  };
};

export type CatalogueNotFoundContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: CatalogueLink;
  secondaryAction: CatalogueLink;
};

export type CatalogueContent = {
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    descriptionWithPieces: string;
    mediaCaption: string;
    enquiryLabel: string;
  };
  /** Shared catalogue enquiry, used at the top and in the empty state. */
  enquiryMessage: string;
  rooms: {
    eyebrow: string;
    title: string;
    description: string;
    emptyState: string;
  };
  status: {
    eyebrow: string;
    title: string;
    paragraphs: readonly [string, string];
    primaryAction: { label: string };
    secondaryAction: CatalogueLink;
    note: string;
  };
  invitation: {
    eyebrow: string;
    title: string;
    description: string;
    action: CatalogueLink;
  };
  product: CatalogueProductContent;
  notFound: CatalogueNotFoundContent;
  closing: {
    eyebrow: string;
    title: string;
    backLink: CatalogueLink;
  };
};

export const catalogueContent: CatalogueContent = {
  intro: {
    eyebrow: "The Abitim catalogue",
    title: "Furniture for the rooms that shape your everyday.",
    description:
      "Explore furniture for the living room, dining room, and bedroom and storage, designed and made by Abitim. Found a piece you love, or have a room in mind? Tell us what you are looking for and let's create furniture that fits the way you live.",
    descriptionWithPieces:
      "The online catalogue is organised by room — living room, dining, and bedroom and storage. Each listed piece opens its own page with the details Abitim has confirmed; browse the rooms below or begin a conversation about what you need.",
    mediaCaption:
      "Conceptual showroom study: a wide interior elevation with a console, lounge seating and a floor lamp. Final photography will show completed Abitim furniture in a contemporary Nigerian showroom.",
    enquiryLabel: "Message Abitim on WhatsApp",
  },
  enquiryMessage:
    "Hello Abitim Luxury Furniture Enterprise, I'd like to ask about a piece of furniture. I understand the online catalogue is not published yet, and I'd like to tell you what I am looking for.",
  rooms: {
    eyebrow: "Browse by room",
    title: "Start with the room you have in mind.",
    description:
      "Each room is presented as we approach it rather than as a list of stock. Individual pieces will be added to these rooms as they are published.",
    emptyState: "No pieces are listed for this room yet.",
  },
  status: {
    eyebrow: "Catalogue status",
    title: "The online catalogue is not published yet.",
    paragraphs: [
      "No ready-made pieces are listed online at the moment. When the catalogue is published, each piece will appear here with its details and imagery.",
      "If you are furnishing a room now, tell us what you are looking for and we will let you know what can be made or what may be available.",
    ],
    primaryAction: { label: "Enquire about a piece" },
    secondaryAction: { label: "Back to the rooms", href: "#rooms" },
    note: "No prices or stock levels are shown until they are confirmed.",
  },
  invitation: {
    eyebrow: "Custom furniture",
    title: "A piece made around your room.",
    description:
      "If what you need is not here yet, Abitim can make furniture around your space, your preferences and the way you live.",
    action: { label: "Discuss a custom piece", href: "/custom-furniture" },
  },
  product: {
    detailsEyebrow: "Piece details",
    detailsTitle: "The piece, in detail.",
    specificationsTitle: "Specifications",
    specificationsNote: "Only details confirmed by Abitim are shown here.",
    relatedEyebrow: "More from the catalogue",
    relatedTitle: "Pieces from the same room.",
    offeringLabel: "Offering",
    availabilityLabel: "Availability",
    enquiryLabel: "Enquire about this piece",
    enquiryNote: "No prices or stock levels are shown until they are confirmed.",
    customLink: { label: "Commission something similar", href: "/custom-furniture" },
    offeringLabels: {
      "ready-made": "Ready-made",
      customisable: "Customisable",
      "ready-made-and-customisable": "Ready-made or customisable",
    },
    galleryEmpty: "Photography for this piece has not been published yet.",
    galleryEmptyLabel: "Photography pending",
    imageRoleLabels: {
      primary: "Primary view",
      additional: "Another view",
      detail: "Detail",
      lifestyle: "In situ",
    },
    viewer: {
      titlePrefix: "Photographs of",
      expandLabel: "Expand",
      closeLabel: "Close image viewer",
      previousLabel: "Previous photograph",
      nextLabel: "Next photograph",
      zoomInLabel: "Zoom in",
      zoomOutLabel: "Zoom out",
      hint: "Arrow keys to browse. Esc to close.",
    },
    closing: {
      eyebrow: "Abitim",
      title: "Questions about this piece?",
      description:
        "Pricing, availability and finish options are confirmed directly by Abitim. If you have a room in mind, a similar piece can be made to your dimensions.",
      backLink: { label: "Back to the catalogue", href: "/furniture" },
    },
  },
  notFound: {
    eyebrow: "Not found",
    title: "This page is not in the catalogue.",
    description:
      "The address may be mistyped, or the page may not be published yet. Abitim lists only confirmed pieces and pages.",
    primaryAction: { label: "Browse the catalogue", href: "/furniture" },
    secondaryAction: { label: "Commission a piece", href: "/custom-furniture" },
  },
  closing: {
    eyebrow: "Abitim",
    title: "Made for the rooms you live in.",
    backLink: { label: "Back to the rooms", href: "#rooms" },
  },
};
