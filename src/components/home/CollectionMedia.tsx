import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { cn } from "@/lib/cn";
import { getImageAsset, type ImageAssetId } from "@/data/image-assets";
import type { CollectionMotif } from "@/data/collections";

type CollectionMediaProps = {
  motif: CollectionMotif;
  assetId: ImageAssetId;
  sizes: string;
  caption: string;
  zoomOnHover?: boolean;
  className?: string;
};

function MotifArtwork({ motif }: { motif: CollectionMotif }) {
  switch (motif) {
    case "living-room":
      return (
        <g>
          <path
            d="M240 520 V438 Q240 408 272 408 H528 Q560 408 560 438 V520"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="252"
            y="500"
            width="296"
            height="64"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="228"
            y="470"
            width="26"
            height="94"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="546"
            y="470"
            width="26"
            height="94"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <line
            x1="400"
            y1="408"
            x2="400"
            y2="500"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <rect x="258" y="564" width="10" height="36" className="fill-walnut-deep" />
          <rect x="532" y="564" width="10" height="36" className="fill-walnut-deep" />
          <circle cx="612" cy="536" r="36" strokeWidth="2" className="fill-none stroke-walnut" />
          <line
            x1="612"
            y1="572"
            x2="612"
            y2="600"
            strokeWidth="2"
            className="stroke-walnut"
          />
          <circle cx="400" cy="210" r="64" strokeWidth="2" className="fill-none stroke-walnut" />
        </g>
      );
    case "dining":
      return (
        <g>
          <line
            x1="400"
            y1="0"
            x2="400"
            y2="160"
            strokeWidth="2"
            className="stroke-line-strong"
          />
          <circle cx="400" cy="194" r="34" strokeWidth="2" className="fill-ivory stroke-walnut" />
          <rect
            x="212"
            y="322"
            width="92"
            height="128"
            rx="4"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="496"
            y="322"
            width="92"
            height="128"
            rx="4"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <ellipse
            cx="400"
            cy="438"
            rx="196"
            ry="34"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <line
            x1="236"
            y1="452"
            x2="236"
            y2="600"
            strokeWidth="3"
            className="stroke-walnut-deep"
          />
          <line
            x1="564"
            y1="452"
            x2="564"
            y2="600"
            strokeWidth="3"
            className="stroke-walnut-deep"
          />
        </g>
      );
    case "bedroom-storage":
      return (
        <g>
          <rect
            x="188"
            y="292"
            width="306"
            height="236"
            rx="6"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="216"
            y="352"
            width="120"
            height="62"
            rx="4"
            strokeWidth="2"
            className="fill-ivory stroke-line-strong"
          />
          <rect
            x="346"
            y="352"
            width="120"
            height="62"
            rx="4"
            strokeWidth="2"
            className="fill-ivory stroke-line-strong"
          />
          <rect
            x="168"
            y="512"
            width="348"
            height="92"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <line
            x1="168"
            y1="546"
            x2="516"
            y2="546"
            strokeWidth="2"
            className="stroke-line-strong"
          />
          <line
            x1="430"
            y1="512"
            x2="430"
            y2="604"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <rect
            x="576"
            y="232"
            width="116"
            height="380"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <line
            x1="634"
            y1="232"
            x2="634"
            y2="612"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <rect x="620" y="410" width="6" height="26" className="fill-walnut" />
          <rect x="642" y="410" width="6" height="26" className="fill-walnut" />
        </g>
      );
  }
}

export function CollectionMedia({
  motif,
  assetId,
  sizes,
  caption,
  zoomOnHover = false,
  className,
}: CollectionMediaProps) {
  const captionId = `${motif}-media-caption`;
  const image = getImageAsset(assetId);

  return (
    <PhotoFrame
      image={image}
      caption={caption}
      captionId={captionId}
      sizes={sizes}
      zoomOnHover={zoomOnHover}
      placeholderLabel="Image placeholder"
      className={cn(
        "transition-[border-color] duration-200 group-hover:border-line-strong group-focus-within:border-line-strong group-active:border-line-strong",
        className,
      )}
      placeholder={
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 800 800"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <rect width="800" height="800" className="fill-sand" />
          <rect y="600" width="800" height="200" className="fill-walnut/10" />
          <line x1="150" y1="0" x2="150" y2="600" strokeWidth="2" className="stroke-line-strong" />
          <line x1="650" y1="0" x2="650" y2="600" strokeWidth="2" className="stroke-line-strong" />
          <line x1="0" y1="600" x2="800" y2="600" strokeWidth="2" className="stroke-charcoal" />
          <MotifArtwork motif={motif} />
        </svg>
      }
    />
  );
}
