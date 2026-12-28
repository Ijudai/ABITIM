import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { catalogueContent, getOrderedProducts } from "@/data/catalogue";
import { CatalogueMedia } from "./CatalogueMedia";

export function CatalogueIntro() {
  const {
    eyebrow,
    title,
    description,
    descriptionWithPieces,
    mediaCaption,
    enquiryLabel,
  } = catalogueContent.intro;
  const hasPieces = getOrderedProducts().length > 0;

  return (
    <section aria-labelledby="catalogue-heading" className="bg-ivory">
      <Container className="pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="motion-safe:animate-rise lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 id="catalogue-heading" className="mt-6 max-w-xl text-page text-charcoal">
              {title}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:mt-10 lg:justify-self-end">
            <p className="max-w-md text-lead text-ink-muted">
              {hasPieces ? descriptionWithPieces : description}
            </p>
            <div className="mt-5">
              <WhatsAppEnquiryAction
                label={enquiryLabel}
                message={catalogueContent.enquiryMessage}
                variant="text"
                size="md"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 motion-safe:animate-mask motion-safe:[animation-delay:120ms] lg:mt-14">
          <CatalogueMedia
            caption={mediaCaption}
            className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
          />
        </div>
      </Container>
    </section>
  );
}
