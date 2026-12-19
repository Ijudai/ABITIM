import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { catalogueContent, type CatalogueProduct } from "@/data/catalogue";

type ProductRelatedProps = {
  products: readonly CatalogueProduct[];
  roomName: string;
};

export function ProductRelated({ products, roomName }: ProductRelatedProps) {
  if (products.length === 0) {
    return null;
  }

  const { relatedEyebrow, relatedTitle } = catalogueContent.product;

  return (
    <section aria-labelledby="product-related-heading" className="bg-ivory">
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4">
            <Eyebrow>{relatedEyebrow}</Eyebrow>
            <h2
              id="product-related-heading"
              className="mt-4 max-w-sm text-section text-charcoal"
            >
              {relatedTitle}
            </h2>
          </div>

          <ul className="border-y border-line lg:col-span-7 lg:col-start-6">
            {products.map((product) => (
              <li key={product.slug} className="border-b border-line last:border-b-0">
                <Link
                  href={`/furniture/${product.slug}`}
                  className="group flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 transition-colors duration-150 hover:bg-surface/70 focus-visible:bg-surface/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal active:bg-surface"
                >
                  <span className="underline-draw text-subheading text-charcoal group-hover:underline-draw-on group-hover:text-walnut-deep group-focus-visible:underline-draw-on group-focus-visible:text-walnut-deep group-active:underline-draw-on group-active:text-walnut-deep">
                    {product.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-4">
                    <span className="font-sans text-label uppercase text-ink-muted">
                      {product.type ?? roomName}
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
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
