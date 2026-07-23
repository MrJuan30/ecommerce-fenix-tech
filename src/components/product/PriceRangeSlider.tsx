"use client";

import { useCallback } from "react";
import { formatCOP } from "@/lib/formatters";
import { cn } from "@/lib/utils";

/**
 * PriceRangeSlider — catalogo-productos.md §2. Dual-thumb range over
 * [min..max] of the current catalog data (step $50.000). Implemented with
 * two overlapping native range inputs so keyboard and screen-reader support
 * come for free; the filled track is a highlight div underneath.
 */
export function PriceRangeSlider({
  min,
  max,
  step = 50000,
  value,
  onChange,
  className,
}: {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  className?: string;
}) {
  const [low, high] = value;
  const span = Math.max(max - min, 1);
  const lowPct = ((low - min) / span) * 100;
  const highPct = ((high - min) / span) * 100;

  const handleLow = useCallback(
    (next: number) => {
      onChange([Math.min(next, high), high]);
    },
    [high, onChange],
  );

  const handleHigh = useCallback(
    (next: number) => {
      onChange([low, Math.max(next, low)]);
    },
    [low, onChange],
  );

  const thumbClasses = cn(
    "pointer-events-none absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 appearance-none bg-transparent",
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none",
    "[&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2",
    "[&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:bg-bg [&::-webkit-slider-thumb]:shadow-card",
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full",
    "[&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-accent [&::-moz-range-thumb]:bg-bg",
    "[&::-moz-range-thumb]:shadow-card [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:bg-transparent",
    "focus:outline-none",
  );

  return (
    <div className={cn("w-full", className)}>
      <div className="relative h-6">
        {/* Base track + filled highlight */}
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent"
          style={{ left: `${lowPct}%`, width: `${Math.max(highPct - lowPct, 0)}%` }}
          aria-hidden="true"
        />
        <input
          type="range"
          aria-label="Precio mínimo"
          min={min}
          max={max}
          step={step}
          value={low}
          onChange={(event) => handleLow(Number(event.target.value))}
          className={thumbClasses}
        />
        <input
          type="range"
          aria-label="Precio máximo"
          min={min}
          max={max}
          step={step}
          value={high}
          onChange={(event) => handleHigh(Number(event.target.value))}
          className={thumbClasses}
        />
      </div>
      <p className="mt-2 flex items-center justify-between text-small tabular-nums text-muted">
        <span>{formatCOP(low)}</span>
        <span aria-hidden="true">–</span>
        <span>{formatCOP(high)}</span>
      </p>
    </div>
  );
}
