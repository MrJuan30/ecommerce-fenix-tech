import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BootLoader } from "@/components/home/BootLoader";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { Toaster } from "@/components/ui/Toaster";
import { BUSINESS } from "@/lib/constants";
import "./globals.css";

// Sora 300–800 with CSS variable — design.md §1.2
const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const metadataBase = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fenixtech.com.co",
);

// Global metadata defaults — design.md §5
export const metadata: Metadata = {
  metadataBase,
  title: {
    template: "%s · Fenix Tech",
    default: "Fenix Tech — PC Gaming y tecnología en Bogotá",
  },
  description:
    "Tu tienda tecnológica ideal para accesorios, periféricos, computadores gamer, redes y tecnología. Envíos a toda Colombia desde Bogotá.",
  openGraph: {
    siteName: BUSINESS.name,
    locale: "es_CO",
    type: "website",
    images: [{ url: "/brand/og-default.jpg", width: 1200, height: 630 }],
  },
};

/** LocalBusiness JSON-LD — design.md §4/§5. */
function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description: BUSINESS.tagline,
    url: metadataBase.toString(),
    telephone: `+${BUSINESS.whatsapp}`,
    email: BUSINESS.email,
    image: new URL("/brand/og-default.jpg", metadataBase).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ak 15 #78-33",
      addressLocality: "Bogotá",
      addressRegion: "Chapinero",
      addressCountry: "CO",
    },
    openingHours: "Mo-Sa 09:00-19:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating,
      reviewCount: BUSINESS.reviewsCount,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={sora.variable}>
      <body className="min-h-screen bg-bg font-sans text-ink">
        {/* Skip link — first focusable element (design.md §4) */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
        >
          Saltar al contenido
        </a>
        <SmoothScrollProvider>
          <AnnouncementBar />
          <Navbar />
          <main id="contenido">{children}</main>
          <Footer />
          <CartDrawer />
          <BootLoader />
          <Toaster />
        </SmoothScrollProvider>
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
