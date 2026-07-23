import { CLOUDINARY_VIDEOS } from "./cloudinary";

/**
 * Business constants — design.md §7.1 (binding contract).
 * `content/settings.json` (content agent) mirrors BUSINESS so the client
 * can edit values via Decap CMS.
 */
export const BUSINESS = {
  name: "Fenix Tech",
  legalName: "Fenix Tec",
  whatsapp: "573157144620",
  phoneDisplay: "315 714 4620",
  address: "Ak 15 #78-33, Chapinero, Bogotá",
  location: "Centro Comercial Unilago",
  email: "ventas@fenixtech.com.co", // editable placeholder
  instagram: "https://instagram.com/fenixtec", // editable placeholder
  hours: "Lunes a Sábado: 9:00 a.m. – 7:00 p.m.",
  rating: 4.3,
  reviewsCount: 24,
  tagline:
    "Tu tienda tecnológica ideal para accesorios, periféricos, computadores gamer, redes y tecnología.",
} as const;

/** Announcement marquee items — design.md §7.1 (A2). */
export const ANNOUNCEMENT_ITEMS = [
  "Envíos a toda Colombia",
  "Garantía en todos los productos",
  "Ensamble profesional",
  "Componentes 100% originales",
  "Todos los medios de pago",
  "Atención personalizada",
] as const;

/** Primary navigation — design.md §5. */
export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "PC Gamer", href: "/pc-gamer" },
  { label: "Componentes", href: "/componentes" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

/** Cloudinary video URLs — alias of CLOUDINARY_VIDEOS (design.md §7.2). */
export const VIDEOS = CLOUDINARY_VIDEOS;

/** Spanish display labels for product categories (PDF catalog, breadcrumbs). */
export const CATEGORY_LABELS = {
  "tarjetas-graficas": "Tarjetas gráficas",
  "pc-gamer": "PC Gamer",
  procesadores: "Procesadores",
  "memoria-ram": "Memoria RAM",
  almacenamiento: "Almacenamiento",
  monitores: "Monitores",
} as const;

export type CategorySlug = keyof typeof CATEGORY_LABELS;

/** Google Maps embed for the physical store (no API key required). */
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Centro+Comercial+Unilago,+Bogot%C3%A1&output=embed";
