import type {
  CheckoutSession,
  Order,
  PaymentEvent,
  PaymentProvider,
} from "./types";

/**
 * PayU Latam adapter — STUB (not configured).
 *
 * TODO(activation):
 * 1. Set PAYU_API_KEY / PAYU_MERCHANT_ID / PAYU_ACCOUNT_ID.
 * 2. Implement createCheckoutSession building a signed PayU form redirect (MD5/SHA signature).
 * 3. Implement verifyWebhook validating the confirmation signature.
 * 4. Flip the provider on in `payments/index.ts` and the checkout UI.
 */
export const payuProvider: PaymentProvider = {
  id: "payu",
  async createCheckoutSession(_order: Order): Promise<CheckoutSession> {
    throw new Error("PayU no está configurado todavía.");
  },
  async verifyWebhook(_request: Request): Promise<PaymentEvent> {
    throw new Error("PayU no está configurado todavía.");
  },
};
