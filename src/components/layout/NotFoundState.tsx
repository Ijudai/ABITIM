import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { catalogueContent } from "@/data/catalogue";

/**
 * Shared not-found state for the site. The root 404 renders it for unmatched
 * addresses, and the Proxy sends unknown product addresses here with a real
 * 404 status.
 */
export function NotFoundState() {
  const { eyebrow, title, description, primaryAction, secondaryAction } =
    catalogueContent.notFound;

  return (
    <section aria-labelledby="not-found-heading" className="bg-ivory">
      <Container className="py-section-sm lg:py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1
              id="not-found-heading"
              className="mt-6 max-w-xl text-page text-charcoal"
            >
              {title}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <p className="max-w-md text-body text-ink-muted">{description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Button
                href={primaryAction.href}
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
              >
                {primaryAction.label}
              </Button>
              <Button
                href={secondaryAction.href}
                variant="text"
                size="md"
                className="w-full sm:w-auto"
              >
                {secondaryAction.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
