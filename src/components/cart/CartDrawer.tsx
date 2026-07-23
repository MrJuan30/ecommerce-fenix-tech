"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCartCount, useCartStore, useCartSubtotal } from "@/lib/cart/store";
import { formatCOP } from "@/lib/formatters";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { useLenis } from "@/components/motion/SmoothScrollProvider";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { CartLineItem } from "./CartLineItem";
import { EmptyCart } from "./EmptyCart";
import { useCountUp } from "./useCountUp";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * CartDrawer — A10 (design.md §2.11, carrito-checkout.md PART 1).
 * Right panel (420px desktop, full-width sheet <640px), Framer spring slide
 * (damping 26, stiffness 260) over a bg-ink/40 backdrop. Focus trap, Esc
 * close, scroll lock (Lenis stop + body overflow), items stagger in 40ms,
 * subtotal counts up on quantity changes. Mounted globally by `app/layout.tsx`
 * — export signature must stay `CartDrawer()`.
 */
export function CartDrawer() {
  const open = useCartStore((state) => state.isCartOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const count = useCartCount();
  const subtotal = useCartSubtotal();
  const animatedSubtotal = useCountUp(subtotal);
  const reducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Scroll lock + focus management while open (A10 / design.md §4)
  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;

    lenis?.stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel)?.focus();

    return () => {
      lenis?.start();
      document.body.style.overflow = previousOverflow;
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, [open, lenis]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        closeCart();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [closeCart],
  );

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95]">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Tu carrito"
            tabIndex={-1}
            onKeyDown={onKeyDown}
            className="absolute inset-y-0 right-0 flex w-full flex-col bg-bg shadow-card-hover outline-none sm:max-w-[420px]"
            initial={{ x: reducedMotion ? 0 : "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reducedMotion ? 0 : "100%", opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0.3 }
                : { type: "spring", damping: 26, stiffness: 260 }
            }
          >
            {/* Header — PART 1.1 */}
            <div className="flex items-center justify-between gap-4 border-b border-line p-6">
              <h2 className="text-h3 text-ink">
                Tu carrito{" "}
                <span className="text-small font-normal text-muted">
                  ({count} {count === 1 ? "producto" : "productos"})
                </span>
              </h2>
              <IconButton label="Cerrar carrito" onClick={closeCart}>
                <X className="size-5" aria-hidden="true" />
              </IconButton>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 items-center justify-center overflow-y-auto">
                {/* Close the drawer when the CTA navigates to /productos */}
                <span onClick={closeCart}>
                  <EmptyCart />
                </span>
              </div>
            ) : (
              <>
                {/* Items — PART 1.2, stagger 40ms */}
                <div className="flex-1 overflow-y-auto px-6">
                  <ul className="divide-y divide-line">
                    {items.map((item, index) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: reducedMotion ? 0 : index * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <CartLineItem item={item} size="sm" />
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Footer — PART 1.3 */}
                <div className="border-t border-line bg-surface p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-body font-semibold text-ink">
                      Subtotal
                    </span>
                    <span className="text-h3 tabular-nums text-ink">
                      {formatCOP(animatedSubtotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-small text-muted">
                    Envío calculado al confirmar tu pedido.
                  </p>
                  {/* Button href drops extra props — close via bubbling */}
                  <span onClick={closeCart} className="mt-5 block">
                    <Button href="/checkout" className="w-full">
                      Finalizar compra
                    </Button>
                  </span>
                  <div className="mt-3 flex items-center justify-center gap-6">
                    <Link
                      href="/carrito"
                      onClick={closeCart}
                      className="inline-flex min-h-11 items-center text-small font-semibold text-ink underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
                    >
                      Ir al carrito
                    </Link>
                    <button
                      type="button"
                      onClick={closeCart}
                      className="inline-flex min-h-11 items-center text-small text-muted underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
                    >
                      Seguir explorando
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
