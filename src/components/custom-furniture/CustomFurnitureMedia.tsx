import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { getImageAsset } from "@/data/image-assets";

type CustomFurnitureMediaProps = {
  caption: string;
  className?: string;
};

function DraftingStudy() {
  return (
    <g>
      <line x1="600" y1="0" x2="600" y2="290" strokeWidth="2" className="stroke-line-strong" />
      <path d="M568 290 L590 248 H610 L632 290 Z" strokeWidth="2" className="fill-ivory stroke-walnut" />
      <ellipse cx="600" cy="290" rx="32" ry="5" className="fill-walnut-deep" />

      <line x1="150" y1="470" x2="530" y2="470" strokeWidth="2" className="stroke-walnut" />
      <line x1="150" y1="458" x2="150" y2="482" strokeWidth="2" className="stroke-walnut" />
      <line x1="530" y1="458" x2="530" y2="482" strokeWidth="2" className="stroke-walnut" />
      <line x1="150" y1="482" x2="150" y2="550" strokeWidth="2" className="stroke-line-strong" />
      <line x1="530" y1="482" x2="530" y2="550" strokeWidth="2" className="stroke-line-strong" />

      <rect
        x="150"
        y="550"
        width="380"
        height="190"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <line x1="340" y1="550" x2="340" y2="740" strokeWidth="2" className="stroke-walnut-deep" />
      <rect x="326" y="636" width="6" height="28" className="fill-walnut" />
      <rect x="348" y="636" width="6" height="28" className="fill-walnut" />
      <rect x="172" y="740" width="14" height="20" className="fill-walnut-deep" />
      <rect x="494" y="740" width="14" height="20" className="fill-walnut-deep" />

      <line x1="580" y1="550" x2="580" y2="760" strokeWidth="2" className="stroke-walnut" />
      <line x1="568" y1="550" x2="592" y2="550" strokeWidth="2" className="stroke-walnut" />
      <line x1="568" y1="760" x2="592" y2="760" strokeWidth="2" className="stroke-walnut" />

      <ellipse cx="666" cy="664" rx="46" ry="12" strokeWidth="2" className="fill-ivory stroke-walnut-deep" />
      <line x1="632" y1="670" x2="624" y2="760" strokeWidth="3" className="stroke-walnut-deep" />
      <line x1="700" y1="670" x2="708" y2="760" strokeWidth="3" className="stroke-walnut-deep" />

      <rect x="120" y="820" width="48" height="48" strokeWidth="2" className="fill-ivory stroke-walnut-deep" />
      <rect x="184" y="820" width="48" height="48" className="fill-walnut/25" />
      <rect x="248" y="820" width="48" height="48" className="fill-line-strong" />

      <circle cx="660" cy="866" r="56" strokeWidth="2" className="fill-none stroke-walnut" />
      <circle cx="660" cy="866" r="22" strokeWidth="2" className="fill-none stroke-walnut" />
    </g>
  );
}

export function CustomFurnitureMedia({ caption, className }: CustomFurnitureMediaProps) {
  const captionId = "custom-furniture-media-caption";
  const image = getImageAsset("custom-furniture.intro");

  return (
    <PhotoFrame
      image={image}
      caption={caption}
      captionId={captionId}
      sizes="(min-width: 1024px) 42vw, 100vw"
      placeholderLabel="Conceptual artwork"
      parallax
      className={className}
      placeholder={
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 800 1000"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <rect width="800" height="1000" className="fill-sand" />
          <rect y="760" width="800" height="240" className="fill-walnut/10" />
          <line x1="90" y1="0" x2="90" y2="760" strokeWidth="2" className="stroke-line-strong" />
          <line x1="710" y1="0" x2="710" y2="760" strokeWidth="2" className="stroke-line-strong" />
          <line x1="0" y1="760" x2="800" y2="760" strokeWidth="2" className="stroke-charcoal" />
          <DraftingStudy />
        </svg>
      }
    />
  );
}
