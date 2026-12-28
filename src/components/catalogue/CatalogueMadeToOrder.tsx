import { InspirationPlaceholder } from "@/components/inspiration/InspirationPlaceholder";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppEnquiryAction } from "@/components/whatsapp/WhatsAppEnquiryAction";
import { buildMadeToOrderEnquiryMessage } from "@/lib/catalogue-enquiry";
import {
  catalogueContent,
  getCatalogueCategory,
  madeToOrderCollection,
  type MadeToOrderPiece,
} from "@/data/catalogue";
import { getImageAsset } from "@/data/image-assets";

function MadeToOrderCard({ piece }: { piece: MadeToOrderPiece }) {
  const asset = getImageAsset(piece.imageAssetId);
  const category = getCatalogueCategory(piece.room);
  const { actionLabel } = catalogueContent.madeToOrder;

  return (
    <article id={piece.id} className="flex scroll-mt-24 flex-col lg:scroll-mt-44">
      <PhotoFrame
        image={{
          src: asset.src,
          alt: asset.alt,
          focalPoint: asset.focalPoint,
        }}
        caption={`${piece.name} — ${piece.description}`}
        captionId={`${piece.id}-caption`}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        placeholderLabel="Photography pending"
        placeholder={<InspirationPlaceholder variant="furniture" />}
        className="aspect-[4/5]"
      />

      <div className="mt-5 flex flex-1 flex-col">
        {category ? (
          <p
            aria-hidden="true"
            className="font-sans text-label uppercase text-walnut-deep"
          >
            {category.name}
          </p>
        ) : null}
        <h3 className="mt-2 text-subheading text-charcoal">{piece.name}</h3>
        <p className="mt-3 text-body text-ink-muted">{piece.description}</p>

        <div className="mt-auto pt-5">
          <WhatsAppEnquiryAction
            label={actionLabel}
            message={buildMadeToOrderEnquiryMessage(piece)}
            ariaLabel={`${actionLabel} — ${piece.name} (opens in a new tab)`}
            variant="text"
            size="sm"
          />
        </div>
      </div>
    </article>
  );
}

export function CatalogueMadeToOrder() {
  const { eyebrow, title, description, note } = catalogueContent.madeToOrder;

  return (
    <section
      id="collection"
      aria-labelledby="catalogue-made-to-order-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="pt-section-sm lg:pt-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="catalogue-made-to-order-heading"
            eyebrow={eyebrow}
            title={title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <div className="md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-body text-ink-muted">{description}</p>
            <p className="mt-5 max-w-sm border-t border-line pt-4 text-small text-ink-muted">
              {note}
            </p>
          </div>
        </Reveal>
      </Container>

      <Container className="pb-section-sm lg:pb-section">
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-10"
        >
          {madeToOrderCollection.map((piece, index) => (
            <Reveal as="li" key={piece.id} delay={(index % 3) * 0.06}>
              <MadeToOrderCard piece={piece} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
