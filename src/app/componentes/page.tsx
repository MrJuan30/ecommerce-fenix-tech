import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { OptimizedImage } from "@/components/media/OptimizedImage";
import { getAllProducts, getCategories } from "@/lib/content/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Componentes originales para tu PC",
  description:
    "Tarjetas gráficas, procesadores, memoria RAM y almacenamiento 100% originales con garantía del fabricante. Encuentra el componente exacto en Fenix Tech.",
};

export default function ComponentesPage() {
  // Category hub: every category except the complete PCs ("pc-gamer").
  const categories = getCategories().filter((c) => c.slug !== "pc-gamer");
  const products = getAllProducts();
  const countByCategory = (slug: string) =>
    products.filter((p) => p.category === slug).length;

  return (
    <>
      {/* Header */}
      <Container className="pb-16 pt-16">
        <Reveal>
          <Heading
            level={1}
            align="center"
            eyebrow="COMPONENTES"
            title="El corazón de tu PC, pieza por pieza"
            description="Solo componentes originales, con garantía del fabricante y la asesoría para elegir el correcto."
            className="max-w-3xl"
          />
        </Reveal>
      </Container>

      {/* Category hub cards */}
      <Container>
        <StaggerGroup
          stagger={0.1}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((category) => {
            const count = countByCategory(category.slug);
            return (
              <StaggerItem key={category.slug}>
                <Link
                  href={`/productos?categoria=${category.slug}`}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-media"
                  aria-label={`Ver productos de ${category.name}`}
                >
                  <div className="relative overflow-hidden rounded-media">
                    <OptimizedImage
                      src={category.image}
                      alt={category.name}
                      aspectRatio="4/3"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      imageClassName="transition-transform duration-500 ease-expo group-hover:scale-[1.06]"
                    />
                    {/* Scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-ink/40"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6">
                      <h3 className="text-h3 text-white">{category.name}</h3>
                      <p className="text-small text-white/80">
                        {category.description}
                      </p>
                      <p className="mt-2 flex items-center gap-2 border-t border-white/30 pt-3 text-small font-semibold text-white">
                        {count} {count === 1 ? "producto" : "productos"}
                        <span className="inline-flex items-center gap-1 transition-transform duration-300 ease-expo group-hover:translate-x-1">
                          Ver productos
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </span>
                      </p>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>

      {/* Reassurance band */}
      <Container>
        <Reveal className="my-24">
          <div className="rounded-media bg-surface p-12 text-center">
            <h2 className="text-h2 text-ink">
              ¿No sabes qué es compatible con tu PC?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body text-muted">
              Escríbenos el modelo de tu equipo y te decimos exactamente qué
              upgrade vale la pena.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                href={buildWhatsAppLink(
                  "Hola Fenix Tech, quiero asesoría sobre compatibilidad de componentes para mi PC.",
                )}
              >
                Preguntar por WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
