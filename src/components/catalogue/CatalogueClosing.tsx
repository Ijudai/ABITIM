import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { catalogueContent } from "@/data/catalogue";

export function CatalogueClosing() {
  const { eyebrow, title, backLink } = catalogueContent.closing;

  return (
    <section aria-labelledby="catalogue-closing-heading" className="bg-charcoal">
      <Container className="py-section-sm">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow tone="sand">{eyebrow}</Eyebrow>
            <h2
              id="catalogue-closing-heading"
              className="mt-4 max-w-xl text-section text-ivory"
            >
              {title}
            </h2>
          </div>

          <Link
            href={backLink.href}
            className="group inline-flex min-h-11 min-w-11 items-center self-start font-sans text-small text-ivory underline decoration-sand/40 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:text-sand hover:decoration-sand focus-visible:outline-ivory active:text-sand active:decoration-sand md:self-auto"
          >
            <span aria-hidden="true" className="arrow-nudge arrow-nudge-up mr-2">
              ↑
            </span>
            {backLink.label}
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
