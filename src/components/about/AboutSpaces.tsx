import Link from "next/link";
import { CollectionMedia } from "@/components/home/CollectionMedia";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/about";
import { homeCollections } from "@/data/collections";
import { aboutRoomAssets } from "@/data/image-assets";

export function AboutSpaces() {
  const { eyebrow, title, description, note } = aboutContent.spaces;

  return (
    <section
      aria-labelledby="about-spaces-heading"
      className="border-y border-line bg-surface"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="about-spaces-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {description}
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:mt-14">
          {homeCollections.items.map((collection, index) => (
            <Reveal
              as="li"
              key={collection.id}
              delay={index * 0.06}
              className="group relative"
            >
              <CollectionMedia
                motif={collection.id}
                assetId={aboutRoomAssets[collection.id]}
                sizes="(min-width: 768px) 33vw, 100vw"
                caption={collection.mediaCaption}
                zoomOnHover
                className="aspect-[4/3]"
              />
              <div className="mt-5 flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-sans text-label uppercase text-walnut-deep"
                >
                  {collection.index}
                </span>
                <h3 className="text-subheading">
                  <Link
                    href={`/furniture#${collection.id}`}
                    className="underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-walnut-deep hover:underline hover:decoration-line-strong group-hover:underline group-hover:decoration-line-strong focus-visible:underline focus-visible:decoration-line-strong"
                  >
                    {collection.name}
                    <span className="sr-only">
                      {" "}
                      — view this room in the catalogue
                    </span>
                    {/* Real element, not a ::after stretched link: Chromium
                        reports pseudo-element boxes as anonymous shifts. */}
                    <span aria-hidden="true" className="absolute inset-0" />
                  </Link>
                </h3>
              </div>
              <p className="mt-2 text-small text-ink-muted">{collection.description}</p>
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 border-t border-line-strong/60 pt-4 text-small text-ink-muted">
          {note}
        </p>
      </Container>
    </section>
  );
}
