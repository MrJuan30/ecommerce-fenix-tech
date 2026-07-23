"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";

export interface GallerySliderProps {
  images: string[];
  alt: string;
  sizes: string;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onImageClick: () => void;
  registerSlideTo: (fn: (index: number) => void) => void;
}

/**
 * GallerySlider — Swiper main gallery (A11, 300ms slide transitions).
 * Controlled externally so the thumbnail row can drive the active slide.
 */
export function GallerySlider({
  images,
  alt,
  sizes,
  activeIndex,
  onActiveIndexChange,
  onImageClick,
  registerSlideTo,
}: GallerySliderProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);

  useEffect(() => {
    registerSlideTo((index: number) => {
      swiperRef.current?.slideTo(index);
    });
  }, [registerSlideTo]);

  return (
    <div className="overflow-hidden rounded-media bg-surface">
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => onActiveIndexChange(swiper.activeIndex)}
        initialSlide={activeIndex}
        speed={300}
        spaceBetween={0}
        slidesPerView={1}
        className="aspect-square"
      >
        {images.map((src, index) => (
          <SwiperSlide key={src}>
            <button
              type="button"
              onClick={onImageClick}
              aria-label={`Ampliar imagen ${index + 1} de ${alt}`}
              className="relative block size-full cursor-zoom-in"
              tabIndex={index === activeIndex ? 0 : -1}
            >
              <Image
                src={src}
                alt={`${alt} — imagen ${index + 1}`}
                fill
                sizes={sizes}
                priority={index === 0}
                className="object-cover"
              />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
