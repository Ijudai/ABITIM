import type { Metadata } from "next";
import { CustomFurnitureClosing } from "@/components/custom-furniture/CustomFurnitureClosing";
import { CustomFurnitureIdea } from "@/components/custom-furniture/CustomFurnitureIdea";
import { CustomFurnitureIntro } from "@/components/custom-furniture/CustomFurnitureIntro";
import { CustomFurnitureShare } from "@/components/custom-furniture/CustomFurnitureShare";
import { CustomFurnitureSteps } from "@/components/custom-furniture/CustomFurnitureSteps";
import { FullBleedBand } from "@/components/ui/FullBleedBand";
import { editorialBands } from "@/data/editorial-bands";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Custom Furniture",
  description:
    "Discuss a custom furniture idea with Abitim in Lagos — share the piece, room and details you have in mind, and start a conversation through WhatsApp.",
  path: "/custom-furniture",
});

export default function CustomFurniturePage() {
  return (
    <>
      <CustomFurnitureIntro />
      <CustomFurnitureIdea />
      <FullBleedBand band={editorialBands.customFurniture} />
      <CustomFurnitureShare />
      <CustomFurnitureSteps />
      <CustomFurnitureClosing />
    </>
  );
}
