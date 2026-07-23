"use client";

import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import type { Product } from "@/lib/content/schema";

/**
 * RelatedProducts — catalogo-productos.md Part 2 §4. Surface section with
 * eyebrow + H2; desktop renders a 4-column ProductCard grid, mobile a Swiper
 * peek rail. QuickView works here too (modal owned internally).
 */
export function RelatedProducts({ products }: { products: Product[] }) {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  if (products.length === 0) return null;

  return (
    <section className="bg-surface py-24" aria-labelledby="related-heading">
      <Container>
        <Reveal>
          <p className="text-eyebrow">SÍGUETE EXPLORANDO</p>
          <h2 id="related-heading" className="mt-3 text-h2 text-ink">
            También te puede interesar
          </h2>
        </Reveal>

        {/* Desktop — 4-col grid */}
        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-4">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.08} className="h-full">
              <ProductCard
                product={product}
                onQuickView={setQuickView}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>

        {/* Mobile / tablet — Swiper peek rail */}
        <div className="mt-10 lg:hidden">
          <ProductCarousel products={products} onQuickView={setQuickView} />
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/productos"
            className="group inline-flex h-11 items-center gap-1.5 px-2 text-sm font-semibold text-ink"
          >
            <span className="relative">
              Ver todos los productos
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full"
              />
            </span>
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>

      <QuickViewModal
        product={quickView}
        open={quickView !== null}
        onClose={closeQuickView}
      />
    </section>
  );
}
