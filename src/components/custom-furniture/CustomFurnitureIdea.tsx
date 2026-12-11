import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { customFurnitureContent } from "@/data/custom-furniture";

export function CustomFurnitureIdea() {
  const { eyebrow, title, paragraphs, points, note } =
    customFurnitureContent.idea;

  return (
    <section
      aria-labelledby="custom-idea-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="custom-idea-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <div className="space-y-4 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-sm text-body text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:mt-14 md:grid-cols-2">
          {points.map((point) => (
            <li key={point.index} className="border-t border-line pt-6 md:pt-8">
              <p
                aria-hidden="true"
                className="font-sans text-label uppercase text-walnut-deep"
              >
                {point.index}
              </p>
              <h3 className="mt-3 text-subheading text-charcoal">
                {point.title}
              </h3>
              <p className="mt-2 max-w-sm text-body text-ink-muted">
                {point.description}
              </p>
            </li>
          ))}
        </ul>

          <p className="mt-10 max-w-2xl border-t border-line-strong/60 pt-4 text-small text-ink-muted">
            {note}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
