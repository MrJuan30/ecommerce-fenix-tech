"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/product/EmptyState";
import { FilterBar } from "@/components/product/FilterBar";
import { ProductGrid, CATALOG_PAGE_SIZE } from "@/components/product/ProductGrid";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { DEFAULT_SORT, type SortValue } from "@/components/product/SortSelect";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CATEGORY_LABELS, type CategorySlug } from "@/lib/constants";
import type { Product } from "@/lib/content/schema";

const PRICE_STEP = 50000;
const CATEGORY_SLUGS = Object.keys(CATEGORY_LABELS) as CategorySlug[];
const SORT_VALUES: SortValue[] = [
  "relevancia",
  "precio-asc",
  "precio-desc",
  "recientes",
];

interface FilterState {
  categoria: CategorySlug | null;
  marcas: string[];
  min: number;
  max: number;
  q: string;
  orden: SortValue;
  pagina: number;
}

/** Accent-insensitive, case-insensitive normalization for search. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Hydrate filter state from URL search params (shareable/deep-linkable). */
function stateFromParams(
  params: URLSearchParams,
  bounds: [number, number],
  validBrands: string[],
): FilterState {
  const categoriaParam = params.get("categoria");
  const categoria = CATEGORY_SLUGS.includes(categoriaParam as CategorySlug)
    ? (categoriaParam as CategorySlug)
    : null;

  const marcas = (params.get("marcas") ?? "")
    .split(",")
    .filter((brand) => validBrands.includes(brand));

  const minParam = Number(params.get("min"));
  const maxParam = Number(params.get("max"));
  const min = Number.isFinite(minParam) && params.get("min") !== null
    ? clamp(minParam, bounds[0], bounds[1])
    : bounds[0];
  const max = Number.isFinite(maxParam) && params.get("max") !== null
    ? clamp(maxParam, bounds[0], bounds[1])
    : bounds[1];

  const ordenParam = params.get("orden") as SortValue | null;
  const orden =
    ordenParam && SORT_VALUES.includes(ordenParam) ? ordenParam : DEFAULT_SORT;

  const paginaParam = Number(params.get("pagina"));
  const pagina =
    Number.isInteger(paginaParam) && paginaParam > 1 ? paginaParam : 1;

  return {
    categoria,
    marcas,
    min: Math.min(min, max),
    max: Math.max(min, max),
    q: params.get("q") ?? "",
    orden,
    pagina,
  };
}

/** Serialize state back to the URL (defaults are omitted). */
function paramsFromState(
  state: FilterState,
  bounds: [number, number],
): URLSearchParams {
  const params = new URLSearchParams();
  if (state.categoria) params.set("categoria", state.categoria);
  if (state.marcas.length > 0) params.set("marcas", state.marcas.join(","));
  if (state.min > bounds[0]) params.set("min", String(state.min));
  if (state.max < bounds[1]) params.set("max", String(state.max));
  if (state.q) params.set("q", state.q);
  if (state.orden !== DEFAULT_SORT) params.set("orden", state.orden);
  if (state.pagina > 1) params.set("pagina", String(state.pagina));
  return params;
}

function sortProducts(list: Product[], orden: SortValue): Product[] {
  const byTitle = (a: Product, b: Product) =>
    a.title.localeCompare(b.title, "es");
  const sorted = [...list];
  switch (orden) {
    case "precio-asc":
      return sorted.sort((a, b) => a.price - b.price || byTitle(a, b));
    case "precio-desc":
      return sorted.sort((a, b) => b.price - a.price || byTitle(a, b));
    case "recientes":
      // isNew first, then featured (catalogo-productos.md §2).
      return sorted.sort(
        (a, b) =>
          Number(b.isNew ?? false) - Number(a.isNew ?? false) ||
          Number(b.featured) - Number(a.featured) ||
          byTitle(a, b),
      );
    case "relevancia":
    default:
      // Featured first, then isNew, then rest by title.
      return sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          Number(b.isNew ?? false) - Number(a.isNew ?? false) ||
          byTitle(a, b),
      );
  }
}

/**
 * CatalogExperience — catalogo-productos.md Part 1. Client component that
 * owns ALL filter/sort/search/pagination state; filtering is client-side
 * (no server round-trips) and state mirrors the URL search params via
 * router.replace (no history spam).
 */
