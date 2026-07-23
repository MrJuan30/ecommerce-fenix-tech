"use client";

import dynamic from "next/dynamic";
import type { Product } from "@/lib/content/schema";

// Swiper is a heavy module — code-split it (design.md §2.1/§4). SSR stays
// enabled so the first paint already contains the rail (CLS ≈ 0).
const CarouselSlider = dynamic(
  () => import("./CarouselSlider").then((mod) => mod.CarouselSlider),
  {
    loading: () => null,
  },
);

/**
 * ProductCarousel — mobile/tablet rail with peek (design.md §3: "mobile
 * Swiper peek like home featured"). Used by RelatedProducts; the caller
 * hides it on desktop, where a plain grid is rendered instead.
 */
export function ProductCarousel({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView?: (p: Product) => void;
}) {
  return <CarouselSlider products={products} onQuickView={onQuickView} />;
}
