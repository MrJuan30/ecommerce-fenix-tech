"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { toast } from "@/lib/toast";

/**
 * ContactForm — /contacto (paginas.md §5). RHF + zodResolver, Spanish
 * validation (verbatim messages), A14 micro-animations via ui primitives.
 * Phase 1 has no backend: a valid submit opens WhatsApp with the message
 * pre-filled and shows the success state.
 *
 * NOTE: commerce's FormField/ConsentCheckbox primitives do not exist in the
 * tree yet, so this form is self-contained on ui/Input, ui/Textarea and
 * ui/Checkbox (flagged to the lead per paginas.md header).
 */

const contactSchema = z.object({
  nombre: z.string().min(3, "Ingresa tu nombre completo"),
  email: z.string().email("Ingresa un correo válido"),
  telefono: z
    .string()
    .regex(/^[0-9+\s-]{7,15}$/, "Ingresa un teléfono válido (mínimo 7 dígitos)")
    .optional()
    .or(z.literal("")),
  mensaje: z
    .string()
    .min(10, "Cuéntanos un poco más (mínimo 10 caracteres)"),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Debes aceptar la política de tratamiento de datos",
    }),
  }),
});

type ContactValues = z.infer<typeof contactSchema>;

/** Check draw-on (A14 success): SVG stroke-dashoffset animation. */
function CheckDraw() {
  const reducedMotion = useReducedMotion();
  return (
    <span className="flex size-16 items-center justify-center rounded-full bg-success/10">
      <svg
        viewBox="0 0 24 24"
        className="size-8 text-success"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="M4 12.5l5 5L20 6.5"
          initial={{ pathLength: reducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { nombre: "", email: "", telefono: "", mensaje: "" },
  });

  const onSubmit = (values: ContactValues) => {
    const telefono = values.telefono?.trim();
    const message = `Hola Fenix Tech, soy ${values.nombre}. ${values.mensaje} (Mi correo: ${values.email}${telefono ? `, teléfono: ${telefono}` : ""})`;
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    toast("Mensaje enviado. Te contactaremos pronto.");
    setSent(true);
  };

  const sendAnother = () => {
    reset();
    setSent(false);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-card bg-surface p-12 text-center">
        <CheckDraw />
        <h2 className="text-h3 text-ink">¡Mensaje listo!</h2>
        <p className="max-w-md text-body text-muted">
          Abrimos WhatsApp con tu mensaje. Si no se abrió, escríbenos al{" "}
          {BUSINESS.phoneDisplay}.
        </p>
        <Button variant="ghost" onClick={sendAnother}>
          Enviar otro mensaje
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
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
        label="Teléfono (opcional)"
        type="tel"
        autoComplete="tel"
        error={errors.telefono?.message}
        {...register("telefono")}
      />
      <Textarea
        label="Tu mensaje"
        rows={5}
        error={errors.mensaje?.message}
        {...register("mensaje")}
      />
      <Checkbox
        label={
          <>
            Acepto la{" "}
            <Link
              href="/legal/privacidad"
              className="font-semibold text-accent underline-offset-2 hover:underline"
            >
              política de tratamiento de datos personales
            </Link>{" "}
            de Fenix Tech (Ley 1581 de 2012).
          </>
        }
        error={errors.consent?.message}
        {...register("consent")}
      />
      <div>
        <Button type="submit" size="lg" loading={isSubmitting}>
          Enviar mensaje
        </Button>
      </div>
    </form>
  );
}
