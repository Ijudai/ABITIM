import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { aboutContent } from "@/data/about";
import { AboutMedia } from "./AboutMedia";

export function AboutIntro() {
  const { eyebrow, title, description, mediaCaption } = aboutContent.intro;

  return (
    <section aria-labelledby="about-heading" className="bg-ivory">
      <Container className="pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <div className="motion-safe:animate-rise lg:col-span-6">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>

            <h1 id="about-heading" className="mt-6 max-w-xl text-page text-charcoal">
              {title}
            </h1>

            <p className="mt-5 max-w-md text-lead text-ink-muted">{description}</p>
          </div>

          <div className="motion-safe:animate-reveal motion-safe:[animation-delay:120ms] lg:col-span-5 lg:col-start-8">
            <AboutMedia
              caption={mediaCaption}
              className="aspect-[4/3] lg:aspect-[4/5]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
