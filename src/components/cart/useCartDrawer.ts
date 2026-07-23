"use client";

import { useCartStore } from "@/lib/cart/store";

/**
 * Cart drawer UI hook — carrito-checkout.md PART 0 contract.
 *
 * Thin adapter over the cart store's drawer UI state (orchestrator addendum:
 * `isCartOpen` / `openCart` / `closeCart` in `lib/cart/store.ts`). Exposed so
 * any chrome component (e.g. the scaffold Navbar `CartButton`) can open the
 * drawer without touching cart item logic:
 *
 *   const { open, openDrawer, closeDrawer } = useCartDrawer();
 */
export function useCartDrawer(): {
  open: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
} {
  const open = useCartStore((state) => state.isCartOpen);
  const openDrawer = useCartStore((state) => state.openCart);
  const closeDrawer = useCartStore((state) => state.closeCart);
  return { open, openDrawer, closeDrawer };
}
