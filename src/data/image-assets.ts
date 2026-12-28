import type { CollectionMotif } from "@/data/collections";
import type { SignatureMotif } from "@/data/signature-furniture";

/**
 * Single source of truth for the editorial image positions. The original 18
 * route images are `supplied` as of Phase 06.02 (JPEG masters, re-encoded by
 * `next/image` to AVIF/WebP per request). Phase 09.04 adds 18 consciously
 * `pending` Inspiration positions: their filenames, subjects, aspects, crops
 * and alt text are defined now so generated photography can be dropped into
 * the asset folders without a code change. The `pending` branch renders a
 * labelled conceptual placeholder instead of requesting a missing image.
 *
 * Filenames are lowercase kebab-case and keep the real extension of the master
 * (`.jpeg` here; `.jpg` and `.webp` are also permitted).
 */

export type ImageAssetId =
  | "home.hero"
  | "home.collection.living-room"
  | "home.collection.dining"
  | "home.collection.bedroom-storage"
  | "home.signature.lounge-chairs"
  | "home.signature.dining-tables"
  | "home.signature.wardrobes"
  | "home.signature.custom-furniture"
  | "home.craftsmanship"
  | "catalogue.intro"
  | "catalogue.room.living-room"
  | "catalogue.room.dining"
  | "catalogue.room.bedroom-storage"
  | "catalogue.made.rattan-lounge-chair"
  | "catalogue.made.chaise-sectional"
  | "catalogue.made.round-coffee-table"
  | "catalogue.made.fluted-media-console"
  | "catalogue.made.open-bookshelf"
  | "catalogue.made.round-pedestal-dining-table"
  | "catalogue.made.boucle-dining-chair"
  | "catalogue.made.fluted-sideboard"
  | "catalogue.made.woven-bar-stool"
  | "catalogue.made.bar-trolley"
  | "catalogue.made.curved-headboard-bed"
  | "catalogue.made.three-drawer-nightstand"
  | "catalogue.made.six-drawer-dresser"
  | "catalogue.made.dressing-table"
  | "catalogue.made.foot-of-bed-bench"
  | "custom-furniture.intro"
  | "about.intro"
  | "about.room.living-room"
  | "about.room.dining"
  | "about.room.bedroom-storage"
  | "inspiration.furniture.curve-lounge-chair"
  | "inspiration.furniture.ladder-dining-chair"
  | "inspiration.furniture.arc-occasional-chair"
  | "inspiration.furniture.seam-dining-table"
  | "inspiration.furniture.halo-coffee-table"
  | "inspiration.furniture.column-side-table"
  | "inspiration.furniture.soft-edge-sofa"
  | "inspiration.furniture.bench-seat-sofa"
  | "inspiration.furniture.corner-return-sofa"
  | "inspiration.furniture.slatted-wardrobe"
  | "inspiration.furniture.low-console-chest"
  | "inspiration.furniture.open-shelf-wall"
  | "inspiration.furniture.waterfall-console"
  | "inspiration.furniture.round-mirror-console"
  | "inspiration.furniture.step-stool"
  | "inspiration.room.living-room"
  | "inspiration.room.dining-room"
  | "inspiration.room.bedroom";

export type ImageDirectory =
  | "hero"
  | "furniture"
  | "interiors"
  | "craftsmanship"
  | "inspiration-furniture"
  | "inspiration-rooms"
  | "made-to-order"
  | "brand";

export type PlaceholderLabel =
  | "Hero image placeholder"
  | "Image placeholder"
  | "Conceptual artwork"
  | "Photography pending";

export type ImageAspect = {
  mobile: string;
  md?: string;
  lg: string;
};

export type ImageAsset = {
  id: ImageAssetId;
  page: "/" | "/furniture" | "/custom-furniture" | "/about" | "/inspiration";
  component: string;
  directory: ImageDirectory;
  filename: `${string}.${"jpeg" | "jpg" | "webp"}`;
  status: "pending" | "supplied";
  placeholderLabel: PlaceholderLabel;
  placeholderSubject: string;
  intendedSubject: string;
  aspect: ImageAspect;
  minDimensions: { width: number; height: number };
  desktopCrop: string;
  mobileCrop: string;
  /** CSS `object-position` used when the photo replaces the placeholder. */
  focalPoint: string;
  alt: string;
};

export type ResolvedImageAsset = ImageAsset & { src: string | null };

