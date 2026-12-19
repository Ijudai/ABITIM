import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { contactContent } from "@/data/contact";
import { buildTelUrl } from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const contactLinkClasses =
  "inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-walnut-deep hover:decoration-walnut focus-visible:outline-2 focus-visible:outline-offset-2 active:text-walnut-deep active:decoration-walnut";

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-line py-5 sm:grid-cols-3 sm:gap-6">
      <dt className="font-sans text-label uppercase text-walnut-deep">{label}</dt>
      <dd className="text-body text-charcoal sm:col-span-2">{children}</dd>
    </div>
  );
}

export function ContactDetails() {
  const { eyebrow, description, labels, message } = contactContent.details;

  const whatsappHref = siteConfig.phoneNumber
    ? buildWhatsAppUrl(siteConfig.whatsappNumber, message)
    : null;
  const telHref = buildTelUrl(siteConfig.phoneNumber);
  const emailHref = siteConfig.email ? `mailto:${siteConfig.email}` : null;

  return (
    <section
      aria-labelledby="contact-details-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id="contact-details-heading"
              className="mt-5 max-w-md text-section text-charcoal"
            >
              {siteConfig.name}
            </h2>
            <p className="mt-5 max-w-sm text-body text-ink-muted">{description}</p>
          </div>

          <dl className="lg:col-span-6 lg:col-start-7">
            {whatsappHref && siteConfig.phoneNumber ? (
              <DetailRow label={labels.whatsapp}>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message Abitim on WhatsApp at ${siteConfig.phoneNumber} (opens in a new tab)`}
                  className={contactLinkClasses}
                >
                  {siteConfig.phoneNumber}
                </a>
              </DetailRow>
            ) : null}

            {telHref && siteConfig.phoneNumber ? (
              <DetailRow label={labels.phone}>
                <a
                  href={telHref}
                  aria-label={`Call Abitim on ${siteConfig.phoneNumber}`}
                  className={contactLinkClasses}
                >
                  {siteConfig.phoneNumber}
                </a>
              </DetailRow>
            ) : null}

            {siteConfig.address ? (
              <DetailRow label={labels.address}>
                <address className="not-italic">{siteConfig.address}</address>
              </DetailRow>
            ) : null}

            {emailHref && siteConfig.email ? (
              <DetailRow label={labels.email}>
                <a href={emailHref} className={contactLinkClasses}>
                  {siteConfig.email}
                </a>
              </DetailRow>
            ) : null}

            {siteConfig.openingHours ? (
              <DetailRow label={labels.openingHours}>
                <p>{siteConfig.openingHours}</p>
              </DetailRow>
            ) : null}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
