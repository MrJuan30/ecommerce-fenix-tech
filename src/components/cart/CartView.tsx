"use client";

import { useEffect, useState } from "react";
import { useCartCount, useCartStore, useCartSubtotal } from "@/lib/cart/store";
import { toast } from "@/lib/toast";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { CartLineItem } from "./CartLineItem";
import { CartSummary } from "./CartSummary";
import { EmptyCart } from "./EmptyCart";

/**
 * CartView — client view for /carrito (carrito-checkout.md PART 2).
 * Renders a skeleton until zustand rehydrates (persisted client state) to
 * avoid hydration mismatch.
 */
export function CartView() {
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const count = useCartCount();
  const subtotal = useCartSubtotal();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  const onClear = () => {
    clear();
    toast("Carrito vaciado");
  };

  return (
    <Container className="pt-16 pb-24">
      <header>
        <p className="text-eyebrow text-muted">CARRITO</p>
        <h1 className="mt-2 text-h1 text-ink">Tu carrito</h1>
        <p className="mt-2 text-small text-muted">
          {hydrated ? `${count} ${count === 1 ? "producto" : "productos"}` : " "}
        </p>
      </header>

      {!hydrated ? (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
          <Skeleton className="h-80 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyCart fullPage />
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          <section aria-label="Productos en tu carrito">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClear}
                className="inline-flex min-h-11 items-center text-small text-muted underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
              >
                Vaciar carrito
              </button>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.id}>
                  <CartLineItem item={item} size="lg" />
                </li>
              ))}
            </ul>
          </section>
          <CartSummary subtotal={subtotal} />
        </div>
      )}
    </Container>
  );
}