export const imageAssets: Record<ImageAssetId, ImageAsset> = {
  "home.hero": {
    id: "home.hero",
    page: "/",
    component: "HeroMedia",
    directory: "hero",
    filename: "home-hero-living-poster.jpeg",
    status: "supplied",
    placeholderLabel: "Hero image placeholder",
    placeholderSubject:
      "Line study of an interior with an arch, console and vessel.",
    intendedSubject:
      "Opening frame of the hero film (`hero/home-hero-living.mp4`): a Black Nigerian furniture craftsman planing the crest rail of a wooden dining chair at a workshop bench, with tool shelves, a bright window wall and the workshop in soft focus behind. The craftsman and chair sit right of centre and the workshop wall stays calm on the left for the copy. The frame carries the film's opening widescreen matte (69–70 px black bands top and bottom of 720, about 9.6%), which the film opens to full bleed by 2 s; using the film's first frame keeps the still-to-film handoff invisible.",
    aspect: { mobile: "16/9", md: "16/9", lg: "16/9" },
    minDimensions: { width: 2400, height: 1350 },
    desktopCrop:
      "Full-bleed band at lg; keep the craftsman, his hands, the plane and the chair right of the copy column, with the calm left workshop wall retained for text.",
    mobileCrop:
      "Portrait crop cut from the 16:9 frame at 62% horizontal focus, matching the film's object-position in the same layer; keep the craftsman, chair and bench inside the right-hand band above the stacked copy.",
    focalPoint: "62% 50% phones; 60% 58% md; 60% 62% lg",
    alt: "A Nigerian furniture craftsman planing the crest rail of a wooden dining chair on a workbench in his workshop.",
  },
  "home.collection.living-room": {
    id: "home.collection.living-room",
    page: "/",
    component: "CollectionMedia",
    directory: "furniture",
    filename: "collection-living-room.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject:
      "Sofa, coffee table, armchairs and a side lamp drawn as a living-room motif.",
    intendedSubject:
      "Living-room furniture group: a linen sofa and armchairs around a walnut coffee table beside a tall window.",
    aspect: { mobile: "4/5", md: "16/10", lg: "3/4" },
    minDimensions: { width: 1800, height: 2400 },
    desktopCrop:
      "Portrait 3:4 at lg; keep the seating group and window light, crop side walls.",
    mobileCrop:
      "Portrait 4:5 below md, landscape 16:10 at md; keep the sofa centred in both.",
    focalPoint: "50% 50%",
    alt: "Living-room seating group with a linen sofa, armchairs and a walnut coffee table beside a tall window.",
  },
  "home.collection.dining": {
    id: "home.collection.dining",
    page: "/",
    component: "CollectionMedia",
    directory: "furniture",
    filename: "collection-dining.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject:
      "Dining table with two chairs and a pendant drawn as a dining motif.",
    intendedSubject:
      "Dining table in warm timber surrounded by upholstered chairs under a simple pendant light.",
    aspect: { mobile: "4/3", lg: "4/3" },
    minDimensions: { width: 1600, height: 1200 },
    desktopCrop: "4:3; keep the full table and chairs with headroom for the pendant.",
    mobileCrop: "4:3; tighten to the table and two chairs, pendant still visible.",
    focalPoint: "50% 55%",
    alt: "Dining table in warm timber surrounded by upholstered chairs beneath a simple pendant light.",
  },
  "home.collection.bedroom-storage": {
    id: "home.collection.bedroom-storage",
    page: "/",
    component: "CollectionMedia",
    directory: "furniture",
    filename: "collection-bedroom-storage.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject:
      "Wardrobe, chest of drawers and bed drawn as a bedroom-storage motif.",
    intendedSubject:
      "Bedroom with a made bed, a floor-to-ceiling timber wardrobe and soft neutral textiles.",
    aspect: { mobile: "4/3", lg: "4/3" },
    minDimensions: { width: 1600, height: 1200 },
    desktopCrop: "4:3; keep the wardrobe front and the bed corner in frame.",
    mobileCrop: "4:3; prioritise the wardrobe face with a sliver of the bed.",
    focalPoint: "50% 50%",
    alt: "Bedroom with a made bed, a timber wardrobe and soft neutral textiles.",
  },
  "home.signature.lounge-chairs": {
    id: "home.signature.lounge-chairs",
    page: "/",
    component: "SignatureMedia",
    directory: "furniture",
    filename: "signature-lounge-chair.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject: "Lounge chair, side table and floor lamp line study.",
    intendedSubject:
      "Upholstered lounge chair with a solid timber frame beside a side table and floor lamp.",
    aspect: { mobile: "4/3", lg: "4/3" },
    minDimensions: { width: 1600, height: 1200 },
    desktopCrop: "4:3; chair centred with the lamp at the right edge.",
    mobileCrop: "4:3; chair and lamp; crop the side table if needed.",
    focalPoint: "50% 50%",
    alt: "Upholstered lounge chair with a solid timber frame beside a side table and floor lamp.",
  },
  "home.signature.dining-tables": {
    id: "home.signature.dining-tables",
    page: "/",
    component: "SignatureMedia",
    directory: "furniture",
    filename: "signature-dining-table.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject: "Dining table with sculpted legs and two chairs.",
    intendedSubject:
      "Solid wood dining table with sculpted legs and coordinated chairs in a calm dining room.",
    aspect: { mobile: "4/3", lg: "1/1" },
    minDimensions: { width: 1600, height: 1600 },
    desktopCrop: "Square 1:1 at lg; table centred with chairs visible on both sides.",
    mobileCrop: "4:3; full table length with the nearest chair.",
    focalPoint: "50% 50%",
    alt: "Solid wood dining table with sculpted legs and coordinated chairs in a calm dining room.",
  },
  "home.signature.wardrobes": {
    id: "home.signature.wardrobes",
    page: "/",
    component: "SignatureMedia",
    directory: "furniture",
    filename: "signature-wardrobe.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject: "Wardrobe elevation with handles and an armchair.",
    intendedSubject:
      "Floor-to-ceiling timber wardrobe with slender handles in a calm bedroom.",
    aspect: { mobile: "4/3", lg: "4/3" },
    minDimensions: { width: 1600, height: 1200 },
    desktopCrop: "4:3; wardrobe front centred, door reveals visible.",
    mobileCrop: "4:3; wardrobe face and handles; crop the armchair.",
    focalPoint: "50% 50%",
    alt: "Floor-to-ceiling timber wardrobe with slender handles in a calm bedroom.",
  },
  "home.signature.custom-furniture": {
    id: "home.signature.custom-furniture",
    page: "/",
    component: "SignatureMedia",
    directory: "furniture",
    filename: "signature-bespoke-console.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject: "Bespoke console with a curved edge, vessel and book.",
    intendedSubject:
      "Bespoke timber console with a curved edge and brass details in a quiet interior.",
    aspect: { mobile: "4/3", lg: "1/1" },
    minDimensions: { width: 1600, height: 1600 },
    desktopCrop: "Square 1:1 at lg; console centred with styling objects.",
    mobileCrop: "4:3; console front and curved edge.",
    focalPoint: "50% 50%",
    alt: "Bespoke timber console with a slender top and tapered legs in a quiet interior.",
  },
  "home.craftsmanship": {
    id: "home.craftsmanship",
    page: "/",
    component: "CraftsmanshipMedia",
    directory: "interiors",
    filename: "home-craftsmanship-lived-in.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject:
      "Interior study with a console, dining table and window light.",
    intendedSubject:
      "Nigerian craftsman hand-sanding the crest rail of a walnut dining chair at a workbench, with the tool wall, clamped frame and timber behind.",
    aspect: { mobile: "4/3", lg: "4/5" },
    minDimensions: { width: 2000, height: 2500 },
    desktopCrop:
      "Portrait 4:5 at lg; craftsman, hands, sanding block and chair crest centred, louvered window left and tool wall behind.",
    mobileCrop:
      "4:3; keep the hands, sanding block, crest rail and workbench inside; the head crown may sit near the top edge.",
    focalPoint: "50% 50%",
    alt: "A Nigerian craftsman hand-sanding the crest rail of a wooden dining chair in his workshop.",
  },
  "catalogue.intro": {
    id: "catalogue.intro",
    page: "/furniture",
    component: "CatalogueMedia",
    directory: "interiors",
    filename: "catalogue-showroom-elevation.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject:
      "Wide showroom elevation with console, lounge seating and floor lamp.",
    intendedSubject:
      "Contemporary Nigerian furniture showroom connected to a working workshop: a walnut dining table and chairs on a jute rug, a craftsperson adjusting a chair, and a bench, tool wall, clamps and timber beyond.",
    aspect: { mobile: "4/3", md: "16/9", lg: "21/9" },
    minDimensions: { width: 3360, height: 1440 },
    desktopCrop:
      "Panoramic 21:9 at lg; showroom furniture band left of centre, craftsperson centre, workshop bench and tool wall at right.",
    mobileCrop:
      "4:3 below sm, 16:9 at sm; keep the dining table, the complete chair at the table, the craftsperson and the workshop bench/tool wall in view; the table's far-left end may crop.",
    focalPoint: "50% 60%",
    alt: "A contemporary Nigerian furniture showroom with a wooden dining setting and a craftsperson adjusting a chair in the workshop beyond.",
  },
  "catalogue.room.living-room": {
    id: "catalogue.room.living-room",
    page: "/furniture",
    component: "CollectionMedia",
    directory: "furniture",
    filename: "catalogue-living-room.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject:
      "Living-room seating group drawn as a catalogue room motif.",
    intendedSubject:
      "Living-room furniture arranged for conversation on a textured neutral rug.",
    aspect: { mobile: "4/3", lg: "4/3" },
    minDimensions: { width: 1600, height: 1200 },
    desktopCrop: "4:3; keep the full seating group and rug edges.",
    mobileCrop: "4:3; sofa and coffee table centred.",
    focalPoint: "50% 50%",
    alt: "Living-room furniture arranged for conversation on a textured neutral rug.",
  },
  "catalogue.room.dining": {
    id: "catalogue.room.dining",
    page: "/furniture",
    component: "CollectionMedia",
    directory: "furniture",
    filename: "catalogue-dining.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject: "Dining table setting drawn as a catalogue room motif.",
    intendedSubject:
      "Dining setting with a timber table, upholstered chairs and a low centrepiece.",
    aspect: { mobile: "4/3", lg: "1/1" },
    minDimensions: { width: 1600, height: 1600 },
    desktopCrop: "Square 1:1 at lg; whole table with chairs on both sides.",
    mobileCrop: "4:3; table and two chairs.",
    focalPoint: "50% 50%",
    alt: "Dining setting with a timber table, upholstered chairs and a low centrepiece.",
  },
  "catalogue.room.bedroom-storage": {
    id: "catalogue.room.bedroom-storage",
    page: "/furniture",
    component: "CollectionMedia",
    directory: "furniture",
    filename: "catalogue-bedroom-storage.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject:
      "Wardrobe and bed drawn as a catalogue bedroom-storage motif.",
    intendedSubject:
      "Bedroom storage wall with a timber wardrobe, drawers and a linen bench.",
    aspect: { mobile: "4/3", lg: "4/3" },
    minDimensions: { width: 1600, height: 1200 },
    desktopCrop: "4:3; wardrobe wall and bench.",
    mobileCrop: "4:3; wardrobe face and drawer run.",
    focalPoint: "50% 50%",
    alt: "Bedroom storage wall with a timber wardrobe, drawers and a linen bench.",
  },
  "custom-furniture.intro": {
    id: "custom-furniture.intro",
    page: "/custom-furniture",
    component: "CustomFurnitureMedia",
    directory: "craftsmanship",
    filename: "custom-furniture-bespoke-study.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject:
      "Drafting study of a console with dimension marks, samples and a stool.",
    intendedSubject:
      "Nigerian furniture maker marking joinery on a walnut console leg with a pencil and steel square, the full-scale drawing and a clamped frame beside the work.",
    aspect: { mobile: "4/3", lg: "4/5" },
    minDimensions: { width: 2000, height: 2500 },
    desktopCrop:
      "Portrait 4:5 at lg; maker at right, hands, pencil and square on the clamped walnut leg, drawing and tool wall left.",
    mobileCrop:
      "4:3; keep the hands, pencil, steel square, clamped walnut leg and the full-scale drawing inside.",
    focalPoint: "50% 50%",
    alt: "A Nigerian furniture maker marking joinery on a console leg beside a full-scale furniture drawing.",
  },
  "about.intro": {
    id: "about.intro",
    page: "/about",
    component: "AboutMedia",
    directory: "interiors",
    filename: "about-home-chairs-table-wardrobe.jpeg",
    status: "supplied",
    placeholderLabel: "Conceptual artwork",
    placeholderSubject:
      "Home study bringing a chair, dining table and wardrobe together.",
    intendedSubject:
      "Home interior bringing a lounge chair, dining table and timber wardrobe together in one view.",
    aspect: { mobile: "4/3", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop: "Portrait 4:5 at lg; keep all three furniture groups visible.",
    mobileCrop: "4:3; chair and table, wardrobe at the edge.",
    focalPoint: "50% 50%",
    alt: "Home interior bringing a lounge chair, dining table and timber wardrobe together in one view.",
  },
  "about.room.living-room": {
    id: "about.room.living-room",
    page: "/about",
    component: "CollectionMedia",
    directory: "interiors",
    filename: "about-living-room.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject: "Living-room group drawn as a room card motif.",
    intendedSubject:
      "Lounge seating with a low table and woven rug in natural light.",
    aspect: { mobile: "4/3", md: "4/3", lg: "4/3" },
    minDimensions: { width: 1200, height: 900 },
    desktopCrop: "4:3; seating and low table centred in a third-width card.",
    mobileCrop: "4:3; sofa and table fill the card.",
    focalPoint: "50% 50%",
    alt: "Lounge seating with a low table and woven rug in natural light.",
  },
  "about.room.dining": {
    id: "about.room.dining",
    page: "/about",
    component: "CollectionMedia",
    directory: "interiors",
    filename: "about-dining.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject: "Dining group drawn as a room card motif.",
    intendedSubject:
      "Dining table and chairs set beside a window with soft daylight.",
    aspect: { mobile: "4/3", md: "4/3", lg: "4/3" },
    minDimensions: { width: 1200, height: 900 },
    desktopCrop: "4:3; table and chairs centred in a third-width card.",
    mobileCrop: "4:3; table and nearest chairs fill the card.",
    focalPoint: "50% 50%",
    alt: "Dining table and chairs set beside a window with soft daylight.",
  },
  "about.room.bedroom-storage": {
    id: "about.room.bedroom-storage",
    page: "/about",
    component: "CollectionMedia",
    directory: "interiors",
    filename: "about-bedroom-storage.jpeg",
    status: "supplied",
    placeholderLabel: "Image placeholder",
    placeholderSubject: "Wardrobe and bed drawn as a room card motif.",
    intendedSubject:
      "Bedroom with timber storage, layered linen and a calm neutral palette.",
    aspect: { mobile: "4/3", md: "4/3", lg: "4/3" },
    minDimensions: { width: 1200, height: 900 },
    desktopCrop: "4:3; storage wall and bed corner in a third-width card.",
    mobileCrop: "4:3; wardrobe and bed fill the card.",
    focalPoint: "50% 50%",
    alt: "Bedroom with timber storage, layered linen and a calm neutral palette.",
  },

  /*
   * Made-to-order collection (Phase 14.06).
   *
   * Fifteen conceptual studio photographs of pieces Abitim can make to order,
   * five per room, in the same photographic identity as the Inspiration
   * studies: warm natural daylight, ivory/sand/walnut palette, the complete
   * piece in a 4:5 portrait frame, restrained styling, no text, logos, people,
   * prices or claims. Masters are 1024×1280 JPEGs resampled from
   * 895×1120–1024×1280 generations.
   */
  "catalogue.made.rattan-lounge-chair": {
    id: "catalogue.made.rattan-lounge-chair",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "rattan-lounge-chair.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a walnut lounge chair with woven cane side panels and an ivory cushion beside a tall window.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete chair with breathing room above and visible floor below.",
    mobileCrop:
      "Portrait 4:5; chair centred, window and planting at the edges.",
    focalPoint: "50% 50%",
    alt: "Walnut lounge chair with woven cane side panels and an ivory cushion beside a tall window.",
  },
  "catalogue.made.chaise-sectional": {
    id: "catalogue.made.chaise-sectional",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "chaise-sectional.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a low modular sectional in warm sand bouclé with rounded arms, a charcoal accent cushion and a round walnut table at its edge.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; both runs of the sectional in frame with rug and wall breathing room above.",
    mobileCrop:
      "Portrait 4:5; sectional centred with the table cropped at the right edge.",
    focalPoint: "50% 50%",
    alt: "Low modular sectional sofa in warm sand bouclé with a charcoal cushion and a round walnut table at its edge.",
  },
  "catalogue.made.round-coffee-table": {
    id: "catalogue.made.round-coffee-table",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "round-coffee-table.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a low round coffee table with a honed travertine top and a fluted walnut drum base on an ivory wool rug.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete table centred with rug around it and a sofa edge at the left.",
    mobileCrop:
      "Portrait 4:5; table and travertine top in frame, bowl visible on top.",
    focalPoint: "50% 50%",
    alt: "Round coffee table with a pale travertine top and a fluted walnut drum base on an ivory rug.",
  },
  "catalogue.made.fluted-media-console": {
    id: "catalogue.made.fluted-media-console",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "fluted-media-console.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a long low walnut media console with fluted and framed doors, brass pulls and tapered legs against an ivory plaster wall.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete console in frame with generous wall above and floor below.",
    mobileCrop:
      "Portrait 4:5; console front and door panels centred, vase and books visible on top.",
    focalPoint: "50% 50%",
    alt: "Low walnut media console with fluted and panelled doors, brass pulls and tapered legs against an ivory wall.",
  },
  "catalogue.made.open-bookshelf": {
    id: "catalogue.made.open-bookshelf",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "open-bookshelf.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a tall open walnut bookshelf with slim shelves and a closed two-door cabinet at its base, styled with books and ceramics.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete shelving unit in frame with wall breathing room above and floor below.",
    mobileCrop:
      "Portrait 4:5; full shelving wall centred, lower cabinet visible.",
    focalPoint: "50% 50%",
    alt: "Open walnut bookshelf with a closed two-door cabinet at its base, styled with books and ceramics.",
  },
  "catalogue.made.round-pedestal-dining-table": {
    id: "catalogue.made.round-pedestal-dining-table",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "round-pedestal-dining-table.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a round walnut dining table on a sculpted pedestal of four curved supports, with two ivory chairs and a woven pendant above.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete table and pedestal in frame with headroom for the pendant.",
    mobileCrop:
      "Portrait 4:5; round tabletop and pedestal centred, chairs at the far side.",
    focalPoint: "50% 50%",
    alt: "Round walnut dining table with a sculpted pedestal base and two ivory upholstered chairs beneath a woven pendant.",
  },
  "catalogue.made.boucle-dining-chair": {
    id: "catalogue.made.boucle-dining-chair",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "boucle-dining-chair.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a single dining chair upholstered in ivory bouclé with a rounded curved back and tapered walnut legs in warm daylight.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete chair centred with breathing room above and floor below.",
    mobileCrop:
      "Portrait 4:5; chair centred, rounded back and walnut legs in frame.",
    focalPoint: "50% 50%",
    alt: "Ivory bouclé dining chair with a rounded curved back and tapered walnut legs in warm daylight.",
  },
  "catalogue.made.fluted-sideboard": {
    id: "catalogue.made.fluted-sideboard",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "fluted-sideboard.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a long low walnut sideboard with fluted doors, brass knobs and tapered legs, styled with ceramic vases and a stone bowl beneath a framed artwork.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete sideboard in frame with artwork and window light above.",
    mobileCrop:
      "Portrait 4:5; fluted sideboard front centred with vases on top.",
    focalPoint: "50% 50%",
    alt: "Long walnut sideboard with fluted doors, brass knobs and tapered legs beneath a framed artwork.",
  },
  "catalogue.made.woven-bar-stool": {
    id: "catalogue.made.woven-bar-stool",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "woven-bar-stool.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a walnut counter-height stool with a woven cane seat and backrest and a brass footrest beside a stone counter.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete stool in frame with breathing room above and floor below.",
    mobileCrop:
      "Portrait 4:5; stool centred, woven back and cane seat readable.",
    focalPoint: "50% 50%",
    alt: "Walnut counter stool with a woven cane seat and backrest and a brass footrest beside a stone counter.",
  },
  "catalogue.made.bar-trolley": {
    id: "catalogue.made.bar-trolley",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "bar-trolley.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a slim walnut drinks trolley with two trays, a raised handle and brass castors, holding a bottle and two glasses.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete trolley in frame with wall breathing room above and floor below.",
    mobileCrop:
      "Portrait 4:5; trolley centred, both trays and castors visible.",
    focalPoint: "50% 50%",
    alt: "Walnut drinks trolley with two trays, a raised handle and brass castors, holding a bottle and two glasses.",
  },
  "catalogue.made.curved-headboard-bed": {
    id: "catalogue.made.curved-headboard-bed",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "curved-headboard-bed.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a bed with a tall softly curved ivory bouclé headboard, layered linen bedding and a low walnut plinth in a calm bedroom.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete bed in frame with wall breathing room above and floor below.",
    mobileCrop:
      "Portrait 4:5; curved headboard and linen bedding centred, plinth visible.",
    focalPoint: "50% 50%",
    alt: "Bed with a softly curved ivory bouclé headboard, layered linen and a low walnut plinth in a calm bedroom.",
  },
  "catalogue.made.three-drawer-nightstand": {
    id: "catalogue.made.three-drawer-nightstand",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "three-drawer-nightstand.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a compact three-drawer walnut nightstand with rounded corners, brass knobs and tapered legs, with a ceramic lamp and book on top beside a bed.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete nightstand in frame with the bed edge behind and lamp above.",
    mobileCrop:
      "Portrait 4:5; nightstand centred, three drawers and brass knobs visible.",
    focalPoint: "50% 50%",
    alt: "Three-drawer walnut nightstand with rounded corners and brass knobs beside a bed, with a ceramic lamp on top.",
  },
  "catalogue.made.six-drawer-dresser": {
    id: "catalogue.made.six-drawer-dresser",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "six-drawer-dresser.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a six-drawer walnut dresser with fluted drawer fronts, brass pulls and tapered legs against an ivory wall, styled with a vase and stone bowl.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete dresser in frame with generous wall above and floor below.",
    mobileCrop:
      "Portrait 4:5; fluted drawer fronts centred, vase and bowl visible on top.",
    focalPoint: "50% 50%",
    alt: "Six-drawer walnut dresser with fluted drawer fronts, brass pulls and tapered legs against an ivory wall.",
  },
  "catalogue.made.dressing-table": {
    id: "catalogue.made.dressing-table",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "dressing-table.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a slim walnut dressing table with a single drawer and an arched mirror above, with an ivory upholstered stool tucked beneath in a calm bedroom.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete table, arched mirror and stool in frame with floor below.",
    mobileCrop:
      "Portrait 4:5; mirror and table stacked in frame, stool centred beneath.",
    focalPoint: "50% 50%",
    alt: "Walnut dressing table with a single drawer and arched mirror, with an ivory upholstered stool tucked beneath.",
  },
  "catalogue.made.foot-of-bed-bench": {
    id: "catalogue.made.foot-of-bed-bench",
    page: "/furniture",
    component: "CatalogueMadeToOrder",
    directory: "made-to-order",
    filename: "foot-of-bed-bench.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Made-to-order concept: a cushioned bench in warm sand bouclé with slim walnut legs and a stretcher at the foot of a made bed with ivory linen.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1024, height: 1280 },
    desktopCrop:
      "Portrait 4:5; complete bench in frame with the bed edge behind and floor below.",
    mobileCrop:
      "Portrait 4:5; bench centred with the linen bed behind it.",
    focalPoint: "50% 50%",
    alt: "Upholstered bench in warm sand bouclé with walnut legs and a stretcher at the foot of a made bed.",
  },

  /*
   * Inspiration gallery (Phase 09.04; photography supplied in Phase 09.05).
   *
   * One consistent photographic identity across the set: warm contemporary
   * interiors, natural daylight from the left, deep charcoal and warm ivory
   * palette with walnut and sand accents, restrained styling, no text, logos,
   * people, prices or claims. Furniture studies are 4:5 portrait with the
   * complete piece in frame; room studies are 16:9 landscape.
   */
  "inspiration.furniture.curve-lounge-chair": {
    id: "inspiration.furniture.curve-lounge-chair",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-chair-curve-lounge.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a low lounge chair with a curved back and tapered legs, placed beside a tall window in warm daylight.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; whole chair with breathing room above the back and visible floor beneath.",
    mobileCrop:
      "Portrait 4:5; chair centred, window light at the left edge.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of a low lounge chair with a curved back and tapered legs beside a tall window.",
  },
  "inspiration.furniture.ladder-dining-chair": {
    id: "inspiration.furniture.ladder-dining-chair",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-chair-ladder-dining.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of an upright dining chair with a ladder back, set against a quiet ivory wall beside a long table edge.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; entire chair with a sliver of table and wall, headroom above the back.",
    mobileCrop:
      "Portrait 4:5; chair centred with the table edge entering from the right.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of an upright dining chair with a ladder back beside a long table edge.",
  },
  "inspiration.furniture.arc-occasional-chair": {
    id: "inspiration.furniture.arc-occasional-chair",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-chair-arc-occasional.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a compact occasional chair with a rounded shell and low arms, in a calm bedroom corner.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; chair complete, soft wall shadow behind, floor visible below.",
    mobileCrop:
      "Portrait 4:5; rounded shell centred with the corner walls framing it.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of a compact occasional chair with a rounded shell in a calm bedroom corner.",
  },
  "inspiration.furniture.seam-dining-table": {
    id: "inspiration.furniture.seam-dining-table",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-table-seam-dining.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a long dining table with a fine central seam and a plain trestle base in a bright dining room.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; table set diagonally so the length reads, both trestle legs visible.",
    mobileCrop:
      "Portrait 4:5; table end and seam leading into the frame, chairs cropped at the edges.",
    focalPoint: "50% 55%",
    alt: "Conceptual study of a long dining table with a fine central seam and a plain trestle base.",
  },
  "inspiration.furniture.halo-coffee-table": {
    id: "inspiration.furniture.halo-coffee-table",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-table-halo-coffee.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a low round coffee table with a softened edge, centred on a textured neutral rug.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; full tabletop ellipse, rug texture and a hint of seating at the edge.",
    mobileCrop:
      "Portrait 4:5; table centred, rug visible around it, seating cropped.",
    focalPoint: "50% 60%",
    alt: "Conceptual study of a low round coffee table with a softened edge on a textured neutral rug.",
  },
  "inspiration.furniture.column-side-table": {
    id: "inspiration.furniture.column-side-table",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-table-column-side.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a small round side table on a single column, beside a bed with linen bedding.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; whole side table with the bed edge behind and lamp light above.",
    mobileCrop:
      "Portrait 4:5; table centred with a soft bed edge at the right.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of a small round side table on a single column beside a bed.",
  },
  "inspiration.furniture.soft-edge-sofa": {
    id: "inspiration.furniture.soft-edge-sofa",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-sofa-soft-edge.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a deep sofa with softened edges and a low back, arranged with a low table in a living room.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; sofa three-quarter view, complete arms and low back, table cropped at the edge.",
    mobileCrop:
      "Portrait 4:5; sofa centred and complete, cushion line visible.",
    focalPoint: "50% 55%",
    alt: "Conceptual study of a deep sofa with softened edges and a low back in a living room.",
  },
  "inspiration.furniture.bench-seat-sofa": {
    id: "inspiration.furniture.bench-seat-sofa",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-sofa-bench-seat.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a clean-lined sofa on a slender base, set straight against a pale wall with daylight from the left.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; full sofa width, slender base and shadow line visible, wall breathing room above.",
    mobileCrop:
      "Portrait 4:5; sofa centred with equal wall margins and the base in frame.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of a clean-lined sofa on a slender base against a pale wall.",
  },
  "inspiration.furniture.corner-return-sofa": {
    id: "inspiration.furniture.corner-return-sofa",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-sofa-corner-return.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a corner sofa with a continuous low back, turning the corner of a warm living room.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; both runs of the corner in frame, low back continuous, floor visible in front.",
    mobileCrop:
      "Portrait 4:5; corner centred, both arms cropped cleanly at the frame edges.",
    focalPoint: "50% 55%",
    alt: "Conceptual study of a corner sofa with a continuous low back in a warm living room.",
  },
  "inspiration.furniture.slatted-wardrobe": {
    id: "inspiration.furniture.slatted-wardrobe",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-storage-slatted-wardrobe.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a full-height wardrobe with vertical slats and flush handles, closing one bedroom wall.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; wardrobe elevation with even margins, handles and slat rhythm readable.",
    mobileCrop:
      "Portrait 4:5; wardrobe face centred, slats vertical, a sliver of floor at the bottom.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of a full-height wardrobe with vertical slats and flush handles.",
  },
  "inspiration.furniture.low-console-chest": {
    id: "inspiration.furniture.low-console-chest",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-storage-low-console-chest.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a long low chest of drawers on a plain base, placed at the end of a made bed.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; chest front and top visible, bed edge behind, even daylight.",
    mobileCrop:
      "Portrait 4:5; chest centred with drawer lines horizontal, bed cropped.",
    focalPoint: "50% 55%",
    alt: "Conceptual study of a long low chest of drawers on a plain base at the end of a bed.",
  },
  "inspiration.furniture.open-shelf-wall": {
    id: "inspiration.furniture.open-shelf-wall",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-storage-open-shelf-wall.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of open shelving above a closed lower cabinet, with books and ceramic objects arranged calmly.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; full shelving wall with the lower cabinet, objects spaced and uncluttered.",
    mobileCrop:
      "Portrait 4:5; central shelf section with the closed base visible.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of open shelving above a closed lower cabinet with books and ceramics.",
  },
  "inspiration.furniture.waterfall-console": {
    id: "inspiration.furniture.waterfall-console",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-console-waterfall.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a narrow console whose top folds down into its legs, against an ivory entry wall.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; console three-quarter view, waterfall edge unbroken, floor shadow soft.",
    mobileCrop:
      "Portrait 4:5; console centred with a shallow object on top and wall above.",
    focalPoint: "50% 50%",
    alt: "Conceptual study of a narrow console with a continuous waterfall edge against an ivory wall.",
  },
  "inspiration.furniture.round-mirror-console": {
    id: "inspiration.furniture.round-mirror-console",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-console-round-mirror.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a slim console with a round mirror above it, composed as a quiet entry moment.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; mirror and console centred, mirror fully visible, floor line below.",
    mobileCrop:
      "Portrait 4:5; round mirror and slim console stacked in the frame.",
    focalPoint: "50% 45%",
    alt: "Conceptual study of a slim console with a round mirror above it in an entry.",
  },
  "inspiration.furniture.step-stool": {
    id: "inspiration.furniture.step-stool",
    page: "/inspiration",
    component: "InspirationCollection",
    directory: "inspiration-furniture",
    filename: "inspiration-console-step-stool.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual study of a small two-step stool with an open handle, standing beside a chair in warm light.",
    aspect: { mobile: "4/5", lg: "4/5" },
    minDimensions: { width: 1600, height: 2000 },
    desktopCrop:
      "Portrait 4:5; whole stool with both steps visible, chair edge behind, generous floor.",
    mobileCrop:
      "Portrait 4:5; stool centred, steps and handle readable, chair cropped.",
    focalPoint: "50% 55%",
    alt: "Conceptual study of a small two-step stool with an open handle beside a chair.",
  },
  "inspiration.room.living-room": {
    id: "inspiration.room.living-room",
    page: "/inspiration",
    component: "InspirationRooms",
    directory: "inspiration-rooms",
    filename: "inspiration-room-living-room.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Wide abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual living-room composition: a deep sofa, a low round table and a single lounge chair pulled slightly out of line, in warm daylight.",
    aspect: { mobile: "4/3", lg: "16/9" },
    minDimensions: { width: 2400, height: 1350 },
    desktopCrop:
      "Landscape 16:9; complete seating group, rug edges and window light, ceiling cropped.",
    mobileCrop:
      "Landscape 4:3; sofa and low table centred, chair at the right edge.",
    focalPoint: "50% 60%",
    alt: "Conceptual living room with a deep sofa, a low round table and a single lounge chair in warm daylight.",
  },
  "inspiration.room.dining-room": {
    id: "inspiration.room.dining-room",
    page: "/inspiration",
    component: "InspirationRooms",
    directory: "inspiration-rooms",
    filename: "inspiration-room-dining-room.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Wide abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual dining-room composition: a long table beneath a simple pendant, chairs set back to leave space around the table.",
    aspect: { mobile: "4/3", lg: "16/9" },
    minDimensions: { width: 2400, height: 1350 },
    desktopCrop:
      "Landscape 16:9; table length and pendant in frame, chairs complete, wall breathing room.",
    mobileCrop:
      "Landscape 4:3; table centre and two nearest chairs, pendant visible.",
    focalPoint: "50% 55%",
    alt: "Conceptual dining room with a long table beneath a simple pendant and chairs set back from it.",
  },
  "inspiration.room.bedroom": {
    id: "inspiration.room.bedroom",
    page: "/inspiration",
    component: "InspirationRooms",
    directory: "inspiration-rooms",
    filename: "inspiration-room-bedroom.jpeg",
    status: "supplied",
    placeholderLabel: "Photography pending",
    placeholderSubject: "Wide abstract frame study; no furniture is depicted.",
    intendedSubject:
      "Conceptual bedroom composition: a full-height wardrobe, a low chest and a single chair held together by a calm, continuous line.",
    aspect: { mobile: "4/3", lg: "16/9" },
    minDimensions: { width: 2400, height: 1350 },
    desktopCrop:
      "Landscape 16:9; wardrobe wall, bed end and chair in one view, floor line continuous.",
    mobileCrop:
      "Landscape 4:3; wardrobe and bed end centred, chair cropped at the edge.",
    focalPoint: "50% 55%",
    alt: "Conceptual bedroom with a full-height wardrobe, a low chest and a single chair in soft light.",
  },
};

export const homeCollectionAssets: Record<CollectionMotif, ImageAssetId> = {
  "living-room": "home.collection.living-room",
  dining: "home.collection.dining",
  "bedroom-storage": "home.collection.bedroom-storage",
};

export const signatureAssets: Record<SignatureMotif, ImageAssetId> = {
  "lounge-chairs": "home.signature.lounge-chairs",
  "dining-tables": "home.signature.dining-tables",
  wardrobes: "home.signature.wardrobes",
  "custom-furniture": "home.signature.custom-furniture",
};

export const catalogueRoomAssets: Record<CollectionMotif, ImageAssetId> = {
  "living-room": "catalogue.room.living-room",
  dining: "catalogue.room.dining",
  "bedroom-storage": "catalogue.room.bedroom-storage",
};

export const aboutRoomAssets: Record<CollectionMotif, ImageAssetId> = {
  "living-room": "about.room.living-room",
  dining: "about.room.dining",
  "bedroom-storage": "about.room.bedroom-storage",
};

export function getImageAsset(id: ImageAssetId): ResolvedImageAsset {
  const asset = imageAssets[id];
  return {
    ...asset,
    src:
      asset.status === "supplied"
        ? `/images/abitim/${asset.directory}/${asset.filename}`
        : null,
  };
}
