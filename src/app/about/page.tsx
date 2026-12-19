import type { Metadata } from "next";
import { AboutClosing } from "@/components/about/AboutClosing";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutOffers } from "@/components/about/AboutOffers";
import { AboutPerspective } from "@/components/about/AboutPerspective";
import { AboutSpaces } from "@/components/about/AboutSpaces";
import { FullBleedBand } from "@/components/ui/FullBleedBand";
import { editorialBands } from "@/data/editorial-bands";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Craft",
  description:
    "How Abitim Luxury Furniture Enterprise approaches furniture for everyday spaces, and the ready-made pieces and custom commissions it offers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutPerspective />
      <FullBleedBand band={editorialBands.about} />
      <AboutOffers />
      <AboutSpaces />
      <AboutClosing />
    </>
  );
}
