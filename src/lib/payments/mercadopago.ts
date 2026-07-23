import type {
  CheckoutSession,
  Order,
  PaymentEvent,
  PaymentProvider,
} from "./types";

/**
 * Mercado Pago adapter — STUB (not configured).
 *
 * TODO(activation):
 * 1. Install the official SDK (`mercadopago`) and set MP_ACCESS_TOKEN / MP_WEBHOOK_SECRET.
 * 2. Implement createCheckoutSession with a Preference (items in COP, back_urls to /gracias).
 * 3. Implement verifyWebhook validating the x-signature header.
 * 4. Flip the provider on in `payments/index.ts` and the checkout UI.
 */
export const mercadopagoProvider: PaymentProvider = {
  id: "mercadopago",
  async createCheckoutSession(_order: Order): Promise<CheckoutSession> {
    throw new Error("Mercado Pago no está configurado todavía.");
  },
  async verifyWebhook(_request: Request): Promise<PaymentEvent> {
    throw new Error("Mercado Pago no está configurado todavía.");
  },
};
