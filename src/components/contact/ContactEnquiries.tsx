import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactContent } from "@/data/contact";

export function ContactEnquiries() {
  const { eyebrow, title, description, topics, actions } = contactContent.enquiries;

  return (
    <section
      aria-labelledby="contact-enquiries-heading"
      className="border-y border-line bg-surface"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="contact-enquiries-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {description}
          </p>
        </Reveal>

        <Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line md:mt-16">
          {topics.map((topic) => (
            <li
              key={topic.title}
              className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-8"
            >
              <h3 className="text-subheading text-charcoal sm:col-span-4">
                {topic.title}
              </h3>
              <p className="text-body text-ink-muted sm:col-span-7 sm:col-start-6">
                {topic.description}
              </p>
            </li>
          ))}
        </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <Button
              href={actions[0].href}
              variant="secondary"
              size="md"
              className="w-full sm:w-auto"
            >
              {actions[0].label}
            </Button>
            <Button
              href={actions[1].href}
              variant="text"
              size="md"
              className="w-full sm:w-auto"
            >
              {actions[1].label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
