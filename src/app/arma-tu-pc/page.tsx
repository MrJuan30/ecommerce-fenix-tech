import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/motion/Reveal";
import { BuildWizard } from "@/components/pages/BuildWizard";
import { getAllProducts, getProductBySlug } from "@/lib/content/products";

export const metadata: Metadata = {
  title: "Arma tu PC — Recomendación en 3 pasos",
  description:
    "Responde tres preguntas y recibe la recomendación exacta de PC gamer según tu uso y presupuesto. Un asesor la afina contigo por WhatsApp.",
};

export default function ArmaTuPcPage() {
  // Live catalog data: the recommendation resolves against real products.
  const builds = getAllProducts().filter((p) => p.category === "pc-gamer");
  const complement = getProductBySlug("lg-ultragear-27-qhd-180hz");

  return (
    <>
      <Container className="pb-10 pt-16">
        <Reveal>
          <Heading
            level={1}
            align="center"
            eyebrow="ARMA TU PC"
            title="Tu build ideal en 3 preguntas"
            description="Sin tecnicismos: dinos cómo la usarás y te mostramos la recomendación que le daríamos a un amigo."
            className="max-w-3xl"
          />
        </Reveal>
      </Container>
      <Container className="pb-24">
        <BuildWizard builds={builds} complement={complement} />
      </Container>
    </>
  );
}
