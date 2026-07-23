import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Contact Split — home.md §7. Final section before the footer.
 * Two cards (stack on mobile, WhatsApp first): LEFT dark WhatsApp card with
 * accent CTA (prefilled Spanish message), RIGHT surface card linking to the
 * full catalog. A6 reveal with 120ms stagger.
 */

const WHATSAPP_MESSAGE = "Hola Fenix Tech, quiero asesoría para armar mi PC.";

export function ContactSplit() {
  return (
    <section
      aria-labelledby="contacto-home"
      className="bg-bg py-24 lg:py-36"
    >
      <h2 id="contacto-home" className="sr-only">
        Contacto y catálogo
      </h2>
      <div className="mx-auto grid max-w-site grid-cols-1 gap-8 px-5 md:px-8 lg:grid-cols-2">
        {/* Left — WhatsApp (the single dark card allowed outside footer/media) */}
        <Reveal className="h-full">
          <article className="flex min-h-[420px] h-full flex-col justify-between gap-10 rounded-card bg-dark p-10 lg:p-14">
            <div>
              <p className="text-eyebrow text-white/60">ASESORÍA INMEDIATA</p>
              <h3 className="text-h2 mt-3 text-white">Habla con un asesor</h3>
              <p className="text-body mt-4 text-white/70">
                Cuéntanos qué juegas, qué haces y cuánto quieres invertir. Te
                respondemos con una recomendación concreta, hoy mismo.
              </p>
            </div>
            <div>
              <a
                href={buildWhatsAppLink(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-14 select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-9 text-lg font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent-pressed active:scale-[0.98] active:duration-150 max-sm:w-full"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 transition-transform duration-500 ease-expo group-hover:translate-x-[400%]"
                />
                <MessageCircle className="size-5" aria-hidden="true" />
                Habla con un asesor
              </a>
              <p className="text-small mt-4 text-white/50">
                Lunes a Sábado: 9:00 a.m. – 7:00 p.m.
              </p>
            </div>
          </article>
        </Reveal>

        {/* Right — full catalog */}
        <Reveal delay={0.12} className="h-full">
          <article className="flex min-h-[420px] h-full flex-col justify-between gap-10 rounded-card border border-line bg-surface p-10 lg:p-14">
            <div>
              <p className="text-eyebrow text-muted">TODO EL INVENTARIO</p>
              <h3 className="text-h2 mt-3 text-ink">
                Explora el catálogo completo
              </h3>
              <p className="text-body mt-4 text-muted">
                Cada producto, cada categoría y cada precio en un solo lugar.
                Descárgalo en PDF o navega la colección completa.
              </p>
            </div>
            <div>
              <Link
                href="/catalogo"
                className="inline-flex h-14 select-none items-center justify-center gap-2 rounded-full border border-ink bg-transparent px-9 text-lg font-semibold text-ink transition-all duration-300 ease-expo hover:bg-ink hover:text-white active:scale-[0.98] active:duration-150 max-sm:w-full"
              >
                Ver catálogo completo
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
