import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { customFurnitureCta } from "@/data/custom-furniture-cta";

export function CustomFurnitureCTA() {
  const { eyebrow, title, description, action, whatsapp } = customFurnitureCta;

  return (
    <section aria-labelledby="custom-furniture-cta-heading" className="bg-charcoal">
      <Container className="py-section">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow tone="sand">{eyebrow}</Eyebrow>
            <h2
              id="custom-furniture-cta-heading"
              className="mt-5 text-page text-ivory"
            >
              {title}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:self-end lg:border-l lg:border-ivory/15 lg:pl-8">
            <p className="max-w-sm text-body text-sand">{description}</p>
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-8 sm:flex-row sm:items-center sm:gap-4 md:mt-16"
        >
          <Button
            href={action.href}
            variant="inverse"
            size="md"
            className="w-full sm:w-auto"
          >
            {action.label}
          </Button>
          <WhatsAppEnquiryAction
            label={whatsapp.label}
            message={whatsapp.message}
            variant="inverseOutline"
            size="md"
            className="w-full sm:w-auto"
          />
        </Reveal>
      </Container>
    </section>
  );
}
