import type { Metadata } from "next";
import { CatalogueBrowsing } from "@/components/catalogue/CatalogueBrowsing";
import { CatalogueClosing } from "@/components/catalogue/CatalogueClosing";
import { CatalogueIntro } from "@/components/catalogue/CatalogueIntro";
import { CatalogueInvitation } from "@/components/catalogue/CatalogueInvitation";
import { CatalogueRooms } from "@/components/catalogue/CatalogueRooms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Furniture Catalogue",
  description:
    "Browse Abitim furniture by room — living room, dining, bedroom and storage — or begin an enquiry about ready-made pieces and custom commissions.",
  path: "/furniture",
});

export default function FurniturePage() {
  return (
    <>
      <CatalogueIntro />
      <CatalogueRooms />
      <CatalogueBrowsing />
      <CatalogueInvitation />
      <CatalogueClosing />
    </>
  );
}
