"use client";

import { cn } from "@/lib/utils";

/**
 * Chip — pill filter/selection control (44px min target on touch).
 * `selected` uses the accent as active state (design.md §1.1).
 */
export function Chip({
  children,
  selected = false,
  onClick,
  className,
}: {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300",
        selected
          ? "border-accent bg-accent text-white"
          : "border-line bg-bg text-ink hover:border-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}
