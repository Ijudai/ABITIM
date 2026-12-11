import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { catalogueContent, type CatalogueProduct } from "@/data/catalogue";

type ProductDetailsProps = {
  product: CatalogueProduct;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const {
    detailsEyebrow,
    detailsTitle,
    specificationsTitle,
    specificationsNote,
  } = catalogueContent.product;

  const specificationRows: { label: string; value: string }[] = [];

  if (product.type) {
    specificationRows.push({ label: "Type", value: product.type });
  }
  for (const dimension of product.dimensions ?? []) {
    specificationRows.push(dimension);
  }
  if (product.materials && product.materials.length > 0) {
    specificationRows.push({
      label: "Materials",
      value: product.materials.join(", "),
    });
  }
  if (product.finishes && product.finishes.length > 0) {
    specificationRows.push({
      label: "Finishes",
      value: product.finishes.join(", "),
    });
  }

  const hasDescription = Boolean(product.description?.length);

  if (!hasDescription && specificationRows.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="product-details-heading"
      className="border-t border-line bg-surface"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4">
            <Eyebrow>{detailsEyebrow}</Eyebrow>
            <h2
              id="product-details-heading"
              className="mt-4 max-w-sm text-section text-charcoal"
            >
              {detailsTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {hasDescription ? (
              <div className="max-w-[62ch] space-y-5 text-body text-ink-muted">
                {product.description?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            {specificationRows.length > 0 ? (
              <div className={hasDescription ? "mt-12" : undefined}>
                <h3 className="font-sans text-label uppercase text-walnut-deep">
                  {specificationsTitle}
                </h3>
                <dl className="mt-4 border-t border-line-strong/60">
                  {specificationRows.map((row) => (
                    <div
                      key={`${row.label}-${row.value}`}
                      className="grid gap-1 border-b border-line-strong/60 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                    >
                      <dt className="font-sans text-label uppercase text-ink-muted">
                        {row.label}
                      </dt>
                      <dd className="text-body text-charcoal">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-small text-ink-muted">
                  {specificationsNote}
                </p>
              </div>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
