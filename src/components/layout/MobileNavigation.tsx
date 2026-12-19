"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";
import { primaryNavigationItems } from "@/lib/navigation";
import { NavLink } from "./NavLink";
import type { NavigationTone } from "./DesktopNavigation";

const MENU_ID = "site-mobile-menu";

export function MobileNavigation({ tone = "default" }: { tone?: NavigationTone }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 64rem)");
    const handleChange = () => {
      if (mediaQuery.matches) {
        setIsOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const main = document.getElementById("main-content");
    const footer = document.querySelector("footer");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (main) {
      main.inert = true;
    }
    if (footer) {
      footer.inert = true;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (main) {
        main.inert = false;
      }
      if (footer) {
        footer.inert = false;
      }
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <IconButton
        ref={toggleRef}
        label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        size="sm"
        variant={tone === "inverse" ? "ghost-inverse" : "ghost"}
        onClick={() => setIsOpen((open) => !open)}
        icon={isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      />

      <div
        id={MENU_ID}
        inert={!isOpen}
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-ivory shadow-soft transition-[opacity,visibility,transform,translate] duration-200 ease-out-soft motion-reduce:transition-none",
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="flex flex-col gap-6 px-gutter py-6">
          <nav aria-label="Mobile">
            <ul className="flex flex-col divide-y divide-line">
              {primaryNavigationItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    onNavigate={closeMenu}
                    className="flex min-h-14 items-center font-serif text-subheading text-charcoal transition-[color,background-color,text-decoration-color] duration-150 hover:text-walnut-deep active:bg-surface active:text-walnut-deep focus-visible:outline-offset-2 aria-[current=page]:text-walnut-deep aria-[current=page]:underline aria-[current=page]:decoration-walnut aria-[current=page]:underline-offset-8"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="/contact" variant="accent" fullWidth onClick={closeMenu}>
            Enquire
          </Button>
        </div>
      </div>
    </div>
  );
}
