import type { Metadata } from "next";
import { CraftsmanshipStory } from "@/components/home/CraftsmanshipStory";
import { CustomFurnitureCTA } from "@/components/home/CustomFurnitureCTA";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { Hero } from "@/components/home/Hero";
import { SignatureFurniture } from "@/components/home/SignatureFurniture";
import { FullBleedBand } from "@/components/ui/FullBleedBand";
import { editorialBands } from "@/data/editorial-bands";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Abitim Luxury Furniture Enterprise | Furniture Crafted in Nigeria",
  description:
    "Ready-made and custom furniture by Abitim Luxury Furniture Enterprise in Lagos — living room, dining and bedroom pieces, with bespoke commissions.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <SignatureFurniture />
      <FullBleedBand band={editorialBands.home} />
      <CraftsmanshipStory />
      <CustomFurnitureCTA />
    </>
  );
}
