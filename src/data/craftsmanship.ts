export type CraftsmanshipStoryContent = {
  eyebrow: string;
  title: string;
  paragraphs: readonly [string, string];
  statement: string;
  mediaCaption: string;
};

/**
 * Provisional philosophy copy. It describes a design perspective and makes no
 * claims about founding date, experience, staff, techniques, materials,
 * facilities, awards or completed projects. The closing statement is a
 * typographic distillation of the paragraphs above it.
 */
export const craftsmanshipStory: CraftsmanshipStoryContent = {
  eyebrow: "The thinking behind the furniture",
  title: "A space becomes yours through the things you choose to put in it.",
  paragraphs: [
    "Furniture does more than fill a room. It creates places to gather, moments to pause, and spaces that reflect the people who live in them.",
    "At Abitim, we believe the right furniture should feel considered, personal, and at home in the spaces it occupies.",
  ],
  statement: "Considered pieces, lived-in spaces.",
  mediaCaption:
    "Conceptual artwork for the craftsmanship story. Final photography will show a contemporary Nigerian interior where Abitim furniture shapes the way a space is lived in.",
};
