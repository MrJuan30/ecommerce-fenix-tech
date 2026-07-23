import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { PriceTag } from "@/components/product/PriceTag";
import { getAllProducts } from "@/lib/content/products";
import type { Product } from "@/lib/content/schema";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "PC Gamer armadas por expertos — Inicial, Avanzado y Extremo",
  description:
    "Computadores gamer ensamblados, probados y garantizados en Bogotá. Tres rangos: Inicial, Avanzado y Extremo. Asesoría real y componentes 100% originales.",
};

/** Tier copy per paginas.md §1 — specs and bodies are fixed marketing copy;
    prices and slugs resolve against the live catalog. */
const TIERS: {
  eyebrow: string;
  name: string;
  slug: string;
  specs: string[];
  body: string;
  popular?: boolean;
}[] = [
  {
    eyebrow: "INICIAL",
    name: "Fenix Ignite",
    slug: "pc-gamer-fenix-ignite",
    specs: [
      "Ryzen 5 7600",
      "RTX 5060 8GB",
      "16GB DDR5",
      "1TB NVMe",
      "Ideal para 1080p en ultra",
    ],
    body: "Tu entrada seria al PC Gaming: todo lo actual en alto rendimiento, sin pagar de más.",
  },
  {
    eyebrow: "AVANZADO",
    name: "Fenix Blaze",
    slug: "pc-gamer-fenix-blaze",
    specs: [
      "Ryzen 7 7800X3D",
      "RTX 5070 Ti 16GB",
      "32GB DDR5",
      "2TB NVMe",
      "Ideal para 1440p y streaming",
    ],
    body: "El punto dulce. Juega, streamea y crea contenido con margen de sobra.",
    popular: true,
  },
  {
    eyebrow: "EXTREMO",
    name: "Fenix Inferno",
    slug: "pc-gamer-fenix-inferno",
    specs: [
      "Ryzen 9 9950X",
      "RTX 5090 32GB",
      "64GB DDR5",
      "4TB NVMe",
      "Ideal para 4K sin límites",
    ],
    body: "Sin compromisos: la máquina más rápida que armamos, lista para los próximos años.",
  },
];

function TierCard({
  tier,
  product,
}: {
  tier: (typeof TIERS)[number];
  product: Product | undefined;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col gap-4 rounded-card bg-surface p-8",
        tier.popular && "ring-1 ring-accent",
      )}
    >
      {tier.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-white">
          Más popular
        </span>
      )}
      <p className="text-eyebrow">{tier.eyebrow}</p>
      <h3 className="text-h3 text-ink">{tier.name}</h3>
      {product && (
        <p className="flex items-baseline gap-2">
          <span className="text-small text-muted">desde</span>
          <PriceTag price={product.price} size="lg" />
        </p>
      )}
      <ul className="flex flex-col gap-2">
        {tier.specs.map((spec) => (
          <li key={spec} className="flex items-center gap-2 text-small text-ink">
            <Check className="size-4 shrink-0 text-accent" aria-hidden="true" />
            {spec}
          </li>
        ))}
      </ul>
      <p className="text-small text-muted">{tier.body}</p>
      <Button
        variant="secondary"
        href={`/productos/${tier.slug}`}
        className="mt-auto w-full"
      >
        Ver esta PC
      </Button>
    </div>
  );
}

export default function PcGamerPage() {
  const products = getAllProducts().filter((p) => p.category === "pc-gamer");

  return (
    <>
      {/* Section 1 — Header */}
      <Container className="pb-16 pt-16">
        <Reveal>
          <Heading
            level={1}
            align="center"
            eyebrow="PC GAMER"
            title="El PC que necesitas, sin adivinar"
            description="Tres rangos pensados para cómo juegas y cuánto quieres invertir. Todos con ensamble profesional, pruebas de estrés y garantía real."
            className="max-w-3xl"
          />
        </Reveal>
      </Container>

      {/* Section 2 — Build tiers */}
      <Container className="py-12">
        <StaggerGroup
          stagger={0.1}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TIERS.map((tier) => (
            <StaggerItem key={tier.slug} className="h-full">
              <TierCard
                tier={tier}
                product={products.find((p) => p.slug === tier.slug)}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>

      {/* Section 3 — Custom CTA band */}
      <Container>
        <Reveal className="my-24">
          <div className="rounded-media bg-surface p-12 text-center lg:p-16">
            <h2 className="text-h2 text-ink">¿Ninguna se ajusta a ti?</h2>
            <p className="mx-auto mt-4 max-w-xl text-body text-muted">
              Responde tres preguntas y te recomendamos la build exacta para tu
              uso y tu presupuesto.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" href="/arma-tu-pc">
                Arma tu PC
              </Button>
              <Button
                variant="ghost"
                href={buildWhatsAppLink(
                  "Hola Fenix Tech, quiero una PC gamer a medida. ¿Me asesoran?",
                )}
              >
                Preguntar por WhatsApp →
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
