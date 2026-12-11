import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const widths = {
  content: "max-w-content",
  wide: "max-w-wide",
  narrow: "max-w-narrow",
} as const;

export type ContainerWidth = keyof typeof widths;

export type ContainerProps = Omit<ComponentProps<"div">, "width"> & {
  width?: ContainerWidth;
};

export function Container({
  width = "content",
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-gutter", widths[width], className)} {...rest}>
      {children}
    </div>
  );
}
