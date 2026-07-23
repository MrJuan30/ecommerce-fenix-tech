"use client";

import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Select — styled native select (keeps full keyboard/screen-reader behavior).
 * Floating label per A14.
 */
export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, error, options, placeholder, id, className, ...props },
    ref,
  ) {
    const autoId = useId();
    const selectId = id ?? autoId;
    const errorId = `${selectId}-error`;

    return (
      <div className={cn("w-full", className)}>
        <div
          className={cn(
            "relative",
            error && "motion-safe:animate-input-shake",
          )}
        >
          <select
            ref={ref}
            id={selectId}
            aria-invalid={!!error || undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              "peer h-14 w-full appearance-none rounded-card border bg-bg px-4 pr-10 pt-5 text-body text-ink transition-colors duration-300",
              "focus:outline-none focus-visible:outline-none",
              error
                ? "border-error"
                : "border-line focus:border-accent",
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <label
            htmlFor={selectId}
            className="pointer-events-none absolute left-4 top-2.5 text-xs text-ink"
          >
            {label}
          </label>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
        </div>
        {error && (
          <p id={errorId} role="alert" className="mt-2 text-small text-error">
            {error}
          </p>
        )}
      </div>
    );
  },
);
