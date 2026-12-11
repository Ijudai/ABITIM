import Link from "next/link";
import { cn } from "@/lib/cn";

export type WordmarkTone = "default" | "inverse" | "overlay";

export type WordmarkProps = {
  tone?: WordmarkTone;
};

export function Wordmark({ tone = "default" }: WordmarkProps) {
  const isInverse = tone !== "default";
  const isOverlay = tone === "overlay";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex w-fit shrink-0 flex-col gap-1 rounded-xs focus-visible:outline-offset-4",
        isInverse && "focus-visible:outline-ivory",
      )}
    >
      <span
        className={cn(
          "font-serif text-section uppercase leading-none tracking-[0.16em] transition-colors duration-300 motion-reduce:transition-none",
          isInverse ? "text-ivory" : "text-charcoal",
        )}
      >
        ABITIM
      </span>
      <span
        className={cn(
          "font-sans text-label uppercase transition-colors duration-300 motion-reduce:transition-none",
          isOverlay ? "text-ivory" : isInverse ? "text-sand" : "text-ink-muted",
        )}
      >
        Luxury Furniture Enterprise
      </span>
    </Link>
  );
}
