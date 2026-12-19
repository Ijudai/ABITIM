import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { customFurnitureContent } from "@/data/custom-furniture";

export function CustomFurnitureSteps() {
  const { eyebrow, title, description, items, note } =
    customFurnitureContent.steps;

  return (
    <section
      aria-labelledby="custom-steps-heading"
      className="bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="custom-steps-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            {description}
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-10">
          {items.map((item, index) => (
            <Reveal
              as="li"
              key={item.index}
              delay={index * 0.06}
              className="border-t border-line pt-6 md:pt-8"
            >
              <p
                aria-hidden="true"
                className="font-serif text-page leading-none text-walnut"
              >
                {item.index}
              </p>
              <h3 className="mt-5 text-subheading text-charcoal">{item.title}</h3>
              <p className="mt-3 max-w-sm text-body text-ink-muted">
                {item.description}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <p className="mt-10 max-w-xl border-t border-line-strong/60 pt-4 text-small text-ink-muted">
            {note}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
