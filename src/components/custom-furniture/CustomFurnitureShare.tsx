import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { customFurnitureContent } from "@/data/custom-furniture";

export function CustomFurnitureShare() {
  const { eyebrow, title, description, items, note } =
    customFurnitureContent.share;

  return (
    <section
      aria-labelledby="custom-share-heading"
      className="border-y border-line bg-surface"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="custom-share-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            {description}
          </p>
        </Reveal>

        <Reveal>
          <ol className="mt-10 divide-y divide-line border-t border-line md:mt-12">
          {items.map((item) => (
            <li
              key={item.index}
              className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6 md:py-6"
            >
              <span
                aria-hidden="true"
                className="font-sans text-label uppercase text-walnut-deep md:col-span-1"
              >
                {item.index}
              </span>
              <h3 className="text-subheading text-charcoal md:col-span-4">
                {item.title}
              </h3>
              <p className="max-w-md text-body text-ink-muted md:col-span-6 md:col-start-6">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

          <p className="mt-8 max-w-xl border-t border-line-strong/60 pt-4 text-small text-ink-muted">
            {note}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
