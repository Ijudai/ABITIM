import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { getImageAsset } from "@/data/image-assets";

type CatalogueMediaProps = {
  caption: string;
  className?: string;
};

function ShowroomArtwork() {
  return (
    <g>
      <circle cx="548" cy="158" r="52" strokeWidth="2" className="fill-none stroke-walnut" />

      <rect
        x="820"
        y="110"
        width="210"
        height="270"
        strokeWidth="2"
        className="fill-ivory stroke-line-strong"
      />
      <line x1="925" y1="110" x2="925" y2="380" strokeWidth="2" className="stroke-line-strong" />
      <line x1="820" y1="245" x2="1030" y2="245" strokeWidth="2" className="stroke-line-strong" />
      <line x1="810" y1="380" x2="1040" y2="380" strokeWidth="2" className="stroke-walnut-deep" />

      <rect x="150" y="360" width="300" height="16" className="fill-walnut-deep" />
      <rect x="170" y="376" width="10" height="84" className="fill-walnut-deep" />
      <rect x="420" y="376" width="10" height="84" className="fill-walnut-deep" />
      <path
        d="M262 360 C262 338 274 326 290 326 C306 326 318 338 318 360 Z"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect x="342" y="342" width="16" height="18" className="fill-ivory stroke-walnut-deep" strokeWidth="2" />

      <ellipse cx="548" cy="462" rx="150" ry="15" strokeWidth="2" className="fill-none stroke-line-strong" />
      <path
        d="M470 380 V300 Q470 274 496 274 H596 Q622 274 622 300 V380"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="452"
        y="348"
        width="26"
        height="70"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="614"
        y="348"
        width="26"
        height="70"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect
        x="474"
        y="370"
        width="148"
        height="40"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <line x1="548" y1="300" x2="548" y2="370" strokeWidth="2" className="stroke-walnut-deep" />
      <line x1="500" y1="410" x2="494" y2="460" strokeWidth="3" className="stroke-walnut-deep" />
      <line x1="596" y1="410" x2="602" y2="460" strokeWidth="3" className="stroke-walnut-deep" />

      <rect x="690" y="402" width="90" height="12" className="fill-walnut-deep" />
      <line x1="735" y1="414" x2="735" y2="460" strokeWidth="3" className="stroke-walnut-deep" />
      <path
        d="M718 402 C718 390 724 384 735 384 C746 384 752 390 752 402 Z"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />

      <line x1="980" y1="460" x2="980" y2="210" strokeWidth="2" className="stroke-walnut" />
      <path d="M930 210 L952 160 H1008 L1030 210 Z" strokeWidth="2" className="fill-ivory stroke-walnut" />
      <ellipse cx="980" cy="460" rx="28" ry="6" className="fill-walnut-deep" />
    </g>
  );
}

export function CatalogueMedia({ caption, className }: CatalogueMediaProps) {
  const captionId = "catalogue-intro-caption";
  const image = getImageAsset("catalogue.intro");

  return (
    <PhotoFrame
      image={image}
      caption={caption}
      captionId={captionId}
      sizes="(min-width: 1280px) 1152px, 100vw"
      placeholderLabel="Conceptual artwork"
      parallax
      className={className}
      placeholder={
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <rect width="1200" height="600" className="fill-sand" />
          <rect y="460" width="1200" height="140" className="fill-walnut/10" />
          <line x1="90" y1="0" x2="90" y2="460" strokeWidth="2" className="stroke-line-strong" />
          <line x1="1110" y1="0" x2="1110" y2="460" strokeWidth="2" className="stroke-line-strong" />
          <line x1="0" y1="460" x2="1200" y2="460" strokeWidth="2" className="stroke-charcoal" />
          <ShowroomArtwork />
        </svg>
      }
    />
  );
}
