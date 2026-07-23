import type { Metadata } from "next";
import { BrandsMarquee } from "@/components/home/BrandsMarquee";
import { ContactSplit } from "@/components/home/ContactSplit";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { WhyFenixStory } from "@/components/home/WhyFenixStory";
import { getCategories, getFeaturedProducts } from "@/lib/content/products";

/**
 * Home — home.md. Server component: metadata + data via lib/content,
 * rendering client section components with plain props.
 * The BootLoader (A1) is mounted globally by layout.tsx.
 */
export const metadata: Metadata = {
  title: {
    absolute: "Fenix Tech — PC Gaming y tecnología en Bogotá",
  },
  description:
    "Somos los número uno en PC Gaming en Colombia. Computadores gamer, tarjetas gráficas, monitores y componentes originales con ensamble profesional y garantía real. Tienda física en Unilago, Bogotá.",
};

export default function HomePage() {
  const categories = getCategories();
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <Hero />
      <FeaturedCategories categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <WhyFenixStory />
      <BrandsMarquee />
      <ContactSplit />
    </>
  );
}
