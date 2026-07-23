"use client";

import Image from "next/image";
import { useCartStore, type CartItem } from "@/lib/cart/store";
import { PriceTag } from "@/components/product/PriceTag";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { cn } from "@/lib/utils";

/**
 * CartLineItem — shared line composition for the drawer (`size="sm"`, 80px
 * image, small title) and the cart page (`size="lg"`, 112px image, body-size
 * title) — carrito-checkout.md PART 1/2.
 * Quantity 1..10; qty < 1 removes the item (store contract §7.5).
 */
export function CartLineItem({
  item,
  size = "sm",
  className,
}: {
  item: CartItem;
  size?: "sm" | "lg";
  className?: string;
}) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const large = size === "lg";

  return (
    <div className={cn("flex gap-4", large ? "py-6" : "py-5", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-xl bg-surface",
          large ? "size-28" : "size-20",
        )}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes={large ? "112px" : "80px"}
            className="object-cover"
          />
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p
          className={cn(
            "line-clamp-2 font-semibold text-ink",
            large ? "text-body" : "text-small",
          )}
        >
          {item.title}
        </p>
        <p className="text-small text-muted">{item.brand}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
          <QuantityStepper
            value={item.quantity}
            onChange={(qty) => setQuantity(item.id, qty)}
            min={1}
            max={10}
            className={large ? undefined : "h-9"}
          />
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            aria-label={`Eliminar ${item.title}`}
            className="min-h-11 text-small text-muted underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
          >
            Eliminar
          </button>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end">
        <PriceTag price={item.price * item.quantity} size="sm" />
        {item.quantity > 1 && (
          <p className="mt-1 text-small tabular-nums text-muted">
            ×{item.quantity}
          </p>
        )}
      </div>
    </div>
  );
}
