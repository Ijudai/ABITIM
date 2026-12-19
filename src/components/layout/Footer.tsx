import Link from "next/link";
import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { homeCollections } from "@/data/collections";
import { getVerifiedSocialLinks } from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const footerLinkClasses =
  "inline-flex min-h-11 min-w-11 items-center font-sans text-small text-ivory underline decoration-sand/30 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:text-sand hover:decoration-sand focus-visible:outline-ivory active:text-sand active:decoration-sand";

type FooterGroup = {
  title: string;
  links: readonly { label: string; href: string }[];
};

const footerGroups: readonly FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Inspiration", href: "/inspiration" },
      { label: "Our Craft", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Furniture",
    links: [
      { label: "Collections", href: "/furniture" },
      ...homeCollections.items.map(({ id, name }) => ({
        label: name,
        href: `/furniture#${id}`,
      })),
      { label: "Custom Furniture", href: "/custom-furniture" },
    ],
  },
];

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const socialLinks = getVerifiedSocialLinks();

  return (
    <footer className="border-t border-line bg-charcoal text-ivory">
      <Container className="py-section-sm">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-5">
            <Wordmark tone="inverse" />
            <p className="max-w-sm text-small text-sand">{siteConfig.description}</p>
            {socialLinks.length > 0 ? (
              <ul aria-label="Abitim on social media" className="-ml-3 flex flex-wrap gap-1">
                {socialLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abitim on ${link.label} (opens in a new tab)`}
                      className="inline-flex size-11 items-center justify-center rounded-xs text-ivory transition-[color,background-color] duration-150 hover:bg-white/10 hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory active:bg-white/15 active:text-sand"
                    >
                      <SocialIcon platform={link.platform} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-6 md:col-span-1 lg:col-span-4 lg:gap-8"
          >
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-label uppercase text-sand">{group.title}</h2>
                <ul className="mt-3 flex flex-col gap-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={footerLinkClasses}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="md:col-span-1 lg:col-span-3">
            <h2 className="text-label uppercase text-sand">Enquiries</h2>
            <p className="mt-3 max-w-xs text-small text-sand">
              For ready-made pieces or a custom commission, begin with an enquiry.
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-flex min-h-11 min-w-11 items-center font-sans text-button uppercase text-ivory underline decoration-sand/50 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:text-sand hover:decoration-sand focus-visible:outline-ivory active:text-sand active:decoration-sand"
            >
              Enquire
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/15 pt-6">
          <p className="max-w-3xl text-small text-sand">
            Some imagery on this website is AI-generated and used for
            illustrative purposes. It does not necessarily represent
            Abitim&apos;s actual workshop, staff, or available furniture.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-small text-sand">
              © {year} Abitim Luxury Furniture Enterprise.
            </p>
            <a href="#top" className={`${footerLinkClasses} self-start sm:self-auto`}>
              Back to top
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
