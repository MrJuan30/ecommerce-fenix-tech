import type { Order } from "@/lib/payments/types";

/**
 * External services seam — future ERP / shipping / CRM integrations.
 * Null adapters are safe no-ops so the site runs fully today; swap them for
 * real implementations without touching consumers.
 */

export interface InventoryService {
  /** Live stock check for a product slug. */
  checkStock(slug: string): Promise<number>;
  /** Reserve units while a checkout is in progress. */
  reserveStock(slug: string, qty: number): Promise<void>;
}

export interface ShippingQuote {
  carrier: string;
  service: string;
  price: number; // COP integer
  estimatedDays: string;
}

export interface ShippingService {
  /** Quote shipping to a Colombian city. */
  quote(input: { ciudad: string; weightKg?: number }): Promise<ShippingQuote[]>;
  /** Create a shipment once an order is paid/confirmed. */
  createShipment(order: Order): Promise<{ trackingId: string }>;
}

export interface CrmService {
  /** Upsert a customer by email. */
  upsertCustomer(customer: Order["customer"]): Promise<void>;
  /** Push an order event into the CRM. */
  trackOrder(order: Order, event: string): Promise<void>;
}

/**
 * Null adapters — TODO: replace with real ERP / carrier / CRM clients.
 * They intentionally do nothing (and resolve sensible defaults) so callers
 * never need feature flags while integrations are absent.
 */
export const nullInventoryService: InventoryService = {
  // TODO(erp): wire to the store's inventory system.
  async checkStock() {
    return 0; // 0 = "no live data"; callers must fall back to content stock
  },
  async reserveStock() {
    // no-op
  },
};

export const nullShippingService: ShippingService = {
  // TODO(shipping): integrate Colombian carriers (Servientrega / Coordinadora / Interrapidísimo).
  async quote() {
    return [];
  },
  async createShipment() {
    throw new Error("Envíos automáticos no configurados todavía.");
  },
};

export const nullCrmService: CrmService = {
  // TODO(crm): integrate the client CRM / mailing platform.
  async upsertCustomer() {
    // no-op
  },
  async trackOrder() {
    // no-op
  },
};
