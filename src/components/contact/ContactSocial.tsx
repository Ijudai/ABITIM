import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contactContent } from "@/data/contact";
import { getVerifiedSocialLinks } from "@/lib/contact";

export function ContactSocial() {
  const links = getVerifiedSocialLinks();

  if (links.length === 0) {
    return null;
  }

  const { eyebrow, title, description } = contactContent.social;

  return (
    <section
      aria-labelledby="contact-social-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id="contact-social-heading"
              className="mt-5 max-w-lg text-section text-charcoal"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-sm text-body text-ink-muted">{description}</p>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-4 md:col-start-9 md:justify-self-end">
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 font-sans text-button uppercase text-walnut-deep underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-charcoal hover:decoration-walnut focus-visible:outline-2 focus-visible:outline-offset-2 active:text-charcoal active:decoration-walnut"
                >
                  <SocialIcon platform={link.platform} />
                  {link.label}
                  <span aria-hidden="true" className="arrow-nudge arrow-nudge-diag">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
