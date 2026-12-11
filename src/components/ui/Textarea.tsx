import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Field, fieldControlClasses } from "./Field";

export type TextareaProps = Omit<ComponentProps<"textarea">, "id"> & {
  id: string;
  label: ReactNode;
  helperText?: ReactNode;
  error?: string;
};

export function Textarea({
  id,
  label,
  helperText,
  error,
  required,
  rows = 4,
  className,
  ...rest
}: TextareaProps) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      {({ invalid, describedBy }) => (
        <textarea
          {...rest}
          id={id}
          rows={rows}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn("min-h-28 resize-y", fieldControlClasses(invalid, className))}
        />
      )}
    </Field>
  );
}
