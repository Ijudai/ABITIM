import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { signatureAssets } from "@/data/image-assets";
import {
  signatureFurniture,
  type SignatureHighlight,
} from "@/data/signature-furniture";
import { cn } from "@/lib/cn";
import { SignatureMedia } from "./SignatureMedia";

type SignatureRowProps = {
  item: SignatureHighlight;
  mirrored: boolean;
};

function SignatureRow({ item, mirrored }: SignatureRowProps) {
  const imageColumn = mirrored
    ? "lg:col-span-6 lg:col-start-7"
    : "lg:col-span-7 lg:col-start-1";
  const textColumn = mirrored
    ? "lg:col-span-4 lg:col-start-1 lg:row-start-1"
    : "lg:col-span-4 lg:col-start-9";

  return (
    <Reveal
      as="li"
      className="grid grid-cols-1 gap-6 py-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-12"
    >
      <div className={imageColumn}>
        <SignatureMedia
          motif={item.id}
          assetId={signatureAssets[item.id]}
          caption={item.mediaCaption}
          className={cn("aspect-[4/3]", mirrored && "lg:aspect-square")}
        />
      </div>
      <div className={textColumn}>
        <p aria-hidden="true" className="font-sans text-label uppercase text-walnut-deep">
          {item.index}
        </p>
        <h3 className="mt-3 text-section text-charcoal">{item.name}</h3>
        <p className="mt-4 max-w-sm text-body text-ink-muted">{item.description}</p>
      </div>
    </Reveal>
  );
}

export function SignatureFurniture() {
  return (
    <section
      aria-labelledby="signature-furniture-heading"
      className="border-t border-line bg-ivory"
    >
      <Container className="py-section-sm lg:py-section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <SectionHeading
            id="signature-furniture-heading"
            eyebrow={signatureFurniture.eyebrow}
            title={signatureFurniture.title}
            size="md"
            className="md:col-span-6 lg:col-span-7"
          />
          <p className="max-w-sm text-body text-ink-muted md:col-span-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
            {signatureFurniture.description}
          </p>
        </Reveal>

        <ul className="mt-12 divide-y divide-line lg:mt-16">
          {signatureFurniture.items.map((item, index) => (
            <SignatureRow key={item.id} item={item} mirrored={index % 2 === 1} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
