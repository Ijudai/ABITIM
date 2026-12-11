export type SignatureMotif =
  | "lounge-chairs"
  | "dining-tables"
  | "wardrobes"
  | "custom-furniture";

export type SignatureHighlight = {
  id: SignatureMotif;
  index: string;
  name: string;
  description: string;
  mediaCaption: string;
};

export type SignatureFurnitureContent = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly SignatureHighlight[];
};

/**
 * Provisional furniture highlights. They describe types of furniture Abitim can
 * create, not confirmed products or completed projects: no ranges, prices,
 * materials or availability are implied. No product or category detail pages
 * exist yet, so the entries are presented as editorial content without links.
 */
export const signatureFurniture: SignatureFurnitureContent = {
  eyebrow: "Selected furniture",
  title: "Made to shape the way you live.",
  description:
    "From statement pieces to everyday essentials, explore furniture possibilities for the spaces that matter most.",
  items: [
    {
      id: "lounge-chairs",
      index: "01",
      name: "Lounge Chairs",
      description:
        "Seating designed to bring comfort and character into living spaces.",
      mediaCaption:
        "Conceptual artwork for the Lounge Chairs highlight. Final photography will show an Abitim lounge chair in a contemporary Nigerian interior.",
    },
    {
      id: "dining-tables",
      index: "02",
      name: "Dining Tables",
      description:
        "A natural centrepiece for shared meals and everyday gatherings.",
      mediaCaption:
        "Conceptual artwork for the Dining Tables highlight. Final photography will show an Abitim dining table in a contemporary Nigerian dining room.",
    },
    {
      id: "wardrobes",
      index: "03",
      name: "Wardrobes",
      description:
        "Storage that brings structure and considered design into the bedroom.",
      mediaCaption:
        "Conceptual artwork for the Wardrobes highlight. Final photography will show an Abitim wardrobe in a contemporary Nigerian bedroom.",
    },
    {
      id: "custom-furniture",
      index: "04",
      name: "Custom Furniture",
      description:
        "Furniture created around your space, preferences, and requirements.",
      mediaCaption:
        "Conceptual artwork for the Custom Furniture highlight. Final photography will show a bespoke Abitim piece in a contemporary Nigerian interior.",
    },
  ],
};
