"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Container } from "@/components/ui/Container";
import type { CategorySlug } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { PriceRangeSlider } from "./PriceRangeSlider";
import { SearchBar } from "./SearchBar";
import { SortSelect, type SortValue } from "./SortSelect";

export interface FilterBarProps {
  categories: { slug: CategorySlug; label: string }[];
  categoria: CategorySlug | null;
  onCategoria: (categoria: CategorySlug | null) => void;
  brands: string[];
  marcas: string[];
  onMarcasChange: (marcas: string[]) => void;
  priceBounds: [number, number];
  priceValue: [number, number];
  priceStep: number;
  onPriceChange: (value: [number, number]) => void;
  orden: SortValue;
  onOrdenChange: (orden: SortValue) => void;
  q: string;
  onSearchChange: (q: string) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  activeFilterCount: number;
  onClear: () => void;
}

/** Category chip — pill, 1px line; active = ink bg + white text (spec §2). */
function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-300",
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-bg text-ink hover:border-ink",
      )}
    >
      {label}
    </button>
  );
}

/** Small popover shell — closes on outside pointerdown and Esc. */
function Popover({
  label,
  active,
  children,
  panelClassName,
}: {
  label: string;
  active?: boolean;
  children: React.ReactNode;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300",
          active
            ? "border-ink bg-ink text-white"
            : "border-line bg-bg text-ink hover:border-ink",
        )}
      >
        {label}
        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-300 ease-expo",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          className={cn(
            "absolute left-0 top-full z-40 mt-2 rounded-card border border-line bg-bg p-4 shadow-card-hover",
            panelClassName,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function resultCountLabel(n: number): string {
  return n === 1 ? "1 producto" : `${n} productos`;
}

/**
 * FilterBar — catalogo-productos.md §2. Sticky below the navbar
 * (top-[72px], white/90 + backdrop-blur, 1px line bottom border).
 * Two rows on desktop; on mobile it collapses into a "Filtros" button that
 * opens a bottom sheet with every control.
 */
export function FilterBar(props: FilterBarProps) {
  const {
    categories,
    categoria,
    onCategoria,
    brands,
    marcas,
    onMarcasChange,
    priceBounds,
    priceValue,
    priceStep,
    onPriceChange,
    orden,
    onOrdenChange,
    q,
    onSearchChange,
    resultCount,
    hasActiveFilters,
    activeFilterCount,
    onClear,
  } = props;

  const [sheetOpen, setSheetOpen] = useState(false);

  const priceActive =
    priceValue[0] > priceBounds[0] || priceValue[1] < priceBounds[1];

  const toggleBrand = (brand: string) => {
    onMarcasChange(
      marcas.includes(brand)
        ? marcas.filter((b) => b !== brand)
        : [...marcas, brand],
    );
  };

  const chips = (
    <>
      <CategoryChip
        label="Todas"
        active={categoria === null}
        onClick={() => onCategoria(null)}
      />
      {categories.map((category) => (
        <CategoryChip
          key={category.slug}
          label={category.label}
          active={categoria === category.slug}
          onClick={() => onCategoria(category.slug)}
        />
      ))}
    </>
  );

  return (
    <div className="sticky top-[72px] z-30 border-b border-line bg-white/90 backdrop-blur">
      <Container>
        {/* Desktop — two rows */}
        <div className="hidden py-4 lg:block">
          <div
            className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filtrar por categoría"
          >
            {chips}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <SearchBar
              value={q}
              onChange={onSearchChange}
              className="w-64"
            />
            <Popover
              label={marcas.length > 0 ? `Marca (${marcas.length})` : "Marca"}
              active={marcas.length > 0}
              panelClassName="w-64"
            >
              <p className="mb-1 text-small font-semibold text-ink">Marca</p>
              <div className="max-h-64 overflow-y-auto">
                {brands.map((brand) => (
                  <Checkbox
                    key={brand}
                    label={brand}
                    checked={marcas.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                  />
                ))}
              </div>
            </Popover>
            <Popover
              label="Precio"
              active={priceActive}
              panelClassName="w-80"
            >
              <p className="mb-3 text-small font-semibold text-ink">Precio</p>
              <PriceRangeSlider
                min={priceBounds[0]}
                max={priceBounds[1]}
                step={priceStep}
                value={priceValue}
                onChange={onPriceChange}
              />
            </Popover>
            <SortSelect value={orden} onChange={onOrdenChange} />
            <div className="ml-auto flex items-center gap-4">
              <p className="text-small text-muted" aria-live="polite">
                {resultCountLabel(resultCount)}
              </p>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={onClear}>
                  Limpiar filtros
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile — collapsed into a "Filtros" button */}
        <div className="flex items-center gap-3 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            className={cn(
              "flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300",
              activeFilterCount > 0
                ? "border-ink bg-ink text-white"
                : "border-line bg-bg text-ink hover:border-ink",
            )}
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filtros
            {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
          </button>
          <p className="ml-auto text-small text-muted" aria-live="polite">
            {resultCountLabel(resultCount)}
          </p>
        </div>
      </Container>

      <MobileFiltersSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        resultCount={resultCount}
        hasActiveFilters={hasActiveFilters}
        onClear={onClear}
      >
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-small font-semibold text-ink">Categoría</p>
            <div className="flex flex-wrap gap-2">{chips}</div>
          </div>
          <div>
            <p className="mb-3 text-small font-semibold text-ink">Buscar</p>
            <SearchBar value={q} onChange={onSearchChange} />
          </div>
          <div>
            <p className="mb-1 text-small font-semibold text-ink">Marca</p>
            <div className="max-h-56 overflow-y-auto">
              {brands.map((brand) => (
                <Checkbox
                  key={brand}
                  label={brand}
                  checked={marcas.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-small font-semibold text-ink">Precio</p>
            <PriceRangeSlider
              min={priceBounds[0]}
              max={priceBounds[1]}
              step={priceStep}
              value={priceValue}
              onChange={onPriceChange}
            />
          </div>
          <div>
            <p className="mb-3 text-small font-semibold text-ink">Orden</p>
            <SortSelect
              value={orden}
              onChange={onOrdenChange}
              className="w-full justify-between"
            />
          </div>
        </div>
      </MobileFiltersSheet>
    </div>
  );
}

/** Bottom sheet with all filters (mobile), spring slide per design tokens. */
function MobileFiltersSheet({
  open,
  onClose,
  resultCount,
  hasActiveFilters,
  onClear,
  children,
}: {
  open: boolean;
  onClose: () => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onClear: () => void;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current
      ?.querySelector<HTMLElement>("button, input, select")
      ?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] lg:hidden">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filtros"
            className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-media bg-bg shadow-card-hover"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-h3 text-ink">Filtros</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar filtros"
                className="flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-surface"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">{children}</div>
            <div className="flex items-center gap-3 border-t border-line px-5 py-4">
              {hasActiveFilters && (
                <Button variant="ghost" size="md" onClick={onClear}>
                  Limpiar filtros
                </Button>
              )}
              <Button
                variant="primary"
                size="md"
                onClick={onClose}
                className="ml-auto"
              >
                Ver {resultCountLabel(resultCount)}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
