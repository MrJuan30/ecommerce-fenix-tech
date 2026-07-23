import type {
  CheckoutSession,
  Order,
  PaymentEvent,
  PaymentProvider,
} from "./types";

/**
 * Wompi (Bancolombia) adapter — STUB (not configured).
 *
 * TODO(activation):
 * 1. Set WOMPI_PUBLIC_KEY / WOMPI_PRIVATE_KEY / WOMPI_EVENTS_SECRET.
 * 2. Implement createCheckoutSession generating a payment link or widget signature (SHA-256 integrity).
 * 3. Implement verifyWebhook validating the events checksum.
 * 4. Flip the provider on in `payments/index.ts` and the checkout UI.
 */
export const wompiProvider: PaymentProvider = {
  id: "wompi",
  async createCheckoutSession(_order: Order): Promise<CheckoutSession> {
    throw new Error("Wompi no está configurado todavía.");
  },
  async verifyWebhook(_request: Request): Promise<PaymentEvent> {
    throw new Error("Wompi no está configurado todavía.");
  },
};
