import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { catalogueContent } from "@/data/catalogue";

export function CatalogueInvitation() {
  const { eyebrow, title, description, action } = catalogueContent.invitation;

  return (
    <section
      aria-labelledby="catalogue-invitation-heading"
      className="bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-8 border-y border-line py-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-14">
          <div className="lg:col-span-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id="catalogue-invitation-heading"
              className="mt-4 text-section text-charcoal"
            >
              {title}
            </h2>
          </div>

          <p className="max-w-sm text-body text-ink-muted lg:col-span-3">
            {description}
          </p>

          <div className="lg:col-span-4 lg:justify-self-end">
            <Button
              href={action.href}
              size="md"
              className="w-full whitespace-nowrap sm:w-auto"
            >
              {action.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
