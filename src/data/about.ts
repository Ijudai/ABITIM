export type AboutLink = {
  label: string;
  href: string;
};

export type AboutTheme = {
  title: string;
  description: string;
};

export type AboutOffering = {
  index: string;
  title: string;
  description: string;
  action: AboutLink;
};

export type AboutClosingLink = AboutLink & {
  description: string;
};

export type AboutPageContent = {
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    mediaCaption: string;
  };
  perspective: {
    eyebrow: string;
    title: string;
    paragraphs: readonly [string, string];
    themes: readonly [AboutTheme, AboutTheme, AboutTheme];
  };
  offers: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly [AboutOffering, AboutOffering];
  };
  spaces: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    description: string;
    whatsapp: {
      label: string;
      message: string;
    };
    links: readonly AboutClosingLink[];
  };
};

/**
 * Provisional About content. It sticks to what is verified: Abitim is a
 * Nigerian furniture business offering ready-made and custom furniture,
 * including pieces such as chairs, dining tables and wardrobes. It makes no
 * claims about founding date, staff, experience, workshop location, techniques,
 * materials, sourcing, certifications, awards, projects, capacity, delivery or
 * warranties. The perspective section is brand philosophy, not a description of
 * a proprietary process.
 */
export const aboutContent: AboutPageContent = {
  intro: {
    eyebrow: "About Abitim",
    title: "Furniture for contemporary Nigerian living.",
    description:
      "Abitim Luxury Furniture Enterprise is a Nigerian furniture business creating ready-made and custom furniture. Its offering includes pieces such as chairs, dining tables and wardrobes — furniture for the rooms where everyday life happens.",
    mediaCaption:
      "Conceptual artwork: an interior study bringing together a chair, a dining table and a wardrobe. Final photography will show completed Abitim furniture in a contemporary Nigerian home.",
  },
  perspective: {
    eyebrow: "Our perspective",
    title: "Furniture is part of the way a home works.",
    paragraphs: [
      "A room is more than its walls. It is shaped by the pieces placed within it — where people sit, where meals are shared, where things are kept, and how the space is moved through each day.",
      "The right pieces do not need to announce themselves. They need to suit the room, the people who use it and the way it is lived in — practical where it must be, comfortable where it matters, and considered in between.",
    ],
    themes: [
      {
        title: "Everyday living",
        description:
          "Furniture belongs to the routines of a home, not only to the occasions when guests arrive.",
      },
      {
        title: "The room and the piece",
        description:
          "A piece should respond to the proportions, light and purpose of the space it occupies.",
      },
      {
        title: "Personal and practical",
        description:
          "Preference and need sit together: what feels right, and what has to work.",
      },
    ],
  },
  offers: {
    eyebrow: "What Abitim offers",
    title: "Two ways to find the right piece.",
    description:
      "Abitim works with ready-made furniture and with custom pieces. Begin with either, depending on what you are looking for.",
    items: [
      {
        index: "01",
        title: "Ready-made furniture",
        description:
          "Explore the furniture catalogue, organised by room, with made-to-order pieces and ready-made furniture to choose from.",
        action: { label: "Explore the furniture", href: "/furniture" },
      },
      {
        index: "02",
        title: "Custom furniture",
        description:
          "Bring an idea, a room or a requirement, and discuss a piece made around your needs.",
        action: { label: "Discuss a custom idea", href: "/custom-furniture" },
      },
    ],
  },
  spaces: {
    eyebrow: "Furniture in everyday spaces",
    title: "The rooms that make a home.",
    description:
      "Living room, dining, bedroom and storage: different rooms, different needs, and furniture chosen to suit each one.",
    note: "Each room links to its section of the furniture catalogue.",
  },
  closing: {
    eyebrow: "Continue with Abitim",
    title: "Explore the furniture, or bring us the idea.",
    description:
      "Browse the catalogue by room, or start a conversation about a piece made for your space.",
    whatsapp: {
      label: "Discuss a furniture project",
      message:
        "Hello Abitim Luxury Furniture Enterprise, I'd like to discuss a furniture project. I'd be glad to share the piece, room or requirement I have in mind.",
    },
    links: [
      {
        label: "Explore ready-made furniture",
        description: "Browse the catalogue by room.",
        href: "/furniture",
      },
      {
        label: "Discuss a custom idea",
        description: "Share the piece, room or requirement you have in mind.",
        href: "/custom-furniture",
      },
      {
        label: "Contact Abitim",
        description: "Ask a question or begin an enquiry.",
        href: "/contact",
      },
    ],
  },
};
