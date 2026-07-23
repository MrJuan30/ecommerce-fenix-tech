import { z } from "zod";

/**
 * Checkout validation — carrito-checkout.md §3.1 (messages verbatim, Spanish).
 */
export const checkoutSchema = z.object({
  nombre: z.string().min(3, "Ingresa tu nombre completo"),
  email: z.string().email("Ingresa un correo válido"),
  telefono: z
    .string()
    .regex(/^[0-9+\s-]{7,15}$/, "Ingresa un teléfono válido (mínimo 7 dígitos)"),
  ciudad: z.string().min(2, "Ingresa tu ciudad"),
  direccion: z.string().min(6, "Ingresa tu dirección"),
  notas: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Debes aceptar la política de tratamiento de datos",
    }),
  }),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
