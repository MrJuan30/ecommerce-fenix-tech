"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/cart/store";
import type { Product } from "@/lib/content/schema";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

/**
 * AddToCartButton — contract §7.7 (props EXACT) + A9 micro-interaction.
 * Adds to the cart store, fires a toast, and morphs to "Agregado ✓"
 * (check draws on via stroke animation) for 1.6s before reverting.
 * Disabled when the product is out of stock (StockBadge contract).
 */
export function AddToCartButton({
  product,
  quantity = 1,
  variant = "primary",
  size = "md",
  className,
}: {
  product: Product;
  quantity?: number;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const outOfStock = product.stock === 0;

  const handleAdd = () => {
    if (outOfStock || added) return;
    addItem(product, quantity);
    toast(product.title, {
      description: "Se agregó al carrito",
      actionLabel: "Ver carrito",
      href: "/carrito",
    });
    setAdded(true);
    timeoutRef.current = setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleAdd}
      disabled={outOfStock}
      aria-label={
        outOfStock
          ? `${product.title} agotado`
          : `Agregar ${product.title} al carrito`
      }
      className={cn(className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="added"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-2"
          >
            {/* Check draws on — SVG stroke animation, 300ms (A9) */}
            <svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M3 8.5 6.5 12 13 4.5"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            Agregado ✓
          </motion.span>
        ) : (
          <motion.span
            key="add"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-2"
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            {outOfStock ? "Agotado" : "Agregar al carrito"}
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
}
