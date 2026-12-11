import type { Metadata } from "next";
import { InspirationCollection } from "@/components/inspiration/InspirationCollection";
import { InspirationIntro } from "@/components/inspiration/InspirationIntro";
import { InspirationInvitation } from "@/components/inspiration/InspirationInvitation";
import { InspirationRooms } from "@/components/inspiration/InspirationRooms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Inspiration",
  description:
    "Explore furniture design ideas and interior inspiration, then enquire about creating a similar piece with Abitim Luxury Furniture Enterprise.",
  path: "/inspiration",
});

export default function InspirationPage() {
  return (
    <>
      <InspirationIntro />
      <InspirationCollection />
      <InspirationRooms />
      <InspirationInvitation />
    </>
  );
}
