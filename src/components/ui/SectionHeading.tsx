import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow, type EyebrowTone } from "./Eyebrow";

const titleSizes = {
  sm: "text-subheading",
  md: "text-section",
  lg: "text-page",
} as const;

export type SectionHeadingSize = keyof typeof titleSizes;

export type SectionHeadingProps = {
  eyebrow?: ReactNode;
  eyebrowTone?: EyebrowTone;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  size?: SectionHeadingSize;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  eyebrowTone = "walnut",
  title,
  description,
  align = "left",
  size = "md",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow> : null}
      <Heading id={id} className={cn("max-w-prose", titleSizes[size])}>
        {title}
      </Heading>
      {description ? (
        <p className={cn("max-w-prose text-body text-ink-muted", centered && "mx-auto")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
