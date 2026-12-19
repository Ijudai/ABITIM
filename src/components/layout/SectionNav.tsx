"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export type SectionNavItem = {
  id: string;
  index: string;
  name: string;
};

type SectionNavProps = {
  ariaLabel: string;
  items: readonly SectionNavItem[];
  /** Grid classes for the list: columns, dividers and stacking. */
  listClassName: string;
  /** Per-page anchor padding and height additions. */
  linkClassName?: string;
  /** Per-page typography for the item name. */
  labelClassName?: string;
};

/**
 * In-page category strip shared by the catalogue and Inspiration pages.
 * Renders plain anchor links so it keeps working without JavaScript; once
 * hydrated it marks the section crossing the upper third of the viewport with
 * `aria-current="location"`.
 */
export function SectionNav({
  ariaLabel,
  items,
  listClassName,
  linkClassName,
  labelClassName = "text-body",
}: SectionNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: string | null = null;

      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [items]);

  return (
    <nav aria-label={ariaLabel}>
      <ul className={listClassName}>
        {items.map((item) => {
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "group relative flex h-full min-h-14 items-center gap-3 py-3 transition-colors duration-150 hover:bg-surface focus-visible:bg-surface active:bg-surface lg:min-h-16",
                  linkClassName,
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-sans text-label uppercase transition-colors duration-150",
                    isActive ? "text-charcoal" : "text-walnut-deep",
                  )}
                >
                  {item.index}
                </span>
                <span className={cn("text-charcoal", labelClassName)}>
                  {item.name}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "arrow-nudge arrow-nudge-down ml-auto text-body",
                    isActive ? "text-charcoal" : "text-walnut-deep",
                  )}
                >
                  ↓
                </span>
                <span className="sr-only">
                  {" "}
                  — jump to {item.name.toLowerCase()}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 bg-walnut-deep transition-opacity duration-150",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
