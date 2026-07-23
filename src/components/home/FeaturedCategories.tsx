import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OptimizedImage } from "@/components/media/OptimizedImage";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import type { Category } from "@/lib/content/schema";

/**
 * Featured Categories — home.md §3. Server component: receives the categories
 * from content/categories.json via props (no fs reads here). 4 cards with
 * final copy; hover lift + image zoom (A8 feel). CLS ≈ 0 via aspect boxes.
 */

interface CategoryCardDef {
  /** Slug in content/categories.json whose image is used. */
  imageSlug: string;
  name: string;
  line: string;
  href: string;
}

const CARDS: CategoryCardDef[] = [
  {
    imageSlug: "tarjetas-graficas",
    name: "Tarjetas Gráficas",
    line: "La potencia que se ve: GPUs para cada nivel de juego.",
    href: "/productos?categoria=tarjetas-graficas",
  },
  {
    imageSlug: "pc-gamer",
    name: "PC Gamer",
    line: "Computadores armados, probados y listos para jugar.",
    href: "/productos?categoria=pc-gamer",
  },
  {
    imageSlug: "monitores",
    name: "Monitores",
    line: "Alta tasa de refresco y colores que honran tus juegos.",
    href: "/productos?categoria=monitores",
  },
  {
    // "Componentes" is not a product category in categories.json — it links
    // to the dedicated /componentes page and uses the processors image.
    imageSlug: "procesadores",
    name: "Componentes",
    line: "Procesadores, RAM y almacenamiento 100% originales.",
    href: "/componentes",
  },
];

export function FeaturedCategories({
  categories,
}: {
  categories: Category[];
}) {
  const imageFor = (slug: string) =>
    categories.find((c) => c.slug === slug)?.image ??
    "/brand/og-default.jpg";

  return (
    <section aria-labelledby="categorias-home" className="bg-bg py-24 lg:py-36">
      <div className="mx-auto max-w-site px-5 md:px-8">
        {/* Header — centered, A6 */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-eyebrow">CATEGORÍAS</p>
          <h2 id="categorias-home" className="text-h2 mt-3 text-ink">
            Todo tu setup en un solo lugar
          </h2>
          <p className="text-body mt-4 text-muted">
            Desde la tarjeta gráfica que te faltaba hasta el PC completo: cada
            categoría está curada por gente que sí juega.
          </p>
        </Reveal>

        <StaggerGroup
          stagger={0.1}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {CARDS.map((card) => (
            <StaggerItem key={card.name}>
              <Link
                href={card.href}
                aria-label={`Ver categoría ${card.name}`}
                className="group block rounded-media transition-all duration-500 ease-expo hover:-translate-y-1.5 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <div className="relative overflow-hidden rounded-media bg-surface shadow-card">
                  <OptimizedImage
                    src={imageFor(card.imageSlug)}
                    alt={card.name}
                    aspectRatio="4/3"
                    sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw"
                    imageClassName="transition-transform duration-500 ease-expo group-hover:scale-[1.06]"
                  />
                  {/* Subtle dark scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-dark/35 transition-opacity duration-500 group-hover:opacity-45"
                  />
                  {/* Overlay bottom-left */}
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5">
                    <h3 className="text-h3 text-white">{card.name}</h3>
                    <p className="text-small text-white/80">{card.line}</p>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-small font-semibold text-white">
                      Ver categoría
                      <ArrowRight
                        className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
