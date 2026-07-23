import type {
  CheckoutSession,
  Order,
  PaymentEvent,
  PaymentProvider,
} from "./types";

/**
 * Stripe adapter — STUB (not configured).
 *
 * TODO(activation):
 * 1. Install `stripe` and set STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET.
 * 2. Implement createCheckoutSession with a Checkout Session (COP line items).
 * 3. Implement verifyWebhook using stripe.webhooks.constructEvent.
 * 4. Flip the provider on in `payments/index.ts` and the checkout UI.
 */
export const stripeProvider: PaymentProvider = {
  id: "stripe",
  async createCheckoutSession(_order: Order): Promise<CheckoutSession> {
    throw new Error("Stripe no está configurado todavía.");
  },
  async verifyWebhook(_request: Request): Promise<PaymentEvent> {
    throw new Error("Stripe no está configurado todavía.");
  },
};
