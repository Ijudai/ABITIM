"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { Wordmark } from "./Wordmark";

const OVERLAY_SCROLL_THRESHOLD = 12;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getScrolledSnapshot() {
  return window.scrollY > OVERLAY_SCROLL_THRESHOLD;
}

function getServerSnapshot() {
  return false;
}

export function Header() {
  const pathname = usePathname();
  const hasHeroOverlay = pathname === "/";
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    getServerSnapshot,
  );
  const isOverlay = hasHeroOverlay && !isScrolled;

  return (
    <header
      data-overlay={isOverlay || undefined}
      className={cn(
        "top-0 z-40 w-full border-b transition-colors duration-300 motion-reduce:transition-none",
        hasHeroOverlay ? "fixed inset-x-0" : "sticky",
        isOverlay ? "border-transparent bg-transparent" : "border-line bg-ivory",
      )}
    >
      <Container className="relative flex h-20 items-center justify-between gap-4 lg:grid lg:h-24 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-8">
        <Wordmark tone={isOverlay ? "overlay" : "default"} />
        <DesktopNavigation tone={isOverlay ? "inverse" : "default"} />
        <div className="hidden lg:flex lg:justify-end">
          <Button
            href="/contact"
            variant={isOverlay ? "accentOnDark" : "accent"}
            size="sm"
          >
            Enquire
          </Button>
        </div>
        <MobileNavigation tone={isOverlay ? "inverse" : "default"} />
      </Container>
    </header>
  );
}
