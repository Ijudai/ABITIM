import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { craftsmanshipStory } from "@/data/craftsmanship";
import { CraftsmanshipMedia } from "./CraftsmanshipMedia";

export function CraftsmanshipStory() {
  const { eyebrow, title, paragraphs, statement, mediaCaption } = craftsmanshipStory;

  return (
    <section
      aria-labelledby="craftsmanship-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-24">
        <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <ImageReveal variant="mask" className="lg:col-span-6 lg:col-start-1">
            <CraftsmanshipMedia
              caption={mediaCaption}
              className="aspect-[4/3] lg:aspect-[4/5]"
            />
          </ImageReveal>

          <Reveal className="lg:col-span-5 lg:col-start-8">
            <SectionHeading
              id="craftsmanship-heading"
              eyebrow={eyebrow}
              title={title}
              size="md"
            />
            <div className="mt-6 space-y-4 text-body text-ink-muted">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 border-t border-line pt-6 font-serif text-subheading text-charcoal">
              {statement}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
