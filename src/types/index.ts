/**
 * Shared public types for all agents.
 */
export type { Product } from "@/lib/content/schema";
export type { CartItem } from "@/lib/cart/store";
export type {
  Order,
  CheckoutSession,
  PaymentEvent,
  PaymentProvider,
  PaymentProviderId,
  PaymentStatus,
} from "@/lib/payments/types";

/** Checkout customer data (Spanish field names — design copy contract). */
export interface CustomerData {
  nombre: string;
  email: string;
  telefono: string;
  ciudad: string;
  direccion: string;
  notas?: string;
  consent: boolean;
}
