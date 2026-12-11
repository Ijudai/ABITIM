import type { Metadata } from "next";
import { ContactClosing } from "@/components/contact/ContactClosing";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactEnquiries } from "@/components/contact/ContactEnquiries";
import { ContactIntro } from "@/components/contact/ContactIntro";
import { ContactSocial } from "@/components/contact/ContactSocial";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Abitim Luxury Furniture Enterprise in Lagos by WhatsApp or telephone, or explore the ready-made and custom furniture pages.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactDetails />
      <ContactEnquiries />
      <ContactSocial />
      <ContactClosing />
    </>
  );
}
