export type CustomFurniturePoint = {
  index: string;
  title: string;
  description: string;
};

export type CustomFurniturePageContent = {
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    primaryLabel: string;
    secondaryAction: { label: string; href: string };
    message: string;
    mediaCaption: string;
  };
  idea: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    points: readonly CustomFurniturePoint[];
    note: string;
  };
  share: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly CustomFurniturePoint[];
    note: string;
  };
  steps: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly CustomFurniturePoint[];
    note: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    description: string;
    actionLabel: string;
    message: string;
    secondaryAction: { label: string; href: string };
  };
};

/**
 * Shared opening for custom enquiries so the homepage invitation and both
 * custom-page actions ask the same, clearly identified question.
 */
export const customEnquiryMessage =
  "Hello Abitim Luxury Furniture Enterprise, I'm interested in discussing a custom furniture idea. I'd like to share some details with you.";

/**
 * Provisional custom-furniture page copy. It describes a conversation about an
 * idea and makes no claim about materials, construction, capabilities,
 * guarantee of fulfilment, timelines, prices, delivery, installation or
 * after-sales service. The WhatsApp number itself lives in `src/lib/site.ts`
 * as verified central configuration.
 */
export const customFurnitureContent: CustomFurniturePageContent = {
  intro: {
    eyebrow: "Custom furniture",
    title: "Custom furniture, shaped around your ideas.",
    description:
      "If you have a piece in mind, or a room that needs something particular, you can discuss a custom furniture idea with Abitim. Share what you are looking for and talk through what may be possible.",
    primaryLabel: "Start a WhatsApp conversation",
    secondaryAction: {
      label: "Explore the furniture catalogue",
      href: "/furniture",
    },
    message: customEnquiryMessage,
    mediaCaption:
      "Conceptual artwork: a drafting study of a console with dimension marks and material samples. Final photography will show authentic Abitim furniture and workshop settings in Nigeria.",
  },
  idea: {
    eyebrow: "Made around your space",
    title: "When the right piece is not already made.",
    paragraphs: [
      "A room often asks for something specific: a console for a narrow wall, seating for the way a family gathers, or storage that makes better use of the space available.",
      "Custom furniture begins with that need. Instead of choosing from a fixed range, you can describe the piece you have in mind and discuss how it might suit your room, your preferences and the way you intend to use it.",
    ],
    points: [
      {
        index: "01",
        title: "Making use of a space",
        description:
          "A piece can be considered around the proportions and purpose of a particular room.",
      },
      {
        index: "02",
        title: "Personal preferences",
        description:
          "Appearance, proportions and details can be discussed around what feels right to you.",
      },
      {
        index: "03",
        title: "A particular setting",
        description:
          "Furniture for a specific room can be discussed with its use and character in mind.",
      },
      {
        index: "04",
        title: "An idea outside a range",
        description:
          "If what you want is not part of a ready-made range, it can still be the start of a conversation.",
      },
    ],
    note: "Whether a particular idea can be met depends on the piece and on the conversation with Abitim.",
  },
  share: {
    eyebrow: "Before you write",
    title: "What to share with Abitim.",
    description:
      "You do not need every detail settled before you write. A short description is enough to begin, and the conversation can grow from there.",
    items: [
      {
        index: "01",
        title: "The type of furniture",
        description:
          "A sofa, table, wardrobe, console or another piece you have in mind.",
      },
      {
        index: "02",
        title: "A photograph or reference",
        description:
          "An image of a piece you have seen, or of the room it is intended for, if you have one.",
      },
      {
        index: "03",
        title: "Approximate dimensions",
        description:
          "The available space, or the size you have in mind, where you know it.",
      },
      {
        index: "04",
        title: "Your preferred style",
        description:
          "The appearance, finish or character you would like the piece to have.",
      },
      {
        index: "05",
        title: "Any other requirements",
        description:
          "How the piece will be used, the setting it is for, or anything else that matters to you.",
      },
    ],
    note: "These are prompts, not requirements. Share what you have, and leave the rest for the conversation.",
  },
  steps: {
    eyebrow: "Getting started",
    title: "A simple way to begin.",
    description: "The enquiry is a conversation, not a form.",
    items: [
      {
        index: "01",
        title: "Think about the furniture you need",
        description:
          "Consider the piece, the room and how you would like it to be used.",
      },
      {
        index: "02",
        title: "Share your idea on WhatsApp",
        description:
          "Send a short description with any references or approximate dimensions you have.",
      },
      {
        index: "03",
        title: "Discuss the requirements",
        description:
          "Talk through the details with Abitim and what may be possible for your piece.",
      },
    ],
    note: "Sending a message starts a conversation. It does not place an order or confirm a quotation.",
  },
  closing: {
    eyebrow: "Begin the conversation",
    title: "Tell us what you have in mind.",
    description:
      "Describe the piece, the room or the idea. Abitim can take it from there with you.",
    actionLabel: "Enquire on WhatsApp",
    message: customEnquiryMessage,
    secondaryAction: {
      label: "Explore ready-made furniture",
      href: "/furniture",
    },
  },
};
