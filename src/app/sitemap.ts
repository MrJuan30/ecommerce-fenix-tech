import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/content/products";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fenixtech.com.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/productos",
    "/pc-gamer",
    "/componentes",
    "/nosotros",
    "/contacto",
    "/arma-tu-pc",
    "/catalogo",
    "/carrito",
    "/legal/privacidad",
    "/legal/terminos",
  ];

  const productRoutes = getAllSlugs().map((slug) => `/productos/${slug}`);

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
