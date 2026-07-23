import type { Metadata } from "next";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/pages/ContactForm";
import { BUSINESS, MAPS_EMBED_URL } from "@/lib/constants";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contacto — Habla con Fenix Tech",
  description:
    "Escríbenos por WhatsApp, visítanos en Unilago Bogotá o déjanos un mensaje. Respondemos el mismo día en horario de atención.",
};

export default function ContactoPage() {
  return (
    <>
      <Container className="pb-24 pt-16">
        <div className="grid gap-16 lg:grid-cols-[1fr_420px]">
          {/* Channels card first on mobile (design.md §3 contact split). */}
          <Reveal className="order-first lg:order-last">
            <aside className="flex flex-col gap-6 rounded-card bg-surface p-8 lg:sticky lg:top-28">
              <h2 className="text-h3 text-ink">Canales directos</h2>
              <a
                href={buildWhatsAppLink(
                  "Hola Fenix Tech, quiero más información.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-12 w-full select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent-pressed active:scale-[0.98] active:duration-150"
              >
                Escríbenos por WhatsApp
              </a>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3 text-small text-ink">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    {BUSINESS.address} — {BUSINESS.location}
                  </span>
                </li>
                <li className="flex items-start gap-3 text-small text-ink">
                  <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{BUSINESS.hours}</span>
                </li>
                <li className="flex items-start gap-3 text-small text-ink">
                  <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <a
                    href={`tel:+57${BUSINESS.whatsapp.slice(2)}`}
                    className="transition-colors duration-150 hover:text-accent"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-small text-ink">
                  <Mail className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="transition-colors duration-150 hover:text-accent"
                  >
                    {BUSINESS.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-small text-ink">
                  <Instagram className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <a
                    href={BUSINESS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-accent"
                  >
                    @fenixtec
                  </a>
                </li>
              </ul>
            </aside>
          </Reveal>

          {/* Form */}
          <Reveal>
            <div>
              <p className="text-eyebrow">CONTACTO</p>
              <h1 className="text-h1 mt-3 text-ink">
                Hablemos de tu próximo PC
              </h1>
              <p className="mt-4 text-body text-muted">
                Déjanos tu mensaje y te respondemos el mismo día en horario de
                atención.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map — full width below */}
        <Reveal className="pt-16">
          <h2 className="text-h3 text-ink">Visítanos</h2>
          <div className="mt-6 overflow-hidden rounded-media bg-surface">
            <iframe
              src={MAPS_EMBED_URL}
              title="Mapa Fenix Tech"
              loading="lazy"
              className="h-[420px] w-full border-0"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </Container>
    </>
  );
}
