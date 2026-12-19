import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { catalogueContent, type CatalogueProduct } from "@/data/catalogue";
import { buildProductEnquiryMessage } from "@/lib/product-enquiry";

type ProductClosingProps = {
  product: CatalogueProduct;
};

export function ProductClosing({ product }: ProductClosingProps) {
  const { closing, enquiryLabel } = catalogueContent.product;
  const message = buildProductEnquiryMessage(product);

  return (
    <section aria-labelledby="product-closing-heading" className="bg-charcoal">
      <Container className="py-section-sm">
        <Reveal className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <Eyebrow tone="sand">{closing.eyebrow}</Eyebrow>
            <h2
              id="product-closing-heading"
              className="mt-4 max-w-xl text-section text-ivory"
            >
              {closing.title}
            </h2>
            <p className="mt-4 max-w-md text-body text-sand">
              {closing.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:col-span-5 md:justify-self-end">
            <WhatsAppEnquiryAction
              label={enquiryLabel}
              message={message}
              variant="inverse"
              className="w-full sm:w-auto"
            />
            <Link
              href={closing.backLink.href}
              className="group inline-flex min-h-11 items-center font-sans text-small text-ivory underline decoration-sand/40 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:text-sand hover:decoration-sand focus-visible:outline-ivory active:text-sand active:decoration-sand"
            >
              <span aria-hidden="true" className="arrow-nudge arrow-nudge-left mr-2">
                ←
              </span>
              {closing.backLink.label}
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
