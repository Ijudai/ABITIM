import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  muted: "text-ink-muted",
  walnut: "text-walnut-deep",
  sand: "text-sand",
  charcoal: "text-charcoal",
} as const;

export type EyebrowTone = keyof typeof tones;

export type EyebrowProps = {
  children: ReactNode;
  tone?: EyebrowTone;
  as?: "p" | "span";
  className?: string;
};

export function Eyebrow({
  children,
  tone = "walnut",
  as: Element = "p",
  className,
}: EyebrowProps) {
  return (
    <Element className={cn("font-sans text-label uppercase", tones[tone], className)}>
      {children}
    </Element>
  );
}
