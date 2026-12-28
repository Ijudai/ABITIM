import Link from "next/link";
import { CollectionMedia } from "@/components/home/CollectionMedia";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/layout/SectionNav";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  catalogueCategories,
  catalogueContent,
  getProductsByRoom,
} from "@/data/catalogue";
import { catalogueRoomAssets } from "@/data/image-assets";
import { cn } from "@/lib/cn";

const roomLinks: readonly SectionNavItem[] = catalogueCategories.map(
  ({ id, index, name }) => ({ id, index, name }),
);

export function CatalogueRooms() {
  const { eyebrow, title, description, madeToOrderNote } =
    catalogueContent.rooms;
  const offeringLabels = catalogueContent.product.offeringLabels;

  return (
    <section
      id="rooms"
      aria-labelledby="catalogue-rooms-heading"
      className="scroll-mt-24 border-t border-line bg-ivory lg:scroll-mt-28"
    >
      <Container className="pt-section-sm lg:pt-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="catalogue-rooms-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {description}
          </p>
        </Reveal>
      </Container>

      <div className="mt-10 border-y border-line bg-ivory lg:sticky lg:top-24 lg:z-30">
        <Container>
          <SectionNav
            ariaLabel="Furniture categories"
            items={roomLinks}
            listClassName="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0"
            linkClassName="md:px-4 lg:px-6"
            labelClassName="text-subheading md:text-body lg:text-subheading"
          />
        </Container>
      </div>

      <Container className="pb-section-sm lg:pb-section">
        <div className="divide-y divide-line">
          {catalogueCategories.map((category, index) => {
            const mirrored = index % 2 === 1;
            const roomProducts = getProductsByRoom(category.id);

            return (
              <Reveal
                as="article"
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-heading`}
                className="grid scroll-mt-24 grid-cols-1 gap-6 py-10 md:py-12 lg:scroll-mt-44 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-12"
              >
                <div
                  className={cn(
                    mirrored ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-7",
                  )}
                >
                  <CollectionMedia
                    motif={category.id}
                    assetId={catalogueRoomAssets[category.id]}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    caption={category.mediaCaption}
                    className={cn("aspect-[4/3]", mirrored && "lg:aspect-square")}
                  />
                </div>

                <div
                  className={cn(
                    mirrored
                      ? "lg:col-span-5 lg:col-start-1 lg:row-start-1"
                      : "lg:col-span-4 lg:col-start-9",
                  )}
                >
                  <p aria-hidden="true" className="font-sans text-label uppercase text-walnut-deep">
                    {category.index}
                  </p>
                  <h3
                    id={`${category.id}-heading`}
                    className="mt-3 text-section text-charcoal"
                  >
                    {category.name}
                  </h3>
                  <p className="mt-4 max-w-sm text-lead text-ink-muted">
                    {category.description}
                  </p>
                  <p className="mt-3 max-w-sm text-body text-ink-muted">{category.lead}</p>

                  {roomProducts.length > 0 ? (
                    <ul className="mt-6 border-t border-line">
                      {roomProducts.map((product) => {
                        const meta = product.type
                          ? `${product.type} · ${offeringLabels[product.offering]}`
                          : offeringLabels[product.offering];

                        return (
                          <li
                            key={product.slug}
                            className="border-b border-line last:border-b-0"
                          >
                            <Link
                              href={`/furniture/${product.slug}`}
                              className="group flex min-h-12 items-center justify-between gap-4 py-3 transition-colors duration-150 hover:bg-ivory-hover/70 focus-visible:bg-ivory-hover/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal active:bg-ivory-hover"
                            >
                              <span className="min-w-0">
                                <span className="underline-draw block text-body text-charcoal group-hover:underline-draw-on group-hover:text-walnut-deep group-focus-visible:underline-draw-on group-focus-visible:text-walnut-deep group-active:underline-draw-on group-active:text-walnut-deep">
                                  {product.name}
                                </span>
                                <span className="mt-0.5 block text-small text-ink-muted">
                                  {meta}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className="arrow-nudge arrow-nudge-right text-walnut-deep"
                              >
                                →
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="mt-6 max-w-sm border-t border-line pt-4 text-small text-ink-muted">
                      {madeToOrderNote}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
