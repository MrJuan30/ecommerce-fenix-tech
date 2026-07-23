"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Quantity stepper — pill shape (design.md §1.3), 44px targets,
 * tabular-nums so the value never jitters (§1.2).
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  return (
    <div
      className={cn(
        "inline-flex h-11 items-center rounded-full border border-line bg-bg",
        className,
      )}
      role="group"
      aria-label="Cantidad"
    >
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label="Disminuir cantidad"
        className="flex size-11 items-center justify-center rounded-l-full text-ink transition-colors duration-150 hover:bg-surface disabled:pointer-events-none disabled:opacity-40"
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span
        className="w-10 text-center text-sm font-semibold tabular-nums"
        aria-live="polite"
        aria-label={`Cantidad: ${value}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        aria-label="Aumentar cantidad"
        className="flex size-11 items-center justify-center rounded-r-full text-ink transition-colors duration-150 hover:bg-surface disabled:pointer-events-none disabled:opacity-40"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
