"use client";

import { Reveal } from "@/components/motion/Reveal";
import type { Product } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

export const CATALOG_PAGE_SIZE = 12;

/**
 * ProductGrid — catalogo-productos.md §3. 4 → 3 → 2 → 1 responsive columns
 * (2 cols ≥480px), gap-6, scaffold ProductCard with onQuickView wiring and
 * an A6 stagger of 80ms on the first render of each page batch.
 */
export function ProductGrid({
  products,
  onQuickView,
  pageSize = CATALOG_PAGE_SIZE,
  className,
}: {
  products: Product[];
  onQuickView?: (p: Product) => void;
  pageSize?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {products.map((product, index) => (
        <Reveal
          key={product.slug}
          delay={(index % pageSize) * 0.08}
          className="h-full"
        >
          <ProductCard
            product={product}
            onQuickView={onQuickView}
            className="h-full"
          />
        </Reveal>
      ))}
    </div>
  );
}
