import { CustomFurnitureMedia } from "@/components/custom-furniture/CustomFurnitureMedia";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { customFurnitureContent } from "@/data/custom-furniture";

export function CustomFurnitureIntro() {
  const {
    eyebrow,
    title,
    description,
    primaryLabel,
    secondaryAction,
    message,
    mediaCaption,
  } = customFurnitureContent.intro;

  return (
    <section aria-labelledby="custom-furniture-heading" className="bg-ivory">
      <Container className="pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <div className="motion-safe:animate-rise lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>

            <h1
              id="custom-furniture-heading"
              className="mt-6 max-w-2xl text-page text-charcoal"
            >
              {title}
            </h1>

            <p className="mt-5 max-w-md text-lead text-ink-muted">{description}</p>

            <div className="mt-8 flex flex-col items-start gap-4">
              <WhatsAppEnquiryAction
                label={primaryLabel}
                message={message}
                className="w-full sm:w-auto"
              />
              <Button
                href={secondaryAction.href}
                variant="text"
                size="md"
                className="w-full sm:w-auto"
              >
                {secondaryAction.label}
              </Button>
            </div>
          </div>

          <div className="motion-safe:animate-reveal motion-safe:[animation-delay:120ms] lg:col-span-5">
            <CustomFurnitureMedia
              caption={mediaCaption}
              className="aspect-[4/3] lg:aspect-[4/5]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
