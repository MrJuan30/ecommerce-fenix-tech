import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SuccessCheck } from "@/components/checkout/SuccessCheck";

// SEO — carrito-checkout.md PART 4 (utility page: noindex)
export const metadata: Metadata = {
  title: "¡Gracias por tu pedido!",
  description:
    "Recibimos tu pedido. Un asesor de Fenix Tech te contactará por WhatsApp para confirmar pago y envío.",
  robots: { index: false },
};

const INFO_ROWS = [
  { icon: Clock, text: `Horario de atención: ${BUSINESS.hours}` },
  {
    icon: MapPin,
    text: `${BUSINESS.address} · ${BUSINESS.location}`,
  },
  { icon: Phone, text: BUSINESS.phoneDisplay },
] as const;

/**
 * /gracias — order confirmation (carrito-checkout.md PART 4).
 * Reads nothing from the cart (it is cleared during the checkout handoff).
 */
export default function GraciasPage() {
  return (
    <Container className="py-24 lg:py-36">
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <SuccessCheck />
        <h1 className="mt-8 text-h1 text-ink">¡Gracias por tu pedido!</h1>
        <p className="mx-auto mt-4 max-w-xl text-body text-muted">
          Tu pedido quedó listo en WhatsApp. Si no se abrió la conversación,
          escríbenos directamente y un asesor confirma disponibilidad, pago y
          envío contigo.
        </p>

        <div className="mt-10 w-full rounded-card bg-surface p-8">
          <ul className="space-y-4 text-left">
            {INFO_ROWS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-bg">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                </span>
                <span className="text-small text-ink">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex w-full flex-col gap-4 sm:flex-row sm:justify-center">
          {/* External WhatsApp handoff — plain anchor with primary-button chrome (target _blank per spec) */}
          <a
            href={buildWhatsAppLink(
              "Hola Fenix Tech, acabo de hacer un pedido en la web.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-14 w-full select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-9 text-lg font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent-pressed active:scale-[0.98] active:duration-150 sm:w-auto"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 transition-transform duration-500 ease-expo group-hover:translate-x-[400%]"
            />
            Escribir por WhatsApp
          </a>
          <Button
            href="/"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            Volver al inicio
          </Button>
        </div>
        <div className="mt-6">
          <Button href="/productos" variant="ghost">
            Seguir explorando productos →
          </Button>
        </div>
      </Reveal>
    </Container>
  );
}
