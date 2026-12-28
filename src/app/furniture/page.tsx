import type { Metadata } from "next";
import { CatalogueBrowsing } from "@/components/catalogue/CatalogueBrowsing";
import { CatalogueClosing } from "@/components/catalogue/CatalogueClosing";
import { CatalogueIntro } from "@/components/catalogue/CatalogueIntro";
import { CatalogueInvitation } from "@/components/catalogue/CatalogueInvitation";
import { CatalogueMadeToOrder } from "@/components/catalogue/CatalogueMadeToOrder";
import { CatalogueRooms } from "@/components/catalogue/CatalogueRooms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Furniture Catalogue",
  description:
    "Browse Abitim furniture by room — living room, dining, bedroom and storage — explore made-to-order pieces, or begin an enquiry about a custom commission.",
  path: "/furniture",
});

export default function FurniturePage() {
  return (
    <>
      <CatalogueIntro />
      <CatalogueRooms />
      <CatalogueBrowsing />
      <CatalogueMadeToOrder />
      <CatalogueInvitation />
      <CatalogueClosing />
    </>
  );
}
