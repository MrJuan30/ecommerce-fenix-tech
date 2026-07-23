import type { CartItem, CustomerData } from "@/types";

/**
 * Payment provider seam — architecture for future online payments.
 * Adapters are stubs today; the checkout currently hands off to WhatsApp.
 */

export type PaymentProviderId = "mercadopago" | "wompi" | "stripe" | "payu";

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerData;
  subtotal: number; // COP integer
  currency: "COP";
  createdAt: string; // ISO 8601
}

export interface CheckoutSession {
  id: string;
  provider: PaymentProviderId;
  orderId: string;
  redirectUrl?: string; // hosted checkout URL when the provider supports it
  expiresAt?: string; // ISO 8601
}

export type PaymentStatus = "approved" | "pending" | "rejected";

export interface PaymentEvent {
  provider: PaymentProviderId;
  type: string; // provider-specific event type
  orderId: string;
  status: PaymentStatus;
  transactionId?: string;
  /** Raw provider payload for auditing (typed per adapter). */
  raw?: unknown;
}

export interface PaymentProvider {
  id: PaymentProviderId;
  createCheckoutSession(order: Order): Promise<CheckoutSession>;
  verifyWebhook(request: Request): Promise<PaymentEvent>;
}
