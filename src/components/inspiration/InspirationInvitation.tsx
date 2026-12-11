import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { inspirationContent } from "@/data/inspiration";

export function InspirationInvitation() {
  const { eyebrow, title, description, action } = inspirationContent.invitation;

  return (
    <section aria-labelledby="inspiration-invitation-heading" className="bg-charcoal">
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow tone="sand">{eyebrow}</Eyebrow>
            <h2
              id="inspiration-invitation-heading"
              className="mt-5 max-w-xl text-page text-ivory"
            >
              {title}
            </h2>
          </div>
          <p className="max-w-sm text-body text-sand lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            {description}
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-10 flex border-t border-ivory/15 pt-8 lg:mt-14"
        >
          <Button
            href={action.href}
            variant="inverse"
            size="lg"
            className="w-full sm:w-auto"
          >
            {action.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
