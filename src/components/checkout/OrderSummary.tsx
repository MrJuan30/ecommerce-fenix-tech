"use client";

import Image from "next/image";
import { Loader2 } from "lucide-react";
import type { CartItem } from "@/lib/cart/store";
import { formatCOP } from "@/lib/formatters";
import { Button } from "@/components/ui/Button";
import { useCountUp } from "@/components/cart/useCountUp";
import { cn } from "@/lib/utils";

/**
 * OrderSummary — checkout right column (carrito-checkout.md §3.3).
 * Mini item rows → divider → Subtotal / Envío / Total estimado → active CTA
 * `Confirmar pedido por WhatsApp` (submit button of the surrounding form).
 * Totals count up on quantity changes (A10).
 */
export function OrderSummary({
  items,
  subtotal,
  showCta = true,
  isSubmitting = false,
  card = true,
  className,
}: {
  items: CartItem[];
  subtotal: number;
  /** Render the active CTA (false inside the mobile accordion). */
  showCta?: boolean;
  isSubmitting?: boolean;
  /** Surface card chrome (false inside the mobile accordion). */
  card?: boolean;
  className?: string;
}) {
  const animatedSubtotal = useCountUp(subtotal);

  return (
    <div
      aria-label="Resumen del pedido"
      className={cn(card && "rounded-card bg-surface p-8", className)}
    >
      {card && <h2 className="text-h3 text-ink">Resumen del pedido</h2>}

      <ul className={cn("space-y-4", card && "mt-6")}>
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-bg">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-small font-semibold text-ink">
                {item.title}
              </p>
              <p className="text-small tabular-nums text-muted">
                ×{item.quantity}
              </p>
            </div>
            <p className="shrink-0 text-small font-semibold tabular-nums text-ink">
              {formatCOP(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <dl className="mt-6 space-y-4 border-t border-line pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-body text-muted">Subtotal</dt>
          <dd className="text-body font-semibold tabular-nums text-ink">
            {formatCOP(animatedSubtotal)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-body text-muted">Envío</dt>
          <dd className="text-small text-muted">
            Se calcula al confirmar tu pedido
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <dt className="text-body font-semibold text-ink">Total estimado</dt>
          <dd className="text-h2 tabular-nums text-ink">
            {formatCOP(animatedSubtotal)}
          </dd>
        </div>
      </dl>

      {showCta && (
        <WhatsAppSubmitButton
          isSubmitting={isSubmitting}
          disabled={items.length === 0}
        />
      )}
    </div>
  );
}

/**
 * Active CTA — carrito-checkout.md §3.3/§3.4. Submit button of the
 * surrounding checkout form; loading state `Abriendo WhatsApp…` (800ms min),
 * disabled while the cart is empty.
 */
export function WhatsAppSubmitButton({
  isSubmitting = false,
  disabled = false,
  className,
}: {
  isSubmitting?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <>
      <Button
        type="submit"
        size="lg"
        disabled={disabled || isSubmitting}
        className={cn("mt-8 w-full", className)}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Abriendo WhatsApp…
          </>
        ) : (
          "Confirmar pedido por WhatsApp"
        )}
      </Button>
      <p className="mt-4 text-center text-small text-muted">
        Al confirmar, se abrirá WhatsApp con tu pedido listo para enviar.
      </p>
    </>
  );
}
