import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { contactContent } from "@/data/contact";

export function ContactIntro() {
  const { eyebrow, title, description, primaryLabel, secondaryAction, message } =
    contactContent.intro;

  return (
    <section aria-labelledby="contact-heading" className="bg-ivory">
      <Container className="pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="motion-safe:animate-rise lg:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-line-strong" />
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>

            <h1 id="contact-heading" className="mt-6 max-w-2xl text-page text-charcoal">
              {title}
            </h1>

            <p className="mt-5 max-w-md text-lead text-ink-muted">{description}</p>
          </div>

          <div className="motion-safe:animate-reveal motion-safe:[animation-delay:100ms] lg:col-span-4 lg:col-start-9 lg:mt-10">
            <div className="border-t border-line pt-6">
              <div className="flex flex-col items-start gap-3">
                <WhatsAppEnquiryAction
                  label={primaryLabel}
                  message={message}
                  className="w-full sm:w-auto"
                />
                <Button
                  href={secondaryAction.href}
                  variant="text"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  {secondaryAction.label}
                </Button>
              </div>
              <p className="mt-5 max-w-xs text-small text-ink-muted">
                There is no form to complete — an enquiry begins with a message.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
