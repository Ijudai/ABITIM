import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { inspirationContent } from "@/data/inspiration";

export function InspirationIntro() {
  const { eyebrow, title, description, note } = inspirationContent.intro;

  return (
    <section aria-labelledby="inspiration-heading" className="bg-ivory">
      <Container className="pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="motion-safe:animate-rise lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1
              id="inspiration-heading"
              className="mt-6 max-w-2xl text-page text-charcoal"
            >
              {title}
            </h1>
          </div>

          <div className="motion-safe:animate-reveal motion-safe:[animation-delay:100ms] lg:col-span-4 lg:col-start-9 lg:mt-10 lg:justify-self-end">
            <p className="max-w-md text-lead text-ink-muted">{description}</p>
            <p className="mt-6 max-w-sm border-t border-line pt-4 text-small text-ink-muted">
              {note}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
