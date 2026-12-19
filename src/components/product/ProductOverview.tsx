import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { catalogueContent, type CatalogueProduct } from "@/data/catalogue";
import { buildProductEnquiryMessage } from "@/lib/product-enquiry";
import { ProductGallery } from "./ProductGallery";

type ProductOverviewProps = {
  product: CatalogueProduct;
  roomName: string;
  roomHref: string;
};

const breadcrumbLinkClasses =
  "inline-flex min-h-8 items-center text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal active:text-charcoal";

export function ProductOverview({
  product,
  roomName,
  roomHref,
}: ProductOverviewProps) {
  const {
    offeringLabel,
    availabilityLabel,
    offeringLabels,
    enquiryLabel,
    enquiryNote,
    customLink,
  } = catalogueContent.product;
  const message = buildProductEnquiryMessage(product);

  return (
    <section aria-labelledby="product-heading" className="bg-ivory">
      <Container className="pt-8 pb-section-sm sm:pt-10 lg:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-label uppercase">
            <li>
              <Link href="/" className={breadcrumbLinkClasses}>
                Home
              </Link>
            </li>
            <li className="flex items-center gap-x-2">
              <span aria-hidden="true" className="text-ink-faint">
                /
              </span>
              <Link href="/furniture" className={breadcrumbLinkClasses}>
                Furniture
              </Link>
            </li>
            <li className="flex items-center gap-x-2">
              <span aria-hidden="true" className="text-ink-faint">
                /
              </span>
              <Link href={roomHref} className={breadcrumbLinkClasses}>
                {roomName}
              </Link>
            </li>
            <li className="flex items-center gap-x-2">
              <span aria-hidden="true" className="text-ink-faint">
                /
              </span>
              <span
                aria-current="page"
                className="inline-flex min-h-8 items-center text-charcoal"
              >
                {product.name}
              </span>
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-10">
          <div className="motion-safe:animate-reveal lg:col-span-7">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          <div className="motion-safe:animate-rise lg:col-span-5">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{roomName}</Eyebrow>
            </div>

            <h1 id="product-heading" className="mt-6 text-page text-charcoal">
              {product.name}
            </h1>

            <p className="mt-5 max-w-md text-lead text-ink-muted">
              {product.summary}
            </p>

            <dl className="mt-8 grid gap-4 border-y border-line py-5 sm:grid-cols-2 sm:gap-6">
              <div>
                <dt className="font-sans text-label uppercase text-ink-muted">
                  {offeringLabel}
                </dt>
                <dd className="mt-2 text-small text-charcoal">
                  {offeringLabels[product.offering]}
                </dd>
              </div>
              {product.availability ? (
                <div>
                  <dt className="font-sans text-label uppercase text-ink-muted">
                    {availabilityLabel}
                  </dt>
                  <dd className="mt-2 text-small text-charcoal">
                    {product.availability}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-8 flex flex-col items-start gap-4">
              <WhatsAppEnquiryAction
                label={enquiryLabel}
                message={message}
                size="lg"
                className="w-full sm:w-auto"
              />
              <Button href={customLink.href} variant="text">
                {customLink.label}
              </Button>
            </div>

            <p className="mt-6 max-w-sm text-small text-ink-muted">
              {enquiryNote}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
