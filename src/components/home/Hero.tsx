import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { homeHero } from "@/data/home";
import { HeroMedia } from "./HeroMedia";

export function Hero() {
  const [firstLine, secondLine, finalLine] = homeHero.headline;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal"
    >
      <HeroMedia />

      <Container className="relative">
        <div className="max-w-2xl pb-6 pt-28 sm:pb-14 sm:pt-36 lg:pb-14 lg:pt-32">
          <h1 id="hero-heading" className="text-page text-ivory sm:text-hero">
            <span className="block">{firstLine}</span>
            <span className="block">{secondLine}</span>
            <span className="block text-sand">{finalLine}</span>
          </h1>

          <div className="mt-5 max-w-md border-t border-ivory/30 pt-5 sm:mt-8 sm:pt-7 lg:mt-6">
            <p className="text-lead text-ivory motion-safe:animate-rise motion-safe:[animation-delay:100ms]">
              {homeHero.description}
            </p>
            <div className="mt-5 flex flex-col gap-3 motion-safe:animate-rise motion-safe:[animation-delay:200ms] sm:mt-7 sm:flex-row sm:items-center sm:gap-4">
              <Button
                href={homeHero.primaryAction.href}
                size="md"
                variant="inverse"
                className="w-full whitespace-nowrap sm:w-auto"
              >
                {homeHero.primaryAction.label}
              </Button>
              <WhatsAppEnquiryAction
                label={homeHero.whatsappAction.label}
                message={homeHero.whatsappAction.message}
                size="md"
                variant="inverseOutline"
                className="w-full whitespace-nowrap sm:w-auto"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
