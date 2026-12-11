import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { getImageAsset, type ImageAssetId } from "@/data/image-assets";
import type { SignatureMotif } from "@/data/signature-furniture";

type SignatureMediaProps = {
  motif: SignatureMotif;
  assetId: ImageAssetId;
  caption: string;
  className?: string;
};

function MotifArtwork({ motif }: { motif: SignatureMotif }) {
  switch (motif) {
    case "lounge-chairs":
      return (
        <g>
          <path
            d="M270 520 V400 Q270 360 310 360 H450 Q490 360 490 400 V520"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="240"
            y="450"
            width="42"
            height="110"
            rx="10"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="478"
            y="450"
            width="42"
            height="110"
            rx="10"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="276"
            y="500"
            width="208"
            height="64"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <line
            x1="380"
            y1="380"
            x2="380"
            y2="500"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <line
            x1="300"
            y1="564"
            x2="292"
            y2="600"
            strokeWidth="3"
            className="stroke-walnut-deep"
          />
          <line
            x1="460"
            y1="564"
            x2="468"
            y2="600"
            strokeWidth="3"
            className="stroke-walnut-deep"
          />
          <line
            x1="610"
            y1="600"
            x2="610"
            y2="250"
            strokeWidth="2"
            className="stroke-walnut"
          />
          <path
            d="M560 250 L586 190 H634 L660 250 Z"
            strokeWidth="2"
            className="fill-ivory stroke-walnut"
          />
        </g>
      );
    case "dining-tables":
      return (
        <g>
          <line
            x1="330"
            y1="0"
            x2="330"
            y2="150"
            strokeWidth="2"
            className="stroke-line-strong"
          />
          <line
            x1="470"
            y1="0"
            x2="470"
            y2="150"
            strokeWidth="2"
            className="stroke-line-strong"
          />
          <circle cx="330" cy="180" r="26" strokeWidth="2" className="fill-ivory stroke-walnut" />
          <circle cx="470" cy="180" r="26" strokeWidth="2" className="fill-ivory stroke-walnut" />
          <rect
            x="260"
            y="320"
            width="80"
            height="100"
            rx="4"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect
            x="460"
            y="320"
            width="80"
            height="100"
            rx="4"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <rect x="220" y="430" width="360" height="18" className="fill-walnut-deep" />
          <rect x="250" y="448" width="12" height="152" className="fill-walnut-deep" />
          <rect x="538" y="448" width="12" height="152" className="fill-walnut-deep" />
          <path
            d="M380 430 C380 408 390 398 400 398 C410 398 420 408 420 430 Z"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
        </g>
      );
    case "wardrobes":
      return (
        <g>
          <rect
            x="240"
            y="210"
            width="320"
            height="390"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <line
            x1="240"
            y1="240"
            x2="560"
            y2="240"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <line
            x1="320"
            y1="240"
            x2="320"
            y2="600"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <line
            x1="400"
            y1="240"
            x2="400"
            y2="600"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <line
            x1="480"
            y1="240"
            x2="480"
            y2="600"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <line
            x1="240"
            y1="576"
            x2="560"
            y2="576"
            strokeWidth="2"
            className="stroke-walnut-deep"
          />
          <rect x="387" y="370" width="6" height="48" className="fill-walnut" />
          <rect x="407" y="370" width="6" height="48" className="fill-walnut" />
          <path
            d="M590 600 V350 A50 50 0 0 1 690 350 V600"
            strokeWidth="2"
            className="fill-none stroke-line-strong"
          />
        </g>
      );
    case "custom-furniture":
      return (
        <g>
          <circle cx="400" cy="300" r="110" strokeWidth="2" className="fill-none stroke-line-strong" />
          <path
            d="M210 430 H590 V570 Q590 590 570 590 H230 Q210 590 210 570 Z"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <path
            d="M330 590 V510 A70 70 0 0 1 470 510 V590"
            strokeWidth="2"
            className="fill-sand stroke-walnut-deep"
          />
          <rect x="230" y="590" width="10" height="10" className="fill-walnut-deep" />
          <rect x="560" y="590" width="10" height="10" className="fill-walnut-deep" />
          <path
            d="M280 430 C280 408 290 396 300 396 C310 396 320 408 320 430 Z"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
          <path
            d="M370 430 H430 Q420 448 400 448 Q380 448 370 430 Z"
            strokeWidth="2"
            className="fill-ivory stroke-walnut-deep"
          />
        </g>
      );
  }
}

export function SignatureMedia({ motif, assetId, caption, className }: SignatureMediaProps) {
  const captionId = `${motif}-signature-caption`;
  const image = getImageAsset(assetId);

  return (
    <PhotoFrame
      image={image}
      caption={caption}
      captionId={captionId}
      sizes="(min-width: 1024px) 55vw, 100vw"
      placeholderLabel="Conceptual artwork"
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
          <line x1="120" y1="0" x2="120" y2="600" strokeWidth="2" className="stroke-line-strong" />
          <line x1="680" y1="0" x2="680" y2="600" strokeWidth="2" className="stroke-line-strong" />
          <line x1="0" y1="600" x2="800" y2="600" strokeWidth="2" className="stroke-charcoal" />
          <MotifArtwork motif={motif} />
        </svg>
      }
    />
  );
}
