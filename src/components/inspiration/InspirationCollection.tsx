import { InspirationPlaceholder } from "@/components/inspiration/InspirationPlaceholder";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/layout/SectionNav";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { getImageAsset } from "@/data/image-assets";
import {
  getInspirationDesignsByCategory,
  inspirationCategories,
  inspirationContent,
  type InspirationDesign,
} from "@/data/inspiration";
import { buildInspirationEnquiryMessage } from "@/lib/inspiration-enquiry";

const categoryLinks: readonly SectionNavItem[] = inspirationCategories.map(
  ({ id, index, name }) => ({ id, index, name }),
);

function InspirationDesignCard({ design }: { design: InspirationDesign }) {
  const asset = getImageAsset(design.imageAssetId);
  const captionId = `inspiration-${design.slug}-caption`;

  return (
    <article id={design.slug} className="flex scroll-mt-24 flex-col lg:scroll-mt-60">
      <PhotoFrame
        image={{
          src: asset.src,
          alt: asset.alt,
          focalPoint: asset.focalPoint,
        }}
        caption={`${design.name} — ${design.description}`}
        captionId={captionId}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        placeholderLabel="Photography pending"
        placeholder={<InspirationPlaceholder variant="furniture" />}
        className="aspect-[4/5]"
      />

      <div className="mt-5 flex flex-1 flex-col">
        <h4 className="text-subheading text-charcoal">{design.name}</h4>
        <p className="mt-3 text-body text-ink-muted">{design.description}</p>
        {design.reference ? (
          <p className="mt-3 border-t border-line pt-3 text-small text-ink-muted">
            {design.reference}
          </p>
        ) : null}

        <div className="mt-auto pt-5">
          <WhatsAppEnquiryAction
            label={inspirationContent.designActionLabel}
            message={buildInspirationEnquiryMessage(design)}
            ariaLabel={`${inspirationContent.designActionLabel} — ${design.name} (opens in a new tab)`}
            variant="text"
            size="sm"
          />
        </div>
      </div>
    </article>
  );
}

export function InspirationCollection() {
  const { eyebrow, title, description, navLabel } = inspirationContent.collection;

  return (
    <section
      id="collection"
      aria-labelledby="inspiration-collection-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="pt-section-sm lg:pt-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="inspiration-collection-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {description}
          </p>
        </Reveal>
      </Container>

      <div className="mt-10 border-y border-line bg-ivory lg:sticky lg:top-24 lg:z-30">
        <Container>
          <SectionNav
            ariaLabel={navLabel}
            items={categoryLinks}
            listClassName="grid grid-cols-1 divide-y divide-line lg:grid-cols-5 lg:divide-x lg:divide-y-0"
            linkClassName="lg:px-5"
            labelClassName="text-body lg:text-balance"
          />
        </Container>
      </div>

      <Container className="pb-section-sm lg:pb-section">
        <div className="divide-y divide-line">
          {inspirationCategories.map((category) => {
            const designs = getInspirationDesignsByCategory(category.id);

            return (
              <article
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-heading`}
                className="scroll-mt-24 py-10 md:py-12 lg:scroll-mt-60 lg:py-14"
              >
                <Reveal className="grid gap-4 md:grid-cols-12 md:items-baseline md:gap-8">
                  <div className="md:col-span-7">
                    <p
                      aria-hidden="true"
                      className="font-sans text-label uppercase text-walnut-deep"
                    >
                      {category.index}
                    </p>
                    <h3
                      id={`${category.id}-heading`}
                      className="mt-3 text-section text-charcoal"
                    >
                      {category.name}
                    </h3>
                  </div>
                  <p className="max-w-sm text-body text-ink-muted md:col-span-4 md:col-start-9 md:justify-self-end">
                    {category.description}
                  </p>
                </Reveal>

                <ul role="list" className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-10">
                  {designs.map((design, index) => (
                    <Reveal
                      as="li"
                      key={design.id}
                      delay={index * 0.06}
                    >
                      <InspirationDesignCard design={design} />
                    </Reveal>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
