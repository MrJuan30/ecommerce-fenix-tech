import { BUSINESS } from "./constants";
import { formatCOP } from "./formatters";
import type { CartItem, CustomerData } from "@/types";

/** Build a wa.me deep link with a pre-filled message — design.md §7.6. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Spanish order summary message — exact template per carrito-checkout.md §4.3.
 * Consumed by the checkout flow; do not change the shape without updating that spec.
 */
export function buildOrderMessage(
  cartItems: CartItem[],
  customerData: CustomerData,
): string {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const lines = cartItems
    .map(
      (item) =>
        `• ${item.quantity}× ${item.title} — ${formatCOP(item.price * item.quantity)}`,
    )
    .join("\n");

  return [
    "Hola Fenix Tech, quiero confirmar mi pedido:",
    "",
    lines,
    "",
    `Subtotal: ${formatCOP(subtotal)}`,
    "",
    "Mis datos:",
    `Nombre: ${customerData.nombre}`,
    `Correo: ${customerData.email}`,
    `Teléfono: ${customerData.telefono}`,
    `Ciudad: ${customerData.ciudad}`,
    `Dirección: ${customerData.direccion}`,
    `Notas: ${customerData.notas ?? "—"}`,
    "",
    "Quedo atento(a) para coordinar pago y envío. ¡Gracias!",
  ].join("\n");
}
