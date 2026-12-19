import { InspirationPlaceholder } from "@/components/inspiration/InspirationPlaceholder";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getImageAsset } from "@/data/image-assets";
import { inspirationContent, inspirationRooms } from "@/data/inspiration";
import { cn } from "@/lib/cn";

export function InspirationRooms() {
  const { eyebrow, title, description, note } = inspirationContent.rooms;

  return (
    <section
      id="rooms"
      aria-labelledby="inspiration-rooms-heading"
      className="scroll-mt-24 border-y border-line bg-surface lg:scroll-mt-28"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="inspiration-rooms-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {description}
          </p>
        </Reveal>

        <div className="mt-10 divide-y divide-line-strong/40 lg:mt-14">
          {inspirationRooms.map((room, index) => {
            const asset = getImageAsset(room.imageAssetId);
            const mirrored = index % 2 === 1;
            const captionId = `inspiration-room-${room.id}-caption`;

            return (
              <div
                key={room.id}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-14"
              >
                <ImageReveal
                  variant="mask"
                  className={cn(
                    mirrored ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7",
                  )}
                >
                  <PhotoFrame
                    image={{
                      src: asset.src,
                      alt: asset.alt,
                      focalPoint: asset.focalPoint,
                    }}
                    caption={`${room.name} — ${room.description}`}
                    captionId={captionId}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    placeholderLabel="Photography pending"
                    placeholder={<InspirationPlaceholder variant="room" />}
                    parallax
                    className="aspect-[4/3] lg:aspect-[16/9]"
                  />
                </ImageReveal>

                <Reveal
                  delay={0.06}
                  className={cn(
                    "lg:col-span-4",
                    mirrored ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9",
                  )}
                >
                  <p
                    aria-hidden="true"
                    className="font-sans text-label uppercase text-walnut-deep"
                  >
                    {room.index}
                  </p>
                  <h3 className="mt-3 text-section text-charcoal">{room.name}</h3>
                  <p className="mt-4 max-w-sm text-body text-ink-muted">
                    {room.description}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>

        <p className="border-t border-line-strong/40 pt-4 text-small text-ink-muted">
          {note}
        </p>
      </Container>
    </section>
  );
}
