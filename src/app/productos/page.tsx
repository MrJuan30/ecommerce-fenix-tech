import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogExperience } from "@/components/catalog/CatalogExperience";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { getAllProducts } from "@/lib/content/products";

export const metadata: Metadata = {
  title: "Productos — PCs gamer, tarjetas gráficas y componentes",
  description:
    "Explora PCs gamer, tarjetas gráficas, procesadores, memoria RAM, almacenamiento y monitores 100% originales. Filtra por categoría, marca y precio. Envíos a toda Colombia.",
};

/** Skeleton shown while the client catalog hydrates (design.md §6). */
function CatalogFallback() {
  return (
    <>
      <div className="border-b border-line">
        <Container className="py-4">
          <div className="flex gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-11 w-28 shrink-0 animate-pulse rounded-full bg-surface"
              />
            ))}
          </div>
          <div className="mt-3 h-11 w-full max-w-md animate-pulse rounded-full bg-surface" />
        </Container>
      </div>
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-[4/3] rounded-card bg-surface" />
              <div className="mt-4 h-4 w-2/3 rounded-full bg-surface" />
              <div className="mt-2 h-4 w-1/3 rounded-full bg-surface" />
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}

export default function ProductosPage() {
  const products = getAllProducts();

  return (
    <>
      {/* Section 1 — Page header (catalogo-productos.md) */}
      <Container className="pb-10 pt-16">
        <Reveal>
          <p className="text-eyebrow">CATÁLOGO</p>
          <h1 className="mt-3 text-h1 text-ink">Productos</h1>
          <p className="mt-4 max-w-xl text-body text-muted">
            Todo lo que necesitas para tu setup, con precios claros y stock
            real. Filtra, compara y encuentra tu próximo upgrade.
          </p>
        </Reveal>
      </Container>

      {/* Sections 2–3 — filters + results (client; useSearchParams lives
          inside this Suspense boundary). */}
      <Suspense fallback={<CatalogFallback />}>
        <CatalogExperience products={products} />
      </Suspense>
    </>
  );
}
