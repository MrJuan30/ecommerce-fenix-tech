import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { ProductCard } from "@/components/product/ProductCard";
import { getAllProducts } from "@/lib/content/products";
import type { Product } from "@/lib/content/schema";
import { CATEGORY_LABELS, type CategorySlug } from "@/lib/constants";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Catálogo completo — Todos los productos",
  description:
    "El inventario completo de Fenix Tech en una sola vista. Descarga el catálogo en PDF con precios actualizados.",
};

const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS) as CategorySlug[];

export default function CatalogoPage() {
  const products = getAllProducts();
  const groups = CATEGORY_ORDER.map((slug) => ({
    slug,
    name: CATEGORY_LABELS[slug],
    items: products.filter((p) => p.category === slug),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      {/* Header */}
      <Container className="flex flex-col gap-6 pb-12 pt-16 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-eyebrow">CATÁLOGO COMPLETO</p>
            <h1 className="text-h1 mt-3 text-ink">
              Todo Fenix Tech, en una página
            </h1>
            <p className="mt-4 text-body text-muted">
              Cada producto con su precio y disponibilidad, listo para comparar
              o descargar.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-col items-start gap-2 lg:items-end">
            {/* Plain anchor + download: hits the scaffold-owned PDF route. */}
            <a
              href="/api/catalogo-pdf"
              download="catalogo-fenix-tech.pdf"
              className="group relative inline-flex h-12 select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent-pressed active:scale-[0.98] active:duration-150"
            >
              <Download className="size-5" aria-hidden="true" />
              Descargar catálogo en PDF
            </a>
            <p className="text-small text-muted">
              PDF generado con precios actualizados al día de hoy.
            </p>
          </div>
        </Reveal>
      </Container>

      {/* Groups by category */}
      <Container>
        {groups.map((group) => (
          <section key={group.slug} className="py-8" aria-labelledby={`cat-${group.slug}`}>
            <Reveal>
              <h2 id={`cat-${group.slug}`} className="text-h2 text-ink">
                {group.name}{" "}
                <span className="text-body font-normal text-muted">
                  ({group.items.length}{" "}
                  {group.items.length === 1 ? "producto" : "productos"})
                </span>
              </h2>
            </Reveal>
            <StaggerGroup
              stagger={0.08}
              className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
              {group.items.map((product: Product) => (
                <StaggerItem key={product.slug}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        ))}
      </Container>

      {/* Bottom band */}
      <Container>
        <Reveal className="my-24">
          <div className="rounded-media bg-surface p-12 text-center">
            <h2 className="text-h2 text-ink">¿Prefieres la versión resumida?</h2>
            <p className="mx-auto mt-4 max-w-xl text-body text-muted">
              Llévate el catálogo completo en PDF o pide asesoría directa.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="/api/catalogo-pdf"
                download="catalogo-fenix-tech.pdf"
                className="inline-flex h-12 select-none items-center justify-center gap-2 rounded-full border border-ink bg-transparent px-7 font-semibold text-ink transition-all duration-300 ease-expo hover:bg-ink hover:text-white active:scale-[0.98] active:duration-150"
              >
                <Download className="size-5" aria-hidden="true" />
                Descargar catálogo en PDF
              </a>
              <Button
                size="lg"
                href={buildWhatsAppLink(
                  "Hola Fenix Tech, quiero asesoría sobre su catálogo.",
                )}
              >
                Hablar con un asesor
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
