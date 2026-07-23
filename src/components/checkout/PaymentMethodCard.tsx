import { Lock } from "lucide-react";

/**
 * PaymentMethodCard — disabled "Próximamente" provider card
 * (carrito-checkout.md §3.2). Pure presentational.
 */
export function PaymentMethodCard({
  name,
  descriptor,
}: {
  name: string;
  descriptor: string;
}) {
  return (
    <div
      aria-disabled="true"
      className="relative cursor-not-allowed rounded-card border border-line bg-bg p-6 opacity-60"
    >
      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-pressed">
        <Lock className="size-3" aria-hidden="true" />
        Próximamente
      </span>
      <p className="pr-24 text-body font-bold text-ink">{name}</p>
      <p className="mt-1 text-small text-muted">{descriptor}</p>
    </div>
  );
}

/** The four providers, all disabled per §3.2. */
export const PAYMENT_METHODS = [
  { name: "Mercado Pago", descriptor: "Tarjetas, PSE y billetera" },
  { name: "Wompi", descriptor: "Tarjetas y Nequi" },
  { name: "Stripe", descriptor: "Tarjetas internacionales" },
  { name: "PayU", descriptor: "Pagos locales en Colombia" },
] as const;
