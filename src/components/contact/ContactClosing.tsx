import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { contactContent } from "@/data/contact";
import { buildTelUrl } from "@/lib/contact";
import { siteConfig } from "@/lib/site";

export function ContactClosing() {
  const {
    eyebrow,
    title,
    description,
    actionLabel,
    message,
    secondaryAction,
    contactEyebrow,
    contactTitle,
    contactDescription,
  } = contactContent.closing;

  const telHref = buildTelUrl(siteConfig.phoneNumber);

  return (
    <section
      aria-labelledby="contact-closing-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <div className="grid overflow-hidden md:grid-cols-2">
          <div className="bg-sand p-6 sm:p-10 lg:p-14">
            <Reveal>
              <Eyebrow tone="charcoal">{eyebrow}</Eyebrow>
            <h2
              id="contact-closing-heading"
              className="mt-5 max-w-md text-page text-charcoal"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-sm text-body text-charcoal">{description}</p>
              <div className="mt-8">
                <Button
                  href={secondaryAction.href}
                  variant="secondary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  {secondaryAction.label}
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col bg-charcoal p-6 sm:p-10 lg:p-14">
            <Reveal className="flex flex-1 flex-col justify-between gap-10">
              <div>
                <Eyebrow tone="sand">{contactEyebrow}</Eyebrow>
                <p className="mt-5 font-serif text-subheading text-ivory">{contactTitle}</p>
                <p className="mt-3 max-w-xs text-small text-sand">{contactDescription}</p>
              </div>

              <div className="flex flex-col items-start gap-4">
                <WhatsAppEnquiryAction
                  label={actionLabel}
                  message={message}
                  variant="inverse"
                  className="w-full sm:w-auto"
                />
                {telHref && siteConfig.phoneNumber ? (
                  <a
                    href={telHref}
                    aria-label={`Call Abitim on ${siteConfig.phoneNumber}`}
                    className="inline-flex min-h-11 items-center font-sans text-small text-ivory underline decoration-sand/40 underline-offset-4 transition-colors duration-200 hover:text-sand hover:decoration-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory active:text-sand active:decoration-sand"
                  >
                    Call {siteConfig.phoneNumber}
                  </a>
                ) : null}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
