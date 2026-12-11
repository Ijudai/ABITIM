import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-charcoal text-ivory hover:bg-charcoal-hover focus-visible:outline-charcoal",
  secondary:
    "border border-charcoal bg-transparent text-charcoal hover:bg-ivory-hover focus-visible:outline-charcoal",
  accent: "bg-walnut text-white hover:bg-walnut-deep focus-visible:outline-charcoal",
  accentOnDark:
    "bg-walnut text-white hover:bg-walnut-deep focus-visible:outline-ivory",
  inverse:
    "bg-ivory text-charcoal hover:bg-ivory-hover focus-visible:outline-ivory",
  inverseOutline:
    "border border-ivory/75 bg-transparent text-ivory hover:border-ivory hover:bg-white/10 focus-visible:outline-ivory",
  text: "text-walnut-deep underline decoration-line-strong underline-offset-4 hover:text-charcoal hover:decoration-walnut focus-visible:outline-charcoal",
} as const;

const sizes = {
  sm: "min-h-11 px-4 py-2",
  md: "min-h-12 px-6 py-3",
  lg: "min-h-14 px-8 py-4",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-xs font-sans text-button uppercase transition-[color,background-color,border-color,text-decoration-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px motion-reduce:active:translate-y-0 disabled:pointer-events-none disabled:opacity-[0.55] aria-disabled:pointer-events-none aria-disabled:opacity-[0.55] [&_svg]:size-4 [&_svg]:shrink-0";

type ButtonCommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
  className?: string;
};

type ButtonAsButtonProps = ButtonCommonProps &
  Omit<ComponentProps<"button">, "children" | "className"> & {
    href?: undefined;
  };

type ButtonAsLinkProps = ButtonCommonProps &
  Omit<ComponentProps<typeof Link>, "href" | "children" | "className"> & {
    href: ComponentProps<typeof Link>["href"];
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string,
) {
  return cn(
    baseClasses,
    variants[variant],
    variant === "text" ? "min-h-11 px-0 py-0" : sizes[size],
    fullWidth && "w-full",
    className,
  );
}

function ButtonContent({
  loading,
  leadingIcon,
  trailingIcon,
  children,
}: Pick<ButtonCommonProps, "loading" | "leadingIcon" | "trailingIcon" | "children">) {
  return (
    <>
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
        />
      ) : (
        leadingIcon
      )}
      {children}
      {loading ? null : trailingIcon}
    </>
  );
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      href,
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      leadingIcon,
      trailingIcon,
      children,
      className,
      onClick,
      ...rest
    } = props;

    return (
      <Link
        href={href}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        onClick={
          loading
            ? (event) => {
                event.preventDefault();
              }
            : onClick
        }
        className={buttonClasses(variant, size, fullWidth, className)}
        {...rest}
      >
        <ButtonContent
          loading={loading}
          leadingIcon={leadingIcon}
          trailingIcon={trailingIcon}
        >
          {children}
        </ButtonContent>
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    leadingIcon,
    trailingIcon,
    children,
    className,
    disabled,
    type = "button",
    ...rest
  } = props;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses(variant, size, fullWidth, className)}
      {...rest}
    >
      <ButtonContent
        loading={loading}
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
      >
        {children}
      </ButtonContent>
    </button>
  );
}
