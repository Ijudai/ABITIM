import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCollections, type HomeCollection } from "@/data/collections";
import { homeCollectionAssets } from "@/data/image-assets";
import { cn } from "@/lib/cn";
import { CollectionMedia } from "./CollectionMedia";

type CollectionCardProps = {
  collection: HomeCollection;
  featured?: boolean;
  delay?: number;
  className?: string;
};

function CollectionCard({
  collection,
  featured = false,
  delay = 0,
  className,
}: CollectionCardProps) {
  return (
    <article className={cn("group relative", className)}>
      <Reveal delay={delay}>
        <CollectionMedia
          motif={collection.id}
          assetId={homeCollectionAssets[collection.id]}
          sizes={
            featured
              ? "(min-width: 1024px) 58vw, 100vw"
              : "(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
          }
          caption={collection.mediaCaption}
          zoomOnHover
          className={featured ? "aspect-[4/5] md:aspect-[16/10] lg:aspect-[3/4]" : "aspect-[4/3]"}
        />
        <div className={cn("mt-5", featured && "lg:mt-6")}>
        <div className="flex items-baseline gap-3">
          <span
            aria-hidden="true"
            className="font-sans text-label uppercase text-walnut-deep"
          >
            {collection.index}
          </span>
          <h3 className={featured ? "text-section" : "text-subheading"}>
            <Link
              href={collection.href}
              className="underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-walnut-deep hover:underline hover:decoration-line-strong group-hover:underline group-hover:decoration-line-strong focus-visible:underline focus-visible:decoration-line-strong"
            >
              {collection.name}
              <span className="sr-only"> — view this room in the catalogue</span>
              {/* Real element, not a ::after stretched link: Chromium reports
                  pseudo-element boxes as anonymous layout shifts while scrolling. */}
              <span aria-hidden="true" className="absolute inset-0" />
            </Link>
          </h3>
        </div>
        <p
          className={cn(
            "mt-2 text-ink-muted",
            featured ? "max-w-md text-body" : "text-small",
          )}
        >
          {collection.description}
        </p>
        </div>
      </Reveal>
    </article>
  );
}

export function FeaturedCollections() {
  const [featured, ...secondary] = homeCollections.items;

  return (
    <section
      aria-labelledby="featured-collections-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="featured-collections-heading"
            eyebrow={homeCollections.eyebrow}
            title={homeCollections.title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {homeCollections.description}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <CollectionCard
            collection={featured}
            featured
            className="md:col-span-2 lg:col-span-7"
          />
          <div className="grid grid-cols-1 gap-y-14 md:col-span-2 md:grid-cols-2 md:gap-x-8 lg:col-span-5 lg:grid-cols-1 lg:gap-y-12">
            {secondary.map((collection, index) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                delay={(index + 1) * 0.06}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
