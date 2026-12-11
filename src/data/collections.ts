export type CollectionMotif = "living-room" | "dining" | "bedroom-storage";

export type HomeCollection = {
  id: CollectionMotif;
  index: string;
  name: string;
  description: string;
  href: string;
  mediaCaption: string;
};

export type HomeCollectionsContent = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly HomeCollection[];
};

/**
 * Provisional homepage categories. They describe proposed navigation groups,
 * not confirmed inventory: no products, prices, materials or availability are
 * implied. Each entry links to its room within the single `/furniture`
 * catalogue; separate category routes are not warranted while there are three
 * rooms.
 */
export const homeCollections: HomeCollectionsContent = {
  eyebrow: "Explore our furniture",
  title: "Pieces that give every space its character.",
  description:
    "Explore furniture created for the different spaces and moments that make a house feel like home.",
  items: [
    {
      id: "living-room",
      index: "01",
      name: "Living Room",
      description:
        "Furniture for gathering, relaxing, and making yourself at home.",
      href: "/furniture#living-room",
      mediaCaption:
        "Placeholder artwork for the Living Room category. Final photography will show Abitim furniture in a contemporary Nigerian living room.",
    },
    {
      id: "dining",
      index: "02",
      name: "Dining",
      description:
        "Thoughtfully designed pieces for shared meals and everyday moments.",
      href: "/furniture#dining",
      mediaCaption:
        "Placeholder artwork for the Dining category. Final photography will show Abitim furniture in a contemporary Nigerian dining setting.",
    },
    {
      id: "bedroom-storage",
      index: "03",
      name: "Bedroom & Storage",
      description:
        "Furniture that brings comfort, order, and character to personal spaces.",
      href: "/furniture#bedroom-storage",
      mediaCaption:
        "Placeholder artwork for the Bedroom & Storage category. Final photography will show Abitim furniture in a contemporary Nigerian bedroom or storage setting.",
    },
  ],
};
