import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  ghost: "text-charcoal hover:bg-ivory-hover focus-visible:outline-charcoal",
  "ghost-inverse": "text-ivory hover:bg-white/10 focus-visible:outline-ivory",
  solid: "bg-charcoal text-ivory hover:bg-charcoal-hover focus-visible:outline-charcoal",
  outline: "border border-charcoal text-charcoal hover:bg-ivory-hover focus-visible:outline-charcoal",
} as const;

const sizes = {
  sm: "size-11",
  md: "size-12",
} as const;

export type IconButtonVariant = keyof typeof variants;
export type IconButtonSize = keyof typeof sizes;

export type IconButtonProps = Omit<ComponentProps<"button">, "children" | "aria-label"> & {
  label: string;
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
};

export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xs transition-[color,background-color,border-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px motion-reduce:active:translate-y-0 disabled:pointer-events-none disabled:opacity-[0.55] [&_svg]:size-5 [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
}
