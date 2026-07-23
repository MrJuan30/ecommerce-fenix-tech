import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";

// SEO — carrito-checkout.md PART 3 (utility page: noindex)
export const metadata: Metadata = {
  title: "Finalizar compra",
  description:
    "Completa tus datos y confirma tu pedido por WhatsApp. Un asesor de Fenix Tech te acompaña hasta la entrega.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
