"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/content/schema";

/**
 * Featured Products — home.md §4. `surface` band.
 * Desktop/tablet (≥768px): grid lg:4 / md:3 cols with A6 stagger (first 8).
 * Mobile (<768px): Swiper with peek (1.15 slides, 16px gap) + full-width
 * secondary button. Home omits `onQuickView` — no QuickViewModal here (§7.7).
 */
export function FeaturedProducts({ products }: { products: Product[] }) {
  const items = products.slice(0, 8);

  return (
    <section
      aria-labelledby="destacados-home"
      className="bg-surface py-24 lg:py-36"
    >
      <div className="mx-auto max-w-site px-5 md:px-8">
        {/* Header row — A6 */}
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="text-eyebrow">SELECCIÓN FENIX</p>
            <h2 id="destacados-home" className="text-h2 mt-3 text-ink">
              Los más pedidos
            </h2>
          </div>
          <Link
            href="/productos"
            className="group relative hidden bg-transparent px-2 font-semibold text-ink after:absolute after:bottom-1 after:left-2 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-[calc(100%-1rem)] md:inline-flex md:items-center md:gap-1.5"
          >
            Ver todos los productos
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Desktop / tablet grid — A6 stagger 90ms */}
        <StaggerGroup
          stagger={0.09}
          className="mt-12 hidden grid-cols-3 gap-6 md:grid lg:grid-cols-4"
        >
          {items.map((product) => (
            <StaggerItem key={product.slug}>
              <ProductCard product={product} className="h-full" />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      {/* Mobile Swiper with peek (1.15 slides) */}
      <div className="mt-10 md:hidden">
        <Swiper
          slidesPerView={1.15}
          spaceBetween={16}
          className="!px-5"
          a11y={{
            enabled: true,
            prevSlideMessage: "Producto anterior",
            nextSlideMessage: "Producto siguiente",
          }}
        >
          {items.map((product) => (
            <SwiperSlide key={product.slug}>
              <ProductCard product={product} className="h-full" />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-8 px-5">
          <Link
            href="/productos"
            className="inline-flex h-12 w-full select-none items-center justify-center gap-2 rounded-full border border-ink bg-transparent px-7 font-semibold text-ink transition-all duration-300 ease-expo hover:bg-ink hover:text-white active:scale-[0.98] active:duration-150"
          >
            Ver todos los productos
          </Link>
        </div>
      </div>
    </section>
  );
}
