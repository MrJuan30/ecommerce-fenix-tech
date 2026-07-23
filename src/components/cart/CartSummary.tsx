"use client";

import { formatCOP } from "@/lib/formatters";
import { Button } from "@/components/ui/Button";
import { useCountUp } from "./useCountUp";

/**
 * CartSummary — summary card for /carrito (carrito-checkout.md PART 2).
 * Surface card, sticky on desktop; totals count up on quantity changes (A10).
 */
export function CartSummary({ subtotal }: { subtotal: number }) {
  const animatedSubtotal = useCountUp(subtotal);

  return (
    <aside
      aria-label="Resumen del carrito"
      className="h-fit rounded-card bg-surface p-8 lg:sticky lg:top-28"
    >
      <h2 className="text-h3 text-ink">Resumen</h2>

      <dl className="mt-6 space-y-4">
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
      </dl>

      <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-line pt-6">
        <span className="text-body font-semibold text-ink">Total estimado</span>
        <span className="text-h2 tabular-nums text-ink">
          {formatCOP(animatedSubtotal)}
        </span>
      </div>

      <Button href="/checkout" size="lg" className="mt-8 w-full">
        Ir a pagar
      </Button>
      <p className="mt-4 text-center text-small text-muted">
        Pagos en línea muy pronto: hoy confirmas tu pedido por WhatsApp.
      </p>
      <div className="mt-4 text-center">
        <Button href="/productos" variant="ghost">
          Seguir explorando
        </Button>
      </div>
    </aside>
  );
}
