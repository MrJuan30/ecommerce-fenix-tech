import type { Metadata } from "next";
import Image from "next/image";
import {
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { BUSINESS, MAPS_EMBED_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Nosotros — Fenix Tech, Unilago Bogotá",
  description:
    "Conoce Fenix Tech: tienda gamer en el Centro Comercial Unilago de Bogotá. Ensamble profesional, componentes originales y 4,3 estrellas en Google.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Originalidad primero",
    body: "Nada de piezas de dudosa procedencia: solo distribuidores oficiales y garantías verificables.",
  },
  {
    icon: Wrench,
    title: "Oficio y detalle",
    body: "Cada ensamble lleva cableado limpio, pruebas de estrés y la revisión de un segundo técnico.",
  },
  {
    icon: HeartHandshake,
    title: "Relaciones, no ventas",
    body: "Preferimos que vuelvas en dos años por tu próximo upgrade a venderte hoy algo que no necesitas.",
  },
] as const;

const STATS = [
  { value: "4,3 ★", label: "Calificación en Google (24 reseñas)" },
  { value: "+10", label: "Años armando PCs" },
  { value: "100%", label: "Componentes originales" },
] as const;

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Unilago+Bogot%C3%A1";

export default function NosotrosPage() {
  return (
    <>
      {/* Section 1 — Story */}
      <Container className="pb-24 pt-16">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            {/* /brand/store.jpg no existe aún: bloque surface con el logo (paginas.md §4). */}
            <div
              className="flex items-center justify-center rounded-media bg-surface"
              style={{ aspectRatio: "4/3" }}
            >
              <Image
                src="/brand/logo.png"
                alt="Fenix Tech"
                width={220}
                height={220}
                className="h-auto w-40 md:w-52"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-eyebrow">NOSOTROS</p>
            <h1 className="text-h1 mt-3 text-ink">
              Gamers armando PCs para gamers
            </h1>
            <div className="mt-6 space-y-4 text-body text-muted">
              <p>
                Fenix Tech nació en el Centro Comercial Unilago, el corazón
                tecnológico de Bogotá, con una idea simple: que comprar un PC
                gamer fuera tan buena experiencia como usarlo.
              </p>
              <p>
                No somos una vitrina más. Somos el equipo que te pregunta a qué
                juegas antes de hablarte de precios, el que prueba cada máquina
                antes de entregarla y el que responde el WhatsApp cuando algo
                no funciona.
              </p>
              <p>
                Hoy somos parte de la comunidad gamer de Colombia: PCs a medida,
                componentes originales y envíos a todo el país, con la confianza
                de una tienda física que te espera con las puertas abiertas.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Section 2 — Values */}
      <section className="bg-surface py-24">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-eyebrow">LO QUE NOS MUEVE</p>
              <h2 className="text-h2 mt-3 text-ink">Nuestros principios</h2>
            </div>
          </Reveal>
          <StaggerGroup
            stagger={0.1}
            className="mt-12 grid gap-10 md:grid-cols-3"
          >
            {VALUES.map((value) => (
              <StaggerItem key={value.title}>
                <div className="flex flex-col gap-3">
                  <value.icon
                    className="size-8 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="text-h3 text-ink">{value.title}</h3>
                  <p className="text-body text-muted">{value.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Section 3 — Trust strip */}
      <Container className="py-24">
        <StaggerGroup
          stagger={0.1}
          className="grid gap-8 text-center sm:grid-cols-3"
        >
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="rounded-card bg-surface p-8">
                <p className="text-display tabular-nums text-accent">
                  {stat.value}
                </p>
                <p className="mt-2 text-small text-muted">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>

      {/* Section 4 — Location band */}
      <Container className="pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-h3 text-ink">Encuéntranos en Unilago</h2>
            <ul className="mt-6 flex flex-col gap-4">
              <li className="flex items-start gap-3 text-body text-muted">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {BUSINESS.address} — {BUSINESS.location}
                </span>
              </li>
              <li className="flex items-start gap-3 text-body text-muted">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{BUSINESS.hours}</span>
              </li>
              <li className="flex items-start gap-3 text-body text-muted">
                <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`tel:+57${BUSINESS.whatsapp.slice(2)}`}
                  className="transition-colors duration-150 hover:text-accent"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-8">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 select-none items-center justify-center gap-2 rounded-full border border-ink bg-transparent px-7 font-semibold text-ink transition-all duration-300 ease-expo hover:bg-ink hover:text-white active:scale-[0.98] active:duration-150"
              >
                Cómo llegar
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-media bg-surface">
              <iframe
                src={MAPS_EMBED_URL}
                title="Mapa Fenix Tech"
                loading="lazy"
                className="h-[420px] w-full border-0"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
