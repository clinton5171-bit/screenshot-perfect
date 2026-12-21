import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export const controlClass =
  "h-12 w-full rounded-none border border-input bg-card px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive";

/** Label, optional marker and error message around any form control. */
export function Field({
  id,
  label,
  error,
  optional = false,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  optional?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  optional = false,
  hint,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  maxLength,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  optional?: boolean;
  hint?: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  maxLength?: number;
  className?: string;
}) {
  return (
    <Field
      id={id}
      label={label}
      error={error}
      optional={optional}
      {...(hint ? { hint } : {})}
      {...(className ? { className } : {})}
    >
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass}
      />
    </Field>
  );
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  error,
  optional = false,
  placeholder,
  maxLength,
  rows = 3,
  autoComplete,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  optional?: boolean;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <Field id={id} label={label} error={error} optional={optional} {...(className ? { className } : {})}>
      <textarea
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlClass, "h-auto py-3 leading-relaxed")}
      />
    </Field>
  );
}

/** Collects the first message per field from a failed zod parse. */
export function fieldErrors<T extends string>(
  issues: readonly { path: PropertyKey[]; message: string }[],
): Partial<Record<T, string>> {
  const errors: Partial<Record<T, string>> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && errors[key as T] === undefined) {
      errors[key as T] = issue.message;
    }
  }
  return errors;
}
