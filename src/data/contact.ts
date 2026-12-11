export type ContactAction = {
  label: string;
  href: string;
};

export type ContactTopic = {
  title: string;
  description: string;
};

export type ContactPageContent = {
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    primaryLabel: string;
    secondaryAction: ContactAction;
    message: string;
  };
  details: {
    eyebrow: string;
    description: string;
    labels: {
      whatsapp: string;
      phone: string;
      address: string;
      email: string;
      openingHours: string;
    };
    message: string;
  };
  enquiries: {
    eyebrow: string;
    title: string;
    description: string;
    topics: readonly ContactTopic[];
    actions: readonly [ContactAction, ContactAction];
  };
  social: {
    eyebrow: string;
    title: string;
    description: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    description: string;
    actionLabel: string;
    message: string;
    secondaryAction: ContactAction;
    contactEyebrow: string;
    contactTitle: string;
    contactDescription: string;
  };
};

const generalEnquiryMessage =
  "Hello Abitim Luxury Furniture Enterprise, I'd like to make an enquiry about your furniture.";

/**
 * Provisional contact-page copy. Business details themselves are not repeated
 * here: they come from `src/lib/site.ts`. The page promises no availability,
 * quotation turnaround or response time, and it assumes no enquiry form.
 */
export const contactContent: ContactPageContent = {
  intro: {
    eyebrow: "Contact",
    title: "Start a conversation with Abitim.",
    description:
      "Whether you are exploring ready-made furniture or thinking through a custom idea, you can reach the business directly by WhatsApp or telephone.",
    primaryLabel: "Message Abitim on WhatsApp",
    secondaryAction: {
      label: "Explore the furniture",
      href: "/furniture",
    },
    message: generalEnquiryMessage,
  },
  details: {
    eyebrow: "Contact information",
    description:
      "Reach the business directly by WhatsApp or telephone, or write to the address below.",
    labels: {
      whatsapp: "WhatsApp",
      phone: "Telephone",
      address: "Address",
      email: "Email",
      openingHours: "Opening hours",
    },
    message: generalEnquiryMessage,
  },
  enquiries: {
    eyebrow: "What to discuss",
    title: "Enquiries are welcome at every stage.",
    description:
      "From a piece in the catalogue to an idea for a particular room, an enquiry can begin with whatever you already know.",
    topics: [
      {
        title: "Ready-made furniture",
        description:
          "Ask about pieces in the catalogue or furniture for a room you have in mind.",
      },
      {
        title: "Custom furniture ideas",
        description:
          "Discuss a piece shaped around a space, a preference or a particular requirement.",
      },
      {
        title: "Furniture for a room",
        description:
          "Talk through what a living room, dining room, bedroom or storage area needs.",
      },
      {
        title: "General questions",
        description:
          "Ask about the furniture Abitim offers and how to begin a conversation.",
      },
    ],
    actions: [
      { label: "Browse ready-made furniture", href: "/furniture" },
      { label: "Discuss a custom idea", href: "/custom-furniture" },
    ],
  },
  social: {
    eyebrow: "Elsewhere",
    title: "Find Abitim online.",
    description: "Verified Abitim profiles, when they are available.",
  },
  closing: {
    eyebrow: "Continue the conversation",
    title: "A message is all it takes to begin.",
    description:
      "Share the piece, the room or the question you have in mind. Abitim can take it from there with you.",
    actionLabel: "Message Abitim on WhatsApp",
    message: generalEnquiryMessage,
    secondaryAction: {
      label: "Explore the furniture catalogue",
      href: "/furniture",
    },
    contactEyebrow: "Direct",
    contactTitle: "WhatsApp and telephone.",
    contactDescription:
      "Reach Abitim directly to begin an enquiry about furniture or a custom piece.",
  },
};
