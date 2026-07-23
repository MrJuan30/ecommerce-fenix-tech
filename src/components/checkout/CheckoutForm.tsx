"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ConsentCheckbox } from "@/components/forms/ConsentCheckbox";
import type { CheckoutFormValues } from "@/components/forms/validation";
import { PAYMENT_METHODS, PaymentMethodCard } from "./PaymentMethodCard";
import { cn } from "@/lib/utils";

/**
 * CheckoutForm — left column of /checkout (carrito-checkout.md §3.1 + §3.2).
 * React Hook Form context (provided by CheckoutView) + ui/Input/Textarea with
 * A14 floating labels, accent focus rings and error shake. All validation
 * messages come from `forms/validation.ts` (verbatim Spanish).
 */
export function CheckoutForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  return (
    <div className="space-y-10">
      <section aria-label="Tus datos" className="space-y-5">
        <Input
          label="Nombre completo"
          autoComplete="name"
          error={errors.nombre?.message}
          {...register("nombre")}
        />
        <Input
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Teléfono"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          error={errors.telefono?.message}
          {...register("telefono")}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Ciudad"
            autoComplete="address-level2"
            error={errors.ciudad?.message}
            {...register("ciudad")}
          />
          <Input
            label="Dirección"
            autoComplete="street-address"
            error={errors.direccion?.message}
            {...register("direccion")}
          />
        </div>
        <Textarea
          label="Notas (opcional)"
          placeholder="¿Algo que debamos saber? Torre, referencia, horario…"
          error={errors.notas?.message}
          {...register("notas")}
        />
        <div
          className={cn(
            errors.consent && "motion-safe:animate-input-shake",
          )}
        >
          <ConsentCheckbox
            error={errors.consent?.message}
            {...register("consent")}
          />
        </div>
      </section>

      <section aria-label="Método de pago">
        <h2 className="text-h3 text-ink">Método de pago</h2>
        <p className="mt-2 text-small text-muted">
          Estamos habilitando pagos en línea. Mientras tanto, confirmas tu
          pedido por WhatsApp y eliges cómo pagar con tu asesor.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PAYMENT_METHODS.map((method) => (
            <PaymentMethodCard
              key={method.name}
              name={method.name}
              descriptor={method.descriptor}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
