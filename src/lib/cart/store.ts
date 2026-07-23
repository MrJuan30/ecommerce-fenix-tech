"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/content/schema";

/**
 * Cart store — design.md §7.5 (binding contract) + orchestrator addendum
 * (cart-drawer UI state: isCartOpen / openCart / closeCart).
 * Persisted under key "fenix-cart"; only `items` is persisted.
 */

export type CartItem = {
  id: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  brand: string;
  quantity: number;
};

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: Product, qty?: number) => void; // default qty = 1; merges by product slug
  removeItem: (id: string) => void;
  setQuantity: (id: string, qty: number) => void; // qty < 1 removes the item
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isCartOpen: false,

      addItem: (product, qty = 1) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.slug === product.slug,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.slug === product.slug
                  ? { ...item, quantity: item.quantity + qty }
                  : item,
              ),
            };
          }
          const newItem: CartItem = {
            id: product.slug,
            slug: product.slug,
            title: product.title,
            price: product.price,
            image: product.images[0] ?? "",
            brand: product.brand,
            quantity: qty,
          };
          return { items: [...state.items, newItem] };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      setQuantity: (id, qty) =>
        set((state) => {
          if (qty < 1) {
            return { items: state.items.filter((item) => item.id !== id) };
          }
          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: qty } : item,
            ),
          };
        }),

      clear: () => set({ items: [] }),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
    }),
    {
      name: "fenix-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

/** Total item count across the cart. */
export function useCartCount(): number {
  return useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
}

/** Cart subtotal in COP (integer). */
export function useCartSubtotal(): number {
  return useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
}
