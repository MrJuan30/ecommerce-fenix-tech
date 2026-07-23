import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { PurchaseSection } from "@/components/catalog/PurchaseSection";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PriceTag } from "@/components/product/PriceTag";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ShareButton } from "@/components/product/ShareButton";
import { SpecsTable } from "@/components/product/SpecsTable";
import { StockBadge } from "@/components/product/StockBadge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CATEGORY_LABELS } from "@/lib/constants";
import {
  getAllSlugs,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/content/products";
import type { Product } from "@/lib/content/schema";
import { formatCOP } from "@/lib/formatters";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// ISR — CMS commits refresh PDPs via /api/revalidate (catalogo-productos.md).
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.title} · ${formatCOP(product.price)}`,
    description: product.shortDescription,
    openGraph: {
      images: product.images[0] ? [product.images[0]] : undefined,
    },
  };
}

/** Markdown body rendered as simple prose — split on blank lines. */
function ProductBody({ body }: { body: string }) {
  const blocks = body.split(/\n{2,}/).filter((block) => block.trim() !== "");
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("##")) {
          return (
            <h3 key={index} className="text-h3 font-semibold text-ink">
              {trimmed.replace(/^#{2,3}\s*/, "")}
            </h3>
          );
        }
        return (
          <p key={index} className="text-body leading-relaxed text-muted">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

function ProductJsonLd({ product }: { product: Product }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: "COP",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const categoryLabel = CATEGORY_LABELS[product.category];
  const hasDiscount =
    product.compareAtPrice !== undefined &&
    product.compareAtPrice > product.price;

  const whatsappLink = buildWhatsAppLink(
    `Hola Fenix Tech, me interesa ${product.title} (${formatCOP(
      product.price,
    )}). ¿Me das más información?`,
  );

  return (
    <>
      <ProductJsonLd product={product} />

      {/* Section 1 — Breadcrumbs (Breadcrumbs emits BreadcrumbList JSON-LD) */}
      <Container className="pb-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            {
              label: categoryLabel,
              href: `/productos?categoria=${product.category}`,
            },
            { label: product.title },
          ]}
        />
      </Container>

      {/* Section 2 — gallery | info */}
      <Container className="pb-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <ProductGallery product={product} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-eyebrow">{product.brand}</p>
            <h1 className="mt-3 text-h1 text-ink">{product.title}</h1>

            <div className="mt-4 flex items-center gap-3">
              <StockBadge stock={product.stock} />
              <span className="text-small text-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-small text-muted">
                SKU: {product.slug}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PriceTag
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                size="lg"
              />
              {hasDiscount && (
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-pressed">
                  Ahorras{" "}
                  {formatCOP(product.compareAtPrice! - product.price)}
                </span>
              )}
            </div>

            <p className="mt-5 text-body text-muted">
              {product.shortDescription}
            </p>

            <div className="my-7 border-t border-line" />

            <PurchaseSection product={product} />

            {/* Trust microcopy */}
            <ul className="mt-7 space-y-2 text-small text-muted">
              <li className="flex items-center gap-2">
                <Truck className="size-4 shrink-0" aria-hidden="true" />
                Envíos a toda Colombia
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                Garantía en todos los productos
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                <Link
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative font-semibold text-ink"
                >
                  ¿Tienes dudas? Pregunta por WhatsApp
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full"
                  />
                </Link>
              </li>
            </ul>

            <ShareButton
              title={product.title}
              text={product.shortDescription}
              className="mt-5"
            />
          </div>
        </div>
      </Container>

      {/* Section 3 — Specs & description */}
      <Container className="max-w-4xl py-16">
        <h2 className="hidden text-h2 text-ink md:block">Especificaciones</h2>
        <SpecsTable specs={product.specs} className="md:mt-8" />

        <h2 className="mt-16 text-h2 text-ink">Descripción</h2>
        <div className="mt-6">
          <ProductBody body={product.body} />
        </div>
      </Container>

      {/* Section 4 — Related products */}
      <RelatedProducts products={related} />

      {/* Spacer so the sticky mobile bar never covers the footer */}
      <div className="h-[72px] lg:hidden" aria-hidden="true" />
    </>
  );
}
