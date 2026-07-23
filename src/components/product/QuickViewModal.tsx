"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OptimizedImage } from "@/components/media/OptimizedImage";
import { Modal } from "@/components/ui/Modal";
import type { Product } from "@/lib/content/schema";
import { AddToCartButton } from "./AddToCartButton";
import { PriceTag } from "./PriceTag";
import { StockBadge } from "./StockBadge";

const SPECS_PREVIEW_COUNT = 4;

/**
 * QuickViewModal — contract §7.7 (props EXACT) + catalogo-productos.md.
 * Two columns on desktop (image | info), stacked on mobile; image
 * aspect-square on surface bg. Esc/backdrop close, focus trap and focus
 * return are provided by ui/Modal.
 */
export function QuickViewModal({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  // Keep the last shown product during the exit animation so the panel
  // doesn't blank out while it scale-fades away.
  const lastProductRef = useRef<Product | null>(null);
  if (product) lastProductRef.current = product;
  const shown = product ?? lastProductRef.current;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={shown?.title}
      className="max-w-4xl rounded-card"
    >
      {shown && (
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {/* Image — fixed aspect box, surface bg */}
          <div className="relative overflow-hidden rounded-media bg-surface">
            <OptimizedImage
              src={shown.images[0] ?? "/brand/og-default.jpg"}
              alt={shown.title}
              aspectRatio="1/1"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            {shown.isNew && (
              <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                Nuevo
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-3 pb-1 pr-1">
            <p className="text-eyebrow">{shown.brand}</p>
            <div className="flex flex-wrap items-center gap-3">
              <StockBadge stock={shown.stock} />
              <span className="text-small text-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-small text-muted">SKU: {shown.slug}</span>
            </div>
            <PriceTag
              price={shown.price}
              compareAtPrice={shown.compareAtPrice}
              size="lg"
            />
            <p className="text-body text-muted">{shown.shortDescription}</p>

            {shown.specs.length > 0 && (
              <dl className="mt-1 space-y-1.5 border-t border-line pt-3">
                {shown.specs.slice(0, SPECS_PREVIEW_COUNT).map((spec) => (
                  <div key={spec.label} className="flex gap-3 text-small">
                    <dt className="w-2/5 shrink-0 text-muted">{spec.label}</dt>
                    <dd className="text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-3">
              <AddToCartButton
                product={shown}
                size="lg"
                className="w-full"
              />
            </div>
            <Link
              href={`/productos/${shown.slug}`}
              onClick={onClose}
              className="group mt-1 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ink"
            >
              <span className="relative">
                Ver detalle completo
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
        </div>
      )}
    </Modal>
  );
}
