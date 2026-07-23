import { mercadopagoProvider } from "./mercadopago";
import { payuProvider } from "./payu";
import { stripeProvider } from "./stripe";
import type { PaymentProvider, PaymentProviderId } from "./types";
import { wompiProvider } from "./wompi";

export * from "./types";

/** Registry of payment providers (all stubs until activated — see each adapter's TODO). */
const providers: Record<PaymentProviderId, PaymentProvider> = {
  mercadopago: mercadopagoProvider,
  wompi: wompiProvider,
  stripe: stripeProvider,
  payu: payuProvider,
};

export const PAYMENT_PROVIDER_IDS = Object.keys(
  providers,
) as PaymentProviderId[];

export function isPaymentProviderId(id: string): id is PaymentProviderId {
  return id in providers;
}

export function getPaymentProvider(id: PaymentProviderId): PaymentProvider {
  return providers[id];
}
