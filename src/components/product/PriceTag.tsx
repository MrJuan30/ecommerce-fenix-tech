import { formatCOP } from "@/lib/formatters";
import { cn } from "@/lib/utils";

/**
 * PriceTag — contract §7.7. COP format ("$ 4.299.000"), strike-through
 * compareAtPrice, tabular-nums so prices never jitter (§1.2).
 */
export function PriceTag({
  price,
  compareAtPrice,
  size = "md",
  className,
}: {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  } as const;

  const hasDiscount = compareAtPrice !== undefined && compareAtPrice > price;

  return (
    <p className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold tabular-nums text-ink",
          sizes[size],
          hasDiscount && "text-accent",
        )}
      >
        {formatCOP(price)}
      </span>
      {hasDiscount && (
        <span
          className={cn(
            "tabular-nums text-muted line-through",
            size === "lg" ? "text-base" : "text-sm",
          )}
        >
          {formatCOP(compareAtPrice)}
        </span>
      )}
    </p>
  );
}
