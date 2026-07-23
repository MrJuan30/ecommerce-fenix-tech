import { cn } from "@/lib/utils";

/**
 * StockBadge — contract §7.7 (exact thresholds):
 *   stock > 5 → "En stock"         (surface bg, ink text, green dot #1E7B44)
 *   1–5       → "Últimas unidades" (accent-soft bg, accent-pressed text)
 *   0         → "Agotado"          (surface bg, muted text; disables AddToCartButton)
 */
export function StockBadge({
  stock,
  className,
}: {
  stock: number;
  className?: string;
}) {
  if (stock > 5) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink",
          className,
        )}
      >
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        En stock
      </span>
    );
  }

  if (stock >= 1) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-pressed",
          className,
        )}
      >
        Últimas unidades
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted",
        className,
      )}
    >
      Agotado
    </span>
  );
}
