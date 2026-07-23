"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BadgeCheck,
  Headphones,
  MessageCircle,
  ShieldCheck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Why Fenix Tech — design.md §2.8 (A7) / home.md §5.
 * Part A: editorial statements start #CFCFCF and "power on" to #111111 with
 * accent-orange keywords as each line crosses viewport center (GSAP
 * ScrollTrigger scrub 0.5, NOT pinned). Reduced-motion → ink directly.
 * Part B: 6 value pillars rise with independent parallax offsets (0.9/1.0/1.1;
 * desktop only — disabled on mobile and coarse pointers).
 */

type Segment = { text: string; accent?: boolean };

const LINES: Segment[][] = [
  [
    { text: "No vendemos cajas. Entregamos " },
    { text: "máquinas listas para ganar", accent: true },
    { text: "." },
  ],
  [
    { text: "Cada PC sale de nuestras manos " },
    { text: "probado, afinado y garantizado", accent: true },
    { text: "." },
  ],
  [
    { text: "Tu próximo nivel empieza con una " },
    { text: "buena asesoría", accent: true },
    { text: "." },
  ],
];

const PILLARS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: MessageCircle,
    title: "Asesoría personalizada",
    body: "Te escuchamos antes de venderte: según tus juegos, tu trabajo y tu presupuesto, te recomendamos exactamente lo que necesitas. Ni más, ni menos.",
  },
  {
    icon: Wrench,
    title: "Ensamble profesional",
    body: "Cableado limpio, pasta térmica bien aplicada y pruebas de estrés antes de la entrega. Tu PC sale de la tienda como saldría de un laboratorio.",
  },
  {
    icon: ShieldCheck,
    title: "Componentes originales",
    body: "Trabajamos solo con distribuidores oficiales. Cada pieza tiene procedencia verificable y garantía del fabricante.",
  },
  {
    icon: BadgeCheck,
    title: "Garantía real",
    body: "Si algo falla, respondemos. Gestionamos la garantía por ti, sin trámites eternos ni letra pequeña.",
  },
  {
    icon: Headphones,
    title: "Soporte al cliente",
    body: "Después de la compra seguimos contigo: dudas de configuración, actualizaciones y mantenimiento, a un WhatsApp de distancia.",
  },
  {
    icon: Zap,
    title: "Rendimiento extremo",
    body: "Perfiles XMP activados, drivers al día y BIOS actualizada. Tu PC rinde al máximo desde el primer arranque.",
  },
];

/** Independent parallax offsets (A7): 0.9× / 1.0× / 1.1×. */
const PARALLAX_SPEEDS = [0.9, 1.0, 1.1, 0.9, 1.0, 1.1] as const;

export function WhyFenixStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();
  const [parallaxEnabled, setParallaxEnabled] = useState(false);

  // Parallax offsets: desktop only (design.md §2.8 / §3).
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    setParallaxEnabled(query.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setParallaxEnabled(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // A7 — text illumination scrub. Each line crosses viewport center and
  // "powers on": base text #CFCFCF → #111111, keywords → accent.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      lineRefs.current.forEach((line) => {
        if (!line) return;
        const base = line.querySelectorAll("[data-seg='base']");
        const accent = line.querySelectorAll("[data-seg='accent']");

        if (reducedMotion) {
          gsap.set(base, { color: "#111111" });
          gsap.set(accent, { color: "#F24A00" });
          return;
        }

        const trigger: ScrollTrigger.Vars = {
          trigger: line,
          start: "top 65%",
          end: "top 45%",
          scrub: 0.5,
        };
        gsap.fromTo(
          base,
          { color: "#CFCFCF" },
          { color: "#111111", ease: "none", scrollTrigger: trigger },
        );
        gsap.fromTo(
          accent,
          { color: "#CFCFCF" },
          { color: "#F24A00", ease: "none", scrollTrigger: { ...trigger } },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="porque-fenix"
      className="bg-bg py-24 lg:py-36"
    >
      <div className="mx-auto max-w-site px-5 md:px-8">
        {/* Part A — scrub text (A7) */}
        <h2 id="porque-fenix" className="sr-only">
          Por qué Fenix Tech
        </h2>
        <div className="flex max-w-4xl flex-col gap-10 lg:gap-14">
          {LINES.map((segments, index) => (
            <p
              key={index}
              ref={(el) => {
                lineRefs.current[index] = el;
              }}
              className="text-h1"
              style={{ color: reducedMotion ? "#111111" : "#CFCFCF" }}
            >
              {segments.map((segment, segIndex) => (
                <span
                  key={segIndex}
                  data-seg={segment.accent ? "accent" : "base"}
                  style={
                    reducedMotion && segment.accent
                      ? { color: "#F24A00" }
                      : undefined
                  }
                >
                  {segment.text}
                </span>
              ))}
            </p>
          ))}
        </div>

        {/* Part B — value pillars with independent parallax offsets */}
        <div className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-32 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            const card = (
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <article className="flex h-full flex-col gap-4 rounded-card border border-line bg-bg p-8">
                  <span className="flex size-14 items-center justify-center rounded-full bg-accent-soft">
                    <Icon className="size-6 text-accent" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 text-ink">{pillar.title}</h3>
                  <p className="text-body text-muted">{pillar.body}</p>
                </article>
              </Reveal>
            );
            return parallaxEnabled ? (
              <Parallax key={pillar.title} speed={PARALLAX_SPEEDS[index]}>
                {card}
              </Parallax>
            ) : (
              <div key={pillar.title}>{card}</div>
            );
          })}
        </div>

        {/* Trust strip — A6 */}
        <Reveal className="mt-16 text-center lg:mt-24">
          <p className="text-small text-muted">
            4,3 ★ en Google (24 reseñas) · Centro Comercial Unilago, Bogotá ·
            +10 años armando PCs
          </p>
        </Reveal>
      </div>
    </section>
  );
}
