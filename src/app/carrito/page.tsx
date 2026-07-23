import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

// SEO — carrito-checkout.md PART 2 (utility page: noindex)
export const metadata: Metadata = {
  title: "Tu carrito",
  description:
    "Revisa los productos de tu carrito en Fenix Tech y finaliza tu compra con asesoría personalizada.",
  robots: { index: false },
};

export default function CarritoPage() {
  return <CartView />;
}
