import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * EmptyState — catalogo-productos.md §3 (copy verbatim): SearchX icon,
 * "No encontramos productos con esos filtros" + "Limpiar filtros" CTA.
 */
export function EmptyState({
  onClear,
  className,
}: {
  onClear: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center py-24 text-center",
        className,
      )}
    >
      <SearchX className="size-12 text-muted" aria-hidden="true" />
      <h3 className="mt-6 text-h3 text-ink">
        No encontramos productos con esos filtros
      </h3>
      <p className="mt-3 max-w-md text-body text-muted">
        Prueba con otra búsqueda o quita algunos filtros para ver más opciones.
      </p>
      <Button variant="primary" size="md" onClick={onClear} className="mt-8">
        Limpiar filtros
      </Button>
    </div>
  );
}
