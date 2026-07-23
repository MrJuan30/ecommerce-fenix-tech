"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { OptimizedImage } from "@/components/media/OptimizedImage";
import type { Product } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import type { GallerySliderProps } from "./GallerySlider";

const PDP_IMAGE_SIZES = "(min-width:1024px) 50vw, 100vw";

// Swiper is a heavy module — code-split it (design.md §2.1/§4) while keeping
// SSR so the PDP main image stays the LCP element.
const GallerySlider = dynamic<GallerySliderProps>(
  () => import("./GallerySlider").then((mod) => mod.GallerySlider),
  {
    loading: () => null,
  },
);

/**
 * ProductGallery — catalogo-productos.md Part 2 §1 + design.md A11.
 * Main image aspect-square, rounded-24 on surface bg; Swiper (300ms slide)
 * when the product has several images; thumbnail row with 1px accent ring on
 * the active one; click opens a zoom modal (scale-fade from 0.95, mouse-move
 * pan on desktop, Esc/backdrop close).
 */
export function ProductGallery({ product }: { product: Product }) {
  const images =
    product.images.length > 0 ? product.images : ["/brand/og-default.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);
  const slideToRef = useRef<((index: number) => void) | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  const hasDiscount =
    product.compareAtPrice !== undefined &&
    product.compareAtPrice > product.price;

  const badges = (
    <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col items-start gap-1.5">
      {product.isNew && (
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
          Nuevo
        </span>
      )}
      {hasDiscount && (
        <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
          Oferta
        </span>
      )}
    </div>
  );

  const openZoom = useCallback(() => setZoomOpen(true), []);
  const closeZoom = useCallback(() => setZoomOpen(false), []);

  const handleThumbClick = (index: number) => {
    setActiveIndex(index);
    slideToRef.current?.(index);
  };

  return (
    <div>
      <div className="relative">
        {badges}
        {images.length > 1 ? (
          <GallerySlider
            images={images}
            alt={product.title}
            sizes={PDP_IMAGE_SIZES}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            onImageClick={openZoom}
            registerSlideTo={(fn) => {
              slideToRef.current = fn;
            }}
          />
        ) : (
          <button
            type="button"
            onClick={openZoom}
            aria-label={`Ampliar imagen de ${product.title}`}
            className="block w-full cursor-zoom-in rounded-media focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <div className="overflow-hidden rounded-media bg-surface">
              <OptimizedImage
                src={images[0]}
                alt={product.title}
                aspectRatio="1/1"
                sizes={PDP_IMAGE_SIZES}
                priority
              />
            </div>
          </button>
        )}
      </div>

      {/* Thumbnails — 72px squares, active = 1px accent ring */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => handleThumbClick(index)}
              aria-label={`Ver imagen ${index + 1} de ${product.title}`}
              aria-pressed={index === activeIndex}
              className={cn(
                "size-[72px] shrink-0 overflow-hidden rounded-xl bg-surface transition-all duration-300",
                index === activeIndex
                  ? "ring-1 ring-accent"
                  : "opacity-60 hover:opacity-100",
              )}
            >
              <OptimizedImage
                src={src}
                alt=""
                aspectRatio="1/1"
                sizes="72px"
              />
            </button>
          ))}
        </div>
      )}

      <ZoomModal
        src={images[activeIndex] ?? images[0]}
        alt={product.title}
        open={zoomOpen}
        onClose={closeZoom}
      />
    </div>
  );
}

/** Zoom modal — full-screen dark overlay, A11 (300ms, scale from 0.95). */
function ZoomModal({
  src,
  alt,
  open,
  onClose,
}: {
  src: string;
  alt: string;
  open: boolean;
  onClose: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      setOffset({ x: 0, y: 0 });
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  const panEnabled = canHover && !reducedMotion;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada de ${alt}`}
        >
          <motion.button
            type="button"
            className="absolute inset-0 cursor-zoom-out"
            onClick={onClose}
            aria-label="Cerrar imagen ampliada"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            tabIndex={-1}
          />
          <motion.div
            className="pointer-events-none relative aspect-square w-full max-w-3xl overflow-hidden rounded-media"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: reducedMotion ? 0.15 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseMove={
              panEnabled
                ? (event) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    setOffset({
                      x: (event.clientX - rect.left) / rect.width - 0.5,
                      y: (event.clientY - rect.top) / rect.height - 0.5,
                    });
                  }
                : undefined
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- zoom layer needs free-form transform pan */}
            <img
              src={src}
              alt={alt}
              className="pointer-events-auto absolute inset-0 size-full cursor-zoom-out bg-surface object-contain transition-transform duration-150 ease-expo"
              style={
                panEnabled
                  ? {
                      transform: `scale(1.4) translate(${offset.x * -20}%, ${
                        offset.y * -20
                      }%)`,
                    }
                  : undefined
              }
              onClick={onClose}
              draggable={false}
            />
          </motion.div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
