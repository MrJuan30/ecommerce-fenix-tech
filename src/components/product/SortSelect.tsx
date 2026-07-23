"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SortValue =
  | "relevancia"
  | "precio-asc"
  | "precio-desc"
  | "recientes";

export const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: "relevancia", label: "Relevancia" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "recientes", label: "Más recientes" },
];

export const DEFAULT_SORT: SortValue = "relevancia";

/**
 * SortSelect — catalogo-productos.md §2. Native select (keeps full keyboard
 * and screen-reader behavior) with "Ordenar por:" label, pill shape.
 */
export function SortSelect({
  value,
  onChange,
  className,
}: {
  value: SortValue;
  onChange: (value: SortValue) => void;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex h-11 items-center gap-2 rounded-full border border-line bg-bg pl-4 pr-2 text-sm transition-colors duration-300 focus-within:border-accent",
        className,
      )}
    >
      <span className="whitespace-nowrap text-muted">Ordenar por:</span>
      <span className="relative flex items-center">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value as SortValue)}
          className="h-full cursor-pointer appearance-none bg-transparent pr-6 font-medium text-ink focus:outline-none focus-visible:outline-none"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-0 size-4 text-muted"
          aria-hidden="true"
        />
      </span>
    </label>
  );
}
