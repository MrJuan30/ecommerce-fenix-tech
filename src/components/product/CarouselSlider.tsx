"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { Product } from "@/lib/content/schema";
import { ProductCard } from "./ProductCard";

/**
 * CarouselSlider — Swiper track for ProductCarousel. Peek layout (the next
 * card peeks in from the edge) like the home featured rail (design.md §3).
 */
export function CarouselSlider({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView?: (p: Product) => void;
}) {
  return (
    <Swiper
      slidesPerView={1.15}
      spaceBetween={16}
      speed={300}
      breakpoints={{
        480: { slidesPerView: 2.2 },
        768: { slidesPerView: 2.6 },
      }}
    >
      {products.map((product) => (
        <SwiperSlide key={product.slug}>
          <ProductCard
            product={product}
            onQuickView={onQuickView}
            className="h-full"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
