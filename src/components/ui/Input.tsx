import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Field, fieldControlClasses } from "./Field";

export type InputProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: ReactNode;
  helperText?: ReactNode;
  error?: string;
};

export function Input({
  id,
  label,
  helperText,
  error,
  required,
  className,
  ...rest
}: InputProps) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      {({ invalid, describedBy }) => (
        <input
          {...rest}
          id={id}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn("min-h-11", fieldControlClasses(invalid, className))}
        />
      )}
    </Field>
  );
}
