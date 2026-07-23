"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Textarea — A14 floating label + accent focus ring + error message.
 */
export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, error, id, className, rows = 4, ...props }, ref) {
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
          <textarea
            ref={ref}
            id={inputId}
            rows={rows}
            placeholder=" "
            aria-invalid={!!error || undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              "peer w-full resize-y rounded-card border bg-bg px-4 pb-3 pt-8 text-body text-ink transition-colors duration-300",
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
              "pointer-events-none absolute left-4 top-7 text-body text-muted transition-all duration-300 ease-expo",
              "peer-focus:top-3.5 peer-focus:text-xs peer-focus:text-ink",
              "peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-xs",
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
