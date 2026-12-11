import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/about";

export function AboutPerspective() {
  const { eyebrow, title, paragraphs, themes } = aboutContent.perspective;

  return (
    <section aria-labelledby="about-perspective-heading" className="bg-charcoal">
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading
            id="about-perspective-heading"
            eyebrow={eyebrow}
            eyebrowTone="sand"
            title={title}
            size="md"
            className="text-ivory lg:col-span-6"
          />

          <div className="space-y-4 lg:col-span-4 lg:col-start-9">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body text-sand">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <ul className="mt-12 grid gap-8 border-t border-ivory/15 pt-8 md:grid-cols-3 md:gap-10 lg:mt-16">
          {themes.map((theme) => (
            <li key={theme.title}>
              <h3 className="text-subheading text-ivory">{theme.title}</h3>
              <p className="mt-3 max-w-sm text-body text-sand">{theme.description}</p>
            </li>
          ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