export function CatalogExperience({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const brands = useMemo(
    () =>
      Array.from(new Set(products.map((product) => product.brand))).sort(
        (a, b) => a.localeCompare(b, "es"),
      ),
    [products],
  );

  const bounds = useMemo<[number, number]>(() => {
    if (products.length === 0) return [0, 0];
    const prices = products.map((product) => product.price);
    return [
      Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP,
      Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP,
    ];
  }, [products]);

  const [state, setState] = useState<FilterState>(() =>
    stateFromParams(
      new URLSearchParams(searchParams.toString()),
      bounds,
      brands,
    ),
  );

  // --- Two-way URL sync -------------------------------------------------
  const serialized = useMemo(
    () => paramsFromState(state, bounds).toString(),
    [state, bounds],
  );

  // State → URL (replace, no history spam).
  useEffect(() => {
    if (serialized !== searchParams.toString()) {
      const query = serialized ? `?${serialized}` : "";
      router.replace(`${pathname}${query}`, { scroll: false });
    }
  }, [serialized, searchParams, pathname, router]);

  // URL → state (deep links like /productos?categoria=monitores, back/forward).
  useEffect(() => {
    const fromUrl = searchParams.toString();
    if (fromUrl !== serialized) {
      setState(
        stateFromParams(new URLSearchParams(fromUrl), bounds, brands),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Any filter change resets pagination to page 1.
  const update = useCallback((partial: Partial<FilterState>) => {
    setState((prev) => ({ ...prev, pagina: 1, ...partial }));
  }, []);

  const clearFilters = useCallback(() => {
    setState({
      categoria: null,
      marcas: [],
      min: bounds[0],
      max: bounds[1],
      q: "",
      orden: DEFAULT_SORT,
      pagina: 1,
    });
  }, [bounds]);

  const filtered = useMemo(() => {
    const query = normalize(state.q.trim());
    let list = products;
    if (state.categoria) {
      list = list.filter((product) => product.category === state.categoria);
    }
    if (state.marcas.length > 0) {
      list = list.filter((product) => state.marcas.includes(product.brand));
    }
    list = list.filter(
      (product) => product.price >= state.min && product.price <= state.max,
    );
    if (query) {
      list = list.filter(
        (product) =>
          normalize(product.title).includes(query) ||
          normalize(product.brand).includes(query),
      );
    }
    return sortProducts(list, state.orden);
  }, [products, state]);

  const visible = filtered.slice(0, state.pagina * CATALOG_PAGE_SIZE);
  const remaining = filtered.length - visible.length;

  const hasActiveFilters =
    state.categoria !== null ||
    state.marcas.length > 0 ||
    state.min > bounds[0] ||
    state.max < bounds[1] ||
    state.q.trim() !== "" ||
    state.orden !== DEFAULT_SORT;

  const activeFilterCount =
    (state.categoria !== null ? 1 : 0) +
    (state.marcas.length > 0 ? 1 : 0) +
    (state.min > bounds[0] || state.max < bounds[1] ? 1 : 0) +
    (state.q.trim() !== "" ? 1 : 0);

  const categories = useMemo(
    () =>
      CATEGORY_SLUGS.map((slug) => ({ slug, label: CATEGORY_LABELS[slug] })),
    [],
  );

  const [quickView, setQuickView] = useState<Product | null>(null);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  return (
    <>
      <FilterBar
        categories={categories}
        categoria={state.categoria}
        onCategoria={(categoria) => update({ categoria })}
        brands={brands}
        marcas={state.marcas}
        onMarcasChange={(marcas) => update({ marcas })}
        priceBounds={bounds}
        priceValue={[state.min, state.max]}
        priceStep={PRICE_STEP}
        onPriceChange={([min, max]) => update({ min, max })}
        orden={state.orden}
        onOrdenChange={(orden) => update({ orden })}
        q={state.q}
        onSearchChange={(q) => update({ q })}
        resultCount={filtered.length}
        hasActiveFilters={hasActiveFilters}
        activeFilterCount={activeFilterCount}
        onClear={clearFilters}
      />

      <Container className="py-12">
        {filtered.length === 0 ? (
          <EmptyState onClear={clearFilters} />
        ) : (
          <>
            <ProductGrid products={visible} onQuickView={setQuickView} />
            {remaining > 0 && (
              <div className="mt-12 text-center">
                <p className="text-small text-muted">
                  Quedan {remaining}{" "}
                  {remaining === 1 ? "producto" : "productos"}
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  className="mt-3"
                  onClick={() =>
                    setState((prev) => ({ ...prev, pagina: prev.pagina + 1 }))
                  }
                >
                  Cargar más productos
                </Button>
              </div>
            )}
          </>
        )}
      </Container>

      <QuickViewModal
        product={quickView}
        open={quickView !== null}
        onClose={closeQuickView}
      />
    </>
  );
}
