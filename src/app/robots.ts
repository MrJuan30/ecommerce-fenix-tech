import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fenixtech.com.co";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/carrito", "/checkout", "/gracias"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
