import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BUSINESS.name} — PC Gaming y tecnología en Bogotá`,
    short_name: BUSINESS.name,
    description: BUSINESS.tagline,
    lang: "es-CO",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#F24A00",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
