"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import { OptimizedImage } from "@/components/media/OptimizedImage";
import type { Product } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { AddToCartButton } from "./AddToCartButton";
import { PriceTag } from "./PriceTag";
import { StockBadge } from "./StockBadge";

/**
 * ProductCard — contract §7.7 (props EXACT) + A8 hover.
 * Hover: card lifts -6px, shadow deepens, image scales 1.06 (500ms), quick
 * actions ("Vista rápida" · "Agregar") slide up from the image bottom edge,
 * 1px accent ring fades in. Touch devices: quick actions always visible.
 */
export function ProductCard({
  product,
  onQuickView,
  className,
}: {
  product: Product;
  onQuickView?: (p: Product) => void;
  className?: string;
}) {
  const href = `/productos/${product.slug}`;
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100,
        )
      : null;

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-card bg-bg transition-all duration-500 ease-expo",
        "hover:-translate-y-1.5 hover:shadow-card-hover",
        // 1px accent ring fades in on hover (A8)
        "ring-1 ring-transparent ring-offset-0 transition-[box-shadow,ring-color] hover:ring-accent",
        className,
      )}
    >
      {/* Media — fixed aspect box, image scales 1.06 on hover */}
      <div className="relative overflow-hidden rounded-t-card">
        <Link
          href={href}
          aria-label={`Ver ${product.title}`}
          tabIndex={-1}
          aria-hidden="true"
        >
          <OptimizedImage
            src={product.images[0] ?? "/brand/og-default.jpg"}
            alt={product.title}
            aspectRatio="4/3"
            sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
            imageClassName="transition-transform duration-500 ease-expo group-hover:scale-[1.06]"
          />
        </Link>

        {/* Badges: Nuevo / discount % */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
              Nuevo
            </span>
          )}
          {discount !== null && (
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-pressed">
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick actions — slide up from the image bottom edge (A8);
            always visible on touch devices (design.md §2.9). */}
        <div
          className={cn(
            "absolute inset-x-3 bottom-3 flex gap-2",
            "translate-y-[120%] opacity-0 transition-all duration-300 ease-expo",
            "group-hover:translate-y-0 group-hover:opacity-100",
            "group-focus-within:translate-y-0 group-focus-within:opacity-100",
            "[@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100",
          )}
        >
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Vista rápida de ${product.title}`}
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-white/90 px-4 text-sm font-semibold text-ink shadow-card backdrop-blur transition-colors duration-300 hover:bg-white"
            >
              <Eye className="size-4" aria-hidden="true" />
              Vista rápida
            </button>
          )}
          <AddToCartButton
            product={product}
            size="sm"
            className="h-10 flex-1 px-4 text-sm [&_svg]:hidden"
          />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          {product.brand}
        </p>
        <h3 className="text-small font-semibold leading-snug text-ink">
          <Link
            href={href}
            className="line-clamp-2 transition-colors duration-150 hover:text-accent"
          >
            {product.title}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <PriceTag
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            size="md"
          />
          <StockBadge stock={product.stock} />
        </div>
      </div>
    </article>
  );
}
