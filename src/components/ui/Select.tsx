import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Field, fieldControlClasses } from "./Field";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectProps = Omit<ComponentProps<"select">, "id" | "children"> & {
  id: string;
  label: ReactNode;
  options: readonly SelectOption[];
  placeholder?: string;
  helperText?: ReactNode;
  error?: string;
};

export function Select({
  id,
  label,
  options,
  placeholder,
  helperText,
  error,
  required,
  className,
  ...rest
}: SelectProps) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      {({ invalid, describedBy }) => (
        <select
          {...rest}
          id={id}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn("min-h-11 pr-10", fieldControlClasses(invalid, className))}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}
