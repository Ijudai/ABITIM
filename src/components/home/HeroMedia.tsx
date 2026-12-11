import Image from "next/image";
import { getImageAsset } from "@/data/image-assets";

/**
 * Full-bleed hero media layer. The photograph and its scrims are isolated here
 * so a future background video can replace the `Image` without touching the
 * hero layout, copy or overlay stacking.
 */
export function HeroMedia() {
  const image = getImageAsset("home.hero");

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-charcoal">
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          quality={80}
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[55%_50%] md:object-[50%_58%] lg:object-[50%_62%]"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-sand" />
      )}

      {/* Header legibility over the photograph's bright ceiling. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-60 bg-linear-to-b from-charcoal/80 to-transparent"
      />

      {/* Phones: a deeper curtain through the stacked-copy zone, clearing at the top. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(36_33_30/0.88)_0%,rgb(36_33_30/0.71)_50%,rgb(36_33_30/0.59)_82%,rgb(36_33_30/0.16)_96%,transparent_100%)] sm:hidden"
      />

      {/* Tablets: the same idea, softer, because the copy spans the frame. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-t from-charcoal/90 via-charcoal/55 via-50% to-charcoal/20 sm:block lg:hidden"
      />

      {/* Tablets: weight the copy column's left side, as on desktop, so the
          eyebrow and headline clear the bright window without dimming the room. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-charcoal/60 via-charcoal/25 via-45% to-transparent to-75% md:block lg:hidden"
      />

      {/* From lg: weight the text column's left side only, keeping the furniture clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-charcoal/90 via-charcoal/62 via-45% to-transparent to-78% lg:block"
      />
    </div>
  );
}
