import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  catalogueContent,
  getCatalogueCategory,
  getOrderedProducts,
} from "@/data/catalogue";

function CatalogueProductList() {
  const products = getOrderedProducts();
  const offeringLabels = catalogueContent.product.offeringLabels;

  return (
    <>
      <Eyebrow>Catalogue pieces</Eyebrow>
      <h2
        id="catalogue-browsing-heading"
        className="mt-5 max-w-md text-section text-charcoal"
      >
        Pieces currently in the catalogue.
      </h2>
      <ul className="mt-10 border-y border-line-strong/60">
        {products.map((product) => {
          const category = getCatalogueCategory(product.room);
          const offeringLabel = offeringLabels[product.offering];

          return (
            <li
              key={product.slug}
              className="border-b border-line-strong/60 last:border-b-0"
            >
              <Link
                href={`/furniture/${product.slug}`}
                className="group flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 transition-colors duration-150 hover:bg-ivory-hover/70 focus-visible:bg-ivory-hover/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal active:bg-ivory-hover"
              >
                <span className="min-w-0">
                  <span className="underline-draw block text-subheading text-charcoal group-hover:underline-draw-on group-hover:text-walnut-deep group-focus-visible:underline-draw-on group-focus-visible:text-walnut-deep group-active:underline-draw-on group-active:text-walnut-deep">
                    {product.name}
                  </span>
                  <span className="mt-1 block max-w-md text-body text-ink-muted">
                    {product.summary}
                  </span>
                </span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {product.featured ? (
                    <span className="font-sans text-label uppercase text-walnut-deep">
                      Featured
                    </span>
                  ) : null}
                  <span className="font-sans text-label uppercase text-ink-muted">
                    {category?.name ?? "Furniture"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-sans text-label text-ink-muted"
                  >
                    ·
                  </span>
                  <span className="font-sans text-label uppercase text-ink-muted">
                    {offeringLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="arrow-nudge arrow-nudge-right text-body text-walnut-deep"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function CatalogueBrowsing() {
  if (getOrderedProducts().length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="catalogue-browsing-heading"
      className="border-t border-line bg-surface"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal>
          <CatalogueProductList />
        </Reveal>
      </Container>
    </section>
  );
}
