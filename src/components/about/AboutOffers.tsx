import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/about";
import { cn } from "@/lib/cn";

export function AboutOffers() {
  const { eyebrow, title, description, items } = aboutContent.offers;

  return (
    <section
      aria-labelledby="about-offers-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="about-offers-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {description}
          </p>
        </Reveal>

        <ul className="mt-12 grid border-t border-line md:mt-16 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal
              as="li"
              key={item.index}
              delay={index * 0.06}
              className={cn(
                "pt-8 md:pt-10",
                index === 0
                  ? "md:pr-10"
                  : "border-t border-line md:border-l md:border-t-0 md:pl-10",
              )}
            >
              <p
                aria-hidden="true"
                className="font-sans text-label uppercase text-walnut-deep"
              >
                {item.index}
              </p>
              <h3 className="mt-3 text-section text-charcoal">{item.title}</h3>
              <p className="mt-3 max-w-sm text-body text-ink-muted">{item.description}</p>
              <div className="mt-6">
                <Button href={item.action.href} variant="text" size="md">
                  {item.action.label}
                </Button>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
