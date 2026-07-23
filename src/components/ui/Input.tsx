"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Input — A14 floating label (rises 12px, shrinks to 12px on focus/fill),
 * accent focus ring, error state with 150ms shake + message below.
 */
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, id, className, ...props }, ref) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const errorId = `${inputId}-error`;

    return (
      <div className={cn("w-full", className)}>
        <div
          className={cn(
            "relative",
            error && "motion-safe:animate-input-shake",
          )}
        >
          <input
            ref={ref}
            id={inputId}
            placeholder=" " /* drives the floating-label peer state */
            aria-invalid={!!error || undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              "peer h-14 w-full rounded-card border bg-bg px-4 pt-5 text-body text-ink transition-colors duration-300",
              "focus:outline-none focus-visible:outline-none",
              error
                ? "border-error"
                : "border-line focus:border-accent",
            )}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={cn(
              "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body text-muted transition-all duration-300 ease-expo",
              "peer-focus:top-4 peer-focus:text-xs peer-focus:text-ink",
              "peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-xs",
            )}
          >
            {label}
          </label>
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
