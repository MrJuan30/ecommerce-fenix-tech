"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { PriceTag } from "@/components/product/PriceTag";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useCartStore } from "@/lib/cart/store";
import type { Product } from "@/lib/content/schema";

/**
 * PurchaseSection — catalogo-productos.md Part 2 §2.6 + sticky mobile bar.
 * Owns the quantity state (1..min(stock, 10)) for the main purchase row and
 * renders the fixed bottom bar (<1024px) once the user scrolls past that row
 * (IntersectionObserver). The bar hides while the cart drawer is open.
 */
export function PurchaseSection({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [pastCta, setPastCta] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const reducedMotion = useReducedMotion();

  const maxQuantity = Math.max(1, Math.min(product.stock, 10));
  const outOfStock = product.stock === 0;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // "Past" = the row left the viewport through the top.
        setPastCta(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const showStickyBar = pastCta && !isCartOpen;

  return (
    <>
      <div ref={rowRef} className="flex items-center gap-3">
        {!outOfStock && (
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            min={1}
            max={maxQuantity}
          />
        )}
        <AddToCartButton
          product={product}
          quantity={quantity}
          size="lg"
          className="flex-1"
        />
      </div>

      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: reducedMotion ? 0 : "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reducedMotion ? 0 : "100%", opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 flex h-[72px] items-center gap-3 border-t border-line bg-bg px-5 shadow-card lg:hidden"
          >
            <PriceTag
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="sm"
              className="shrink-0"
            />
            <AddToCartButton
              product={product}
              quantity={1}
              size="md"
              className="flex-1"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
