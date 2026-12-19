import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { getImageAsset } from "@/data/image-assets";

type AboutMediaProps = {
  caption: string;
  className?: string;
};

function ConsideredHomeStudy() {
  return (
    <g>
      <rect
        x="140"
        y="236"
        width="150"
        height="118"
        strokeWidth="2"
        className="fill-ivory stroke-line-strong"
      />
      <line x1="215" y1="236" x2="215" y2="354" strokeWidth="2" className="stroke-line-strong" />

      <path
        d="M130 600 V520 Q130 492 158 492 H262 Q290 492 290 520 V600"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <rect x="142" y="586" width="136" height="46" strokeWidth="2" className="fill-ivory stroke-walnut-deep" />
      <rect x="122" y="558" width="22" height="78" strokeWidth="2" className="fill-ivory stroke-walnut-deep" />
      <rect x="276" y="558" width="22" height="78" strokeWidth="2" className="fill-ivory stroke-walnut-deep" />
      <rect x="150" y="632" width="10" height="46" className="fill-walnut-deep" />
      <rect x="260" y="632" width="10" height="46" className="fill-walnut-deep" />

      <line x1="332" y1="620" x2="332" y2="462" strokeWidth="2" className="stroke-walnut" />
      <path d="M310 462 L320 424 H344 L354 462 Z" strokeWidth="2" className="fill-ivory stroke-walnut" />

      <line x1="468" y1="0" x2="468" y2="244" strokeWidth="2" className="stroke-line-strong" />
      <path d="M440 244 L456 206 H480 L496 244 Z" strokeWidth="2" className="fill-ivory stroke-walnut" />
      <ellipse cx="468" cy="244" rx="26" ry="5" className="fill-walnut-deep" />

      <rect x="356" y="602" width="224" height="16" className="fill-walnut-deep" />
      <rect x="372" y="618" width="12" height="128" className="fill-walnut-deep" />
      <rect x="552" y="618" width="12" height="128" className="fill-walnut-deep" />
      <path
        d="M428 602 C428 582 438 570 468 570 C498 570 508 582 508 602 Z"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />

      <path
        d="M330 586 V520 Q330 504 346 504 H366 V586"
        strokeWidth="2"
        className="fill-none stroke-walnut-deep"
      />
      <path
        d="M570 586 V520 Q570 504 586 504 H606 V586"
        strokeWidth="2"
        className="fill-none stroke-walnut-deep"
      />
      <line x1="330" y1="586" x2="322" y2="640" strokeWidth="3" className="stroke-walnut-deep" />
      <line x1="366" y1="586" x2="374" y2="640" strokeWidth="3" className="stroke-walnut-deep" />
      <line x1="570" y1="586" x2="562" y2="640" strokeWidth="3" className="stroke-walnut-deep" />
      <line x1="606" y1="586" x2="614" y2="640" strokeWidth="3" className="stroke-walnut-deep" />

      <ellipse cx="468" cy="700" rx="170" ry="14" strokeWidth="2" className="fill-none stroke-line-strong" />

      <rect
        x="612"
        y="430"
        width="118"
        height="350"
        strokeWidth="2"
        className="fill-ivory stroke-walnut-deep"
      />
      <line x1="671" y1="430" x2="671" y2="780" strokeWidth="2" className="stroke-walnut-deep" />
      <rect x="654" y="592" width="5" height="26" className="fill-walnut" />
      <rect x="683" y="592" width="5" height="26" className="fill-walnut" />
      <line x1="604" y1="430" x2="738" y2="430" strokeWidth="3" className="stroke-walnut-deep" />

      <line x1="70" y1="0" x2="70" y2="780" strokeWidth="2" className="stroke-line-strong" />
      <line x1="730" y1="0" x2="730" y2="780" strokeWidth="2" className="stroke-line-strong" />
    </g>
  );
}

export function AboutMedia({ caption, className }: AboutMediaProps) {
  const captionId = "about-media-caption";
  const image = getImageAsset("about.intro");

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
          <rect y="780" width="800" height="220" className="fill-walnut/10" />
          <line x1="0" y1="780" x2="800" y2="780" strokeWidth="2" className="stroke-charcoal" />
          <ConsideredHomeStudy />
        </svg>
      }
    />
  );
}
