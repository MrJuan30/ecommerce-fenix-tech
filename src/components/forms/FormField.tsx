"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * FormField — generic field wrapper shared by commerce + pages forms
 * (carrito-checkout.md composition notes). Renders a label, the control
 * (`children`, which receives `id` via render-prop or clones your own input),
 * and an A14 error message with shake.
 *
 * Keep it generic: label, error, children.
 */
export function FormField({
  label,
  error,
  children,
  hint,
  className,
}: {
  label: string;
  error?: string;
  /** Render-prop receives { id, errorId, describedBy, invalid }. */
  children: (props: {
    id: string;
    errorId: string;
    describedBy?: string;
    invalid: boolean;
  }) => React.ReactNode;
  hint?: string;
  className?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={cn("w-full", error && "motion-safe:animate-input-shake", className)}>
      <label htmlFor={id} className="mb-2 block text-small font-semibold text-ink">
        {label}
      </label>
      {children({ id, errorId, describedBy, invalid: !!error })}
      {hint && !error && (
        <p id={hintId} className="mt-2 text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-small text-error">
          {error}
        </p>
      )}
    </div>
  );
}
