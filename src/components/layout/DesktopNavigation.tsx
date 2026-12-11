import { primaryNavigationItems } from "@/lib/navigation";
import { NavLink } from "./NavLink";

export type NavigationTone = "default" | "inverse";

const linkClasses: Record<NavigationTone, string> = {
  default:
    "inline-flex min-h-11 min-w-11 items-center whitespace-nowrap font-sans text-label text-charcoal uppercase transition-[color,text-decoration-color] duration-150 hover:text-walnut-deep hover:underline hover:decoration-line-strong hover:decoration-1 hover:underline-offset-8 focus-visible:outline-offset-4 aria-[current=page]:text-walnut-deep aria-[current=page]:underline aria-[current=page]:decoration-walnut aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-8",
  inverse:
    "inline-flex min-h-11 min-w-11 items-center whitespace-nowrap font-sans text-label text-ivory uppercase transition-[color,text-decoration-color] duration-150 hover:text-white hover:underline hover:decoration-sand hover:underline-offset-8 focus-visible:outline-ivory focus-visible:outline-offset-4 aria-[current=page]:text-white aria-[current=page]:underline aria-[current=page]:decoration-sand aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-8",
};

export type DesktopNavigationProps = {
  tone?: NavigationTone;
};

export function DesktopNavigation({ tone = "default" }: DesktopNavigationProps) {
  return (
    <nav aria-label="Primary" className="hidden w-full lg:block">
      <ul className="flex w-full items-center justify-between gap-5 xl:gap-8">
        {primaryNavigationItems.map((item) => (
          <li key={item.href}>
            <NavLink href={item.href} className={linkClasses[tone]}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
