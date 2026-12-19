import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { aboutContent } from "@/data/about";

export function AboutClosing() {
  const { eyebrow, title, description, whatsapp, links } = aboutContent.closing;

  return (
    <section
      aria-labelledby="about-closing-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id="about-closing-heading"
              className="mt-5 max-w-xl text-page text-charcoal"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-md text-body text-ink-muted">{description}</p>
            <WhatsAppEnquiryAction
              label={whatsapp.label}
              message={whatsapp.message}
              variant="primary"
              size="md"
              className="mt-8 w-full sm:w-auto"
            />
          </div>

          <ul className="divide-y divide-line border-y border-line lg:col-span-4 lg:col-start-9">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-label={`${link.label} — ${link.description}`}
                  className="group flex min-h-16 items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span>
                    <span className="underline-draw block font-serif text-subheading text-charcoal group-hover:underline-draw-on group-hover:text-walnut-deep group-focus-visible:underline-draw-on group-focus-visible:text-walnut-deep group-active:underline-draw-on group-active:text-walnut-deep">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-small text-ink-muted">
                      {link.description}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="arrow-nudge arrow-nudge-right shrink-0 text-walnut-deep group-hover:text-charcoal group-focus-visible:text-charcoal group-active:text-charcoal"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
