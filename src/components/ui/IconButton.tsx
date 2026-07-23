"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * IconButton — design.md §1.4: 44×44px min target, pill or 12px radius,
 * `line` border or `surface` fill; hover → `accent-soft`.
 * `label` is required (Spanish aria-label).
 */
export const IconButton = forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    label: string;
    variant?: "outline" | "surface";
    shape?: "pill" | "rounded";
  }
>(function IconButton(
  { label, variant = "outline", shape = "pill", className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center text-ink transition-colors duration-300 hover:bg-accent-soft",
        shape === "pill" ? "rounded-full" : "rounded-xl",
        variant === "outline" ? "border border-line bg-bg" : "bg-surface",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
