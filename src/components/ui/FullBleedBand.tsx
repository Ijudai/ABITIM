import Image from "next/image";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import type { EditorialBand } from "@/data/editorial-bands";
import { getImageAsset } from "@/data/image-assets";
import { cn } from "@/lib/cn";

type FullBleedBandProps = {
  band: EditorialBand;
  className?: string;
};

export function FullBleedBand({ band, className }: FullBleedBandProps) {
  const image = getImageAsset(band.assetId);

  return (
    <figure
      className={cn(
        "relative isolate m-0 w-full overflow-clip bg-charcoal",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full sm:aspect-[2/1] lg:aspect-[21/9] lg:max-h-[45rem]">
        <ImageReveal variant="mask" className="absolute inset-0">
          {image.src ? (
            <div className="parallax-media absolute -inset-[5%]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                quality={80}
                className="object-cover"
                style={{ objectPosition: band.focalPoint }}
              />
            </div>
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-sand" />
          )}
        </ImageReveal>

        {/* Scrims hold the ivory line without flattening the photograph: a
            bottom fade for every width, plus a soft bottom-left radial from md
            so the left-aligned line never fights a bright wall. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/62 via-30% to-transparent to-68%"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-[radial-gradient(120%_130%_at_0%_100%,rgb(36_33_30/0.72)_0%,rgb(36_33_30/0.28)_48%,transparent_72%)] md:block"
        />

        <Container className="absolute inset-x-0 bottom-0">
          <figcaption className="max-w-3xl pb-8 sm:pb-10 lg:pb-14">
            <Reveal delay={0.12}>
              <p className="font-serif text-section text-ivory">{band.line}</p>
            </Reveal>
          </figcaption>
        </Container>
      </div>
    </figure>
  );
}
