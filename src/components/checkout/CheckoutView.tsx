"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCartCount, useCartStore, useCartSubtotal } from "@/lib/cart/store";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { formatCOP } from "@/lib/formatters";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { Accordion } from "@/components/ui/Accordion";
import { EmptyCart } from "@/components/cart/EmptyCart";
import {
  checkoutSchema,
  type CheckoutFormValues,
} from "@/components/forms/validation";
import { CheckoutForm } from "./CheckoutForm";
import { OrderSummary, WhatsAppSubmitButton } from "./OrderSummary";

/** Minimum visible time for the "Abriendo WhatsApp…" loading state (§3.4). */
const SUBMIT_MIN_MS = 800;

/**
 * CheckoutView — client view for /checkout (carrito-checkout.md PART 3).
 * Guard: empty cart (after hydration) → EmptyCart variant, never the form.
 * Two columns on desktop (form | OrderSummary); mobile stacks the summary
 * first inside a collapsed accordion, then the form. On valid submit: build
 * the WhatsApp order message (§4.3 template via lib/whatsapp), open it in a
 * new tab, push /gracias, then clear the cart (gracias reads nothing).
 */
export function CheckoutView() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const count = useCartCount();
  const subtotal = useCartSubtotal();
  const [hydrated, setHydrated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onSubmit",
  });

  useEffect(() => setHydrated(true), []);

  const onValid = async (data: CheckoutFormValues) => {
    if (items.length === 0) return;
    setIsSubmitting(true);
    // 800ms minimum loading state "Abriendo WhatsApp…" (§3.4)
    await new Promise((resolve) => setTimeout(resolve, SUBMIT_MIN_MS));
    const message = buildOrderMessage(items, data);
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    router.push("/gracias");
    clear();
  };

  return (
    <Container className="pt-16 pb-24">
      <header className="max-w-2xl">
        <p className="text-eyebrow text-muted">CHECKOUT</p>
        <h1 className="mt-2 text-h1 text-ink">Finalizar compra</h1>
        <p className="mt-3 text-body text-muted">
          Déjanos tus datos: un asesor confirma disponibilidad, envío y pago
          contigo por WhatsApp.
        </p>
      </header>

      {!hydrated ? (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-5">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyCart
          fullPage
          titleAs="h2"
          title="No tienes productos para comprar"
        />
      ) : (
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onValid)}
            noValidate
            className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]"
          >
            {/* Mobile: collapsible summary first (closed by default) */}
            <div className="lg:hidden">
              <Accordion
                items={[
                  {
                    title: `Resumen del pedido (${count} ${count === 1 ? "producto" : "productos"}) — ${formatCOP(subtotal)}`,
                    content: (
                      <OrderSummary
                        items={items}
                        subtotal={subtotal}
                        showCta={false}
                        card={false}
                      />
                    ),
                  },
                ]}
              />
            </div>

            <div>
              <CheckoutForm />
              {/* Mobile CTA lives after the form (summary accordion has none) */}
              <div className="lg:hidden">
                <WhatsAppSubmitButton
                  isSubmitting={isSubmitting}
                  disabled={items.length === 0}
                />
              </div>
            </div>

            <aside className="hidden lg:block">
              <OrderSummary
                items={items}
                subtotal={subtotal}
                isSubmitting={isSubmitting}
                className="sticky top-28"
              />
            </aside>
          </form>
        </FormProvider>
      )}
    </Container>
  );
}
