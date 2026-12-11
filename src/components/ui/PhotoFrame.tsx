import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PhotoFrameImage = {
  src: string | null;
  alt: string;
  focalPoint: string;
};

type PhotoFrameProps = {
  image: PhotoFrameImage;
  caption: string;
  captionId: string;
  sizes: string;
  placeholderLabel: string;
  placeholder: ReactNode;
  priority?: boolean;
  zoomOnHover?: boolean;
  className?: string;
};

export function PhotoFrame({
  image,
  caption,
  captionId,
  sizes,
  placeholderLabel,
  placeholder,
  priority = false,
  zoomOnHover = false,
  className,
}: PhotoFrameProps) {
  return (
    <figure
      aria-labelledby={image.src ? undefined : captionId}
      className={cn(
        "relative w-full overflow-hidden rounded-xs border border-line bg-sand",
        className,
      )}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={80}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={cn(
            "object-cover",
            zoomOnHover &&
              "transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
          )}
          style={{ objectPosition: image.focalPoint }}
        />
      ) : (
        <>
          {placeholder}
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-xs border border-line-strong bg-ivory px-3 py-2 font-sans text-label uppercase text-charcoal"
          >
            <span className="size-1.5 rounded-full bg-walnut" />
            {placeholderLabel}
          </span>
          <figcaption id={captionId} className="sr-only">
            {caption}
          </figcaption>
        </>
      )}
    </figure>
  );
}
