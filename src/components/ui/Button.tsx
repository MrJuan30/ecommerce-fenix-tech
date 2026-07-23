"use client";

import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Button — design.md §1.4 contract.
 * Variants: primary (accent, A9 light-sweep + lift), secondary (ink outline →
 * fills ink), ghost (text with animated accent underline). Pill radius.
 * Sizes: sm h-10 px-5 text-sm · md h-12 px-7 · lg h-14 px-9 text-lg.
 */

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 ease-expo active:scale-[0.98] active:duration-150 disabled:pointer-events-none disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:-translate-y-0.5 hover:bg-accent-pressed",
  secondary:
    "border border-ink bg-transparent text-ink hover:bg-ink hover:text-white",
  ghost:
    "bg-transparent px-2 text-ink after:absolute after:bottom-1 after:left-2 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-[calc(100%-1rem)]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-7",
  lg: "h-14 px-9 text-lg",
};

/** White 20%-opacity sheen sweeping across on hover (A9, primary only). */
function LightSweep() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 transition-transform duration-500 ease-expo group-hover:translate-x-[400%]"
    />
  );
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Render as a Next.js Link instead of a button. */
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      href,
      className,
      children,
      disabled,
      ...props
    },
    ref,
  ) {
    const classes = cn(base, variants[variant], sizes[size], className);
    const content = (
      <>
        {variant === "primary" && <LightSweep />}
        {loading ? <Spinner /> : children}
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          className={cn(classes, disabled && "pointer-events-none opacity-40")}
          aria-disabled={disabled || undefined}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {content}
      </button>
    );
  },
);
