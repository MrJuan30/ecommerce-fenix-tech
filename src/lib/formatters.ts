/**
 * Format a COP integer amount for display — design.md §7.6.
 * Output shape: "$ 4.299.000"
 */
export function formatCOP(n: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n);
}
