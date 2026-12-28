import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getImageAsset } from "@/data/image-assets";

export const alt =
  "A Nigerian furniture craftsman shaping the crest rail of a wooden dining chair in his workshop, with the Abitim wordmark";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Generated once at build time from the homepage hero poster frame and the
// brand fonts already used by the site. Nothing here ships to the browser.
const hero = getImageAsset("home.hero").src;

if (!hero) {
  throw new Error("The homepage hero photograph is required for the OG image.");
}

const [cormorant, manrope, heroImage] = await Promise.all([
  readFile(join(process.cwd(), "src/assets/fonts/cormorant-garamond-500.ttf")),
  readFile(join(process.cwd(), "src/assets/fonts/manrope-600.ttf")),
  readFile(join(process.cwd(), "public", hero)),
]);

const heroSrc = `data:image/jpeg;base64,${heroImage.toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#24211E",
        }}
      >
        {/* The hero still is the film's opening frame, so it carries the film's
            ~9.6% widescreen matte; oversize the image and shift it up so the
            card shows only the clean full-bleed picture area, past the matte's
            couple of soft edge rows. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- satori renders a raw img; next/image does not run inside ImageResponse */}
        <img
          src={heroSrc}
          alt=""
          style={{
            position: "absolute",
            top: -82,
            left: 0,
            width: 1200,
            height: 792,
            objectFit: "cover",
            objectPosition: "50% 50%",
          }}
        />
        {/* Weight the lower edge and the wordmark column, as the hero does. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(to top, rgba(36,33,30,0.9) 0%, rgba(36,33,30,0.45) 42%, rgba(36,33,30,0) 72%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(to right, rgba(36,33,30,0.82) 0%, rgba(36,33,30,0.34) 46%, rgba(36,33,30,0) 74%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 72,
            bottom: 68,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: 104,
              lineHeight: 0.92,
              letterSpacing: "0.16em",
              color: "#F5F1E9",
            }}
          >
            ABITIM
          </div>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 2,
              marginTop: 26,
              marginBottom: 22,
              backgroundColor: "#916B49",
            }}
          />
          <div
            style={{
              fontFamily: "Manrope",
              fontSize: 18,
              letterSpacing: "0.24em",
              color: "#D9CCBA",
            }}
          >
            LUXURY FURNITURE ENTERPRISE
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Cormorant Garamond",
          data: cormorant,
          style: "normal",
          weight: 500,
        },
        {
          name: "Manrope",
          data: manrope,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
