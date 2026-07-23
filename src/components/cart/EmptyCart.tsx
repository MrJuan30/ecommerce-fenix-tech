import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * EmptyCart — shared empty state (carrito-checkout.md PART 1/2/3).
 * Drawer: compact centered block. Cart page: full-page block (`py-24`).
 * Checkout guard: `title="No tienes productos para comprar"` rendered as h2.
 * Pure presentational (no hooks) so it can render inside server or client views.
 */
export function EmptyCart({
  title = "Tu carrito está vacío",
  description = "Explora el catálogo y encuentra tu próximo upgrade.",
  titleAs: TitleTag = "h3",
  fullPage = false,
  className,
}: {
  title?: string;
  description?: string;
  titleAs?: "h2" | "h3";
  /** Full-page layout (py-24) for /carrito and the /checkout guard. */
  fullPage?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 text-center",
        fullPage ? "py-24" : "px-6 py-16",
        className,
      )}
    >
      <ShoppingBag
        className="size-14 text-muted"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <TitleTag className="text-h3 text-ink">{title}</TitleTag>
      <p className="max-w-sm text-body text-muted">{description}</p>
      <Button href="/productos" className="mt-2">
        Explorar productos
      </Button>
    </div>
  );
}
