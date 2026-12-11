import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FieldRenderState = {
  id: string;
  invalid: boolean;
  describedBy: string | undefined;
};

export type FieldProps = {
  id: string;
  label: ReactNode;
  required?: boolean;
  helperText?: ReactNode;
  error?: string;
  className?: string;
  children: (state: FieldRenderState) => ReactNode;
};

export function fieldControlClasses(invalid = false, className?: string) {
  return cn(
    "w-full rounded-xs border bg-white px-4 py-3 text-body text-charcoal placeholder:text-ink-muted transition-[color,background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-[0.55]",
    invalid
      ? "border-error hover:border-error focus-visible:outline-error"
      : "border-field-border hover:border-ink-muted focus-visible:outline-focus",
    className,
  );
}

export function Field({
  id,
  label,
  required = false,
  helperText,
  error,
  className,
  children,
}: FieldProps) {
  const invalid = Boolean(error);
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = invalid ? errorId : helperId;

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <label htmlFor={id} className="font-sans text-label uppercase text-charcoal">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-walnut-deep">
            *
          </span>
        ) : null}
      </label>
      {children({ id, invalid, describedBy })}
      {invalid ? (
        <p id={errorId} className="text-small text-error">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-small text-ink-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
