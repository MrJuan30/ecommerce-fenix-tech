"use client";

import { forwardRef, useId } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Checkbox — accent checked state, 44px touch target via padded label.
 */
export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, error, id, className, ...props }, ref) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const errorId = `${inputId}-error`;

    return (
      <div className={cn("w-full", className)}>
        <label
          htmlFor={inputId}
          className="flex min-h-11 cursor-pointer items-start gap-3 py-2"
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            aria-invalid={!!error || undefined}
            aria-describedby={error ? errorId : undefined}
            className="peer sr-only"
            {...props}
          />
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
              "border-line bg-bg peer-checked:border-accent peer-checked:bg-accent peer-checked:[&_svg]:opacity-100 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
              error && "border-error",
            )}
          >
            <Check className="size-3.5 text-white opacity-0 transition-opacity duration-150" />
          </span>
          <span className="text-small text-ink">{label}</span>
        </label>
        {error && (
          <p id={errorId} role="alert" className="mt-1 text-small text-error">
            {error}
          </p>
        )}
      </div>
    );
  },
);
