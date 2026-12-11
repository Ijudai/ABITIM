import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { customFurnitureContent } from "@/data/custom-furniture";

export function CustomFurnitureClosing() {
  const {
    eyebrow,
    title,
    description,
    actionLabel,
    message,
    secondaryAction,
  } = customFurnitureContent.closing;

  return (
    <section
      aria-labelledby="custom-closing-heading"
      className="border-t border-line bg-sand"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow tone="charcoal">{eyebrow}</Eyebrow>
            <h2
              id="custom-closing-heading"
              className="mt-5 max-w-xl text-page text-charcoal"
            >
              {title}
            </h2>
          </div>
          <p className="max-w-sm text-body text-charcoal lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            {description}
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-10 flex flex-col gap-5 border-t border-charcoal/25 pt-8 sm:flex-row sm:items-center sm:gap-8 lg:mt-14"
        >
          <WhatsAppEnquiryAction
            label={actionLabel}
            message={message}
            size="lg"
            className="w-full sm:w-auto"
          />
          <Button
            href={secondaryAction.href}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            {secondaryAction.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
