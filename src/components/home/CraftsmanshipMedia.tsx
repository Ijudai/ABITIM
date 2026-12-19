import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { getImageAsset } from "@/data/image-assets";

type CraftsmanshipMediaProps = {
  caption: string;
  className?: string;
};

function StoryArtwork() {
  return (
    <g>
      <rect
        x="216"
        y="132"
        width="58"
        height="18"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="228"
        y="150"
        width="34"
        height="432"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="216"
        y="582"
        width="58"
        height="18"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="526"
        y="132"
        width="58"
        height="18"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="538"
        y="150"
        width="34"
        height="432"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="526"
        y="582"
        width="58"
        height="18"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="274"
        y="468"
        width="252"
        height="16"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect x="288" y="484" width="8" height="116" className="fill-walnut-deep" />
      <rect x="504" y="484" width="8" height="116" className="fill-walnut-deep" />
      <line
        x1="296"
        y1="548"
        x2="504"
        y2="548"
        strokeWidth="2"
        className="stroke-walnut-deep"
      />
      <path
        d="M382 468 C382 452 390 444 400 444 C410 444 418 452 418 468 Z"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
    </g>
  );
}

export function CraftsmanshipMedia({ caption, className }: CraftsmanshipMediaProps) {
  const captionId = "craftsmanship-story-caption";
  const image = getImageAsset("home.craftsmanship");

  return (
    <PhotoFrame
      image={image}
      caption={caption}
      captionId={captionId}
      sizes="(min-width: 1024px) 50vw, 100vw"
      placeholderLabel="Conceptual artwork"
      parallax
      className={className}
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
          <rect x="262" y="600" width="276" height="200" className="fill-ivory/30" />
          <line x1="120" y1="0" x2="120" y2="600" strokeWidth="2" className="stroke-line-strong" />
          <line x1="680" y1="0" x2="680" y2="600" strokeWidth="2" className="stroke-line-strong" />
          <line x1="0" y1="600" x2="800" y2="600" strokeWidth="2" className="stroke-charcoal" />
          <StoryArtwork />
        </svg>
      }
    />
  );
}
