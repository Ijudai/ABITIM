import { aboutContent } from "@/data/about";
import { catalogueContent } from "@/data/catalogue";
import { craftsmanshipStory } from "@/data/craftsmanship";
import type { ImageAssetId } from "@/data/image-assets";

export type EditorialBandKey = "home" | "customFurniture" | "about";

export type EditorialBand = {
  assetId: ImageAssetId;
  focalPoint: string;
  line: string;
};

/**
 * Full-bleed pauses between chapters. Every line is existing approved copy
 * lifted from its section rather than new marketing text, and every
 * photograph is an existing manifest asset reframed for the panorama.
 */
export const editorialBands: Record<EditorialBandKey, EditorialBand> = {
  home: {
    assetId: "catalogue.intro",
    focalPoint: "50% 55%",
    line: aboutContent.perspective.title,
  },
  customFurniture: {
    assetId: "inspiration.room.dining-room",
    focalPoint: "50% 62%",
    line: catalogueContent.invitation.title,
  },
  about: {
    assetId: "home.craftsmanship",
    focalPoint: "50% 68%",
    line: craftsmanshipStory.statement,
  },
};
