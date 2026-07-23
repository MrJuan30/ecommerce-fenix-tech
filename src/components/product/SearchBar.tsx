"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SearchBar — catalogo-productos.md §2. Input with lucide Search icon,
 * 300ms debounce, clear × when filled. Parent receives the debounced value
 * and matches title + brand (accent-insensitive) in CatalogExperience.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar productos…",
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const [text, setText] = useState(value);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep the local text in sync when filters are cleared externally.
  useEffect(() => {
    setText(value);
  }, [value]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleChange = (next: string) => {
    setText(next);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => onChange(next), 300);
  };

  const handleClear = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setText("");
    onChange("");
  };

  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        role="searchbox"
        aria-label="Buscar productos"
        value={text}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-11 w-full rounded-full border border-line bg-bg pl-10 pr-10 text-sm text-ink transition-colors duration-300",
          "placeholder:text-muted focus:border-accent focus:outline-none focus-visible:outline-none",
          "[&::-webkit-search-cancel-button]:hidden",
        )}
      />
      {text.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Limpiar búsqueda"
          className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
