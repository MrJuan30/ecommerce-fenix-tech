import { Instagram, MapPin, MessageCircle, Star } from "lucide-react";
import { Logo } from "@/components/media/Logo";
import { BUSINESS, MAPS_EMBED_URL } from "@/lib/constants";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Footer — design.md §5: `surface` bg + dark bookend bar.
 * 4 → 2 → 1 columns; map full-width on mobile (§3).
 * Bottom bar: legal line + links to /legal/privacidad and /legal/terminos.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const tiendaLinks = [
    { label: "Productos", href: "/productos" },
    { label: "PC Gamer", href: "/pc-gamer" },
    { label: "Componentes", href: "/componentes" },
    { label: "Arma tu PC", href: "/arma-tu-pc" },
    { label: "Catálogo completo", href: "/catalogo" },
  ];

  const ayudaLinks = [
    { label: "Contacto", href: "/contacto" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "Política de privacidad", href: "/legal/privacidad" },
    { label: "Términos y condiciones", href: "/legal/terminos" },
  ];

  return (
    <footer>
      <div className="bg-surface">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
          {/* Col 1 — brand */}
          <div>
            <Logo size="lg" href={null} />
            <p className="mt-4 text-small text-muted">{BUSINESS.tagline}</p>
            <p className="mt-3 flex items-center gap-1.5 text-small font-medium text-ink">
              <Star
                className="size-4 fill-accent text-accent"
                aria-hidden="true"
              />
              4,3 ★ en Google · 24 reseñas
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Fenix Tech"
                className="flex size-11 items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors duration-300 hover:bg-accent-soft"
              >
                <Instagram className="size-5" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppLink(
                  "Hola Fenix Tech, quiero más información.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Fenix Tech"
                className="flex size-11 items-center justify-center rounded-full border border-line bg-bg text-ink transition-all duration-300 hover:bg-accent-soft hover:shadow-accent-glow"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2 — Tienda */}
          <nav aria-label="Tienda">
            <h3 className="text-eyebrow">Tienda</h3>
            <ul className="mt-4 space-y-1">
              {tiendaLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-small text-muted transition-colors duration-150 hover:text-ink sm:min-h-0 sm:py-1.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 — Ayuda + Visítanos contact details */}
          <div>
            <h3 className="text-eyebrow">Visítanos</h3>
            <ul className="mt-4 space-y-3 text-small text-muted">
              <li>{BUSINESS.address}</li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden="true" />
                {BUSINESS.location}
              </li>
              <li>{BUSINESS.hours}</li>
              <li>
                <a
                  href={`tel:+${BUSINESS.whatsapp}`}
                  className="transition-colors duration-150 hover:text-ink"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="transition-colors duration-150 hover:text-ink"
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
            <a
              href={buildWhatsAppLink("Hola Fenix Tech, quiero más información.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-pressed hover:shadow-accent-glow"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Escríbenos por WhatsApp
            </a>
          </div>

          {/* Col 4 — map */}
          <div>
            <h3 className="text-eyebrow">Encuéntranos</h3>
            <div className="mt-4 overflow-hidden rounded-media border border-line">
              <iframe
                src={MAPS_EMBED_URL}
                title="Mapa: Centro Comercial Unilago, Bogotá"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full border-0"
                allowFullScreen
              />
            </div>
            <nav aria-label="Ayuda" className="mt-6">
              <ul className="space-y-1">
                {ayudaLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-small text-muted transition-colors duration-150 hover:text-ink sm:min-h-0 sm:py-1.5"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Dark bookend — design.md §5 */}
      <div className="bg-dark">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-white/60 sm:flex-row md:px-8 sm:text-left">
          <p>© {year} Fenix Tec. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/legal/privacidad"
              className="transition-colors duration-150 hover:text-white"
            >
              Privacidad
            </a>
            <a
              href="/legal/terminos"
              className="transition-colors duration-150 hover:text-white"
            >
              Términos
            </a>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <p>Hecho con precisión en Bogotá</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
