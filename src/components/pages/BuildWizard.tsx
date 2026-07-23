"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import type { Product } from "@/lib/content/schema";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * BuildWizard — /arma-tu-pc (paginas.md §2).
 * Pure client-side state machine, no backend:
 *   step 1 uso → step 2 presupuesto → step 3 preferencia → "result".
 *
 * RECOMMENDATION MAPPING (deterministic, per paginas.md §2):
 *   tier index: 0 = Fenix Ignite · 1 = Fenix Blaze · 2 = Fenix Inferno
 *   Base tier from presupuesto:
 *     - "lt6"   (< $ 6.000.000)          → Ignite
 *     - "6-12"  ($ 6M – $ 12M)           → Ignite (precio-calidad / no-seguro)
 *                                          Blaze  (rendimiento / silencio)
 *     - "12-20" ($ 12M – $ 20M)          → Blaze
 *     - "gt20"  (> $ 20.000.000)         → Inferno
 *   uso = "creacion" upgrades one tier when the budget band allows it
 *   (band ceilings: lt6 → Ignite · 6-12 → Blaze · 12-20 → Blaze · gt20 → Inferno).
 *   preferencia = "silencio" appends the advisor note on the result screen.
 *   Complement: monitor LG UltraGear 27" when budget > $6M; otherwise the
 *   next tier down when the recommendation is above Ignite.
 */

type Uso = "competitivo" | "streaming" | "trabajo" | "creacion";
type Presupuesto = "lt6" | "6-12" | "12-20" | "gt20";
type Preferencia = "rendimiento" | "precio-calidad" | "silencio" | "no-seguro";
type Step = 1 | 2 | 3 | "result";

const TIER_SLUGS = [
  "pc-gamer-fenix-ignite",
  "pc-gamer-fenix-blaze",
  "pc-gamer-fenix-inferno",
] as const;
const TIER_NAMES = ["Fenix Ignite", "Fenix Blaze", "Fenix Inferno"] as const;

const USO_OPTIONS: { value: Uso; title: string; body: string }[] = [
  {
    value: "competitivo",
    title: "Gaming competitivo",
    body: "FPS altos y respuesta inmediata en tus juegos ranked.",
  },
  {
    value: "streaming",
    title: "Gaming + streaming",
    body: "Jugar y transmitir a la vez, sin tirones.",
  },
  {
    value: "trabajo",
    title: "Trabajo y estudio",
    body: "Diseño, oficina, programación y algo de juego.",
  },
  {
    value: "creacion",
    title: "Creación de contenido",
    body: "Edición de video, 3D y renders pesados.",
  },
];

const PRESUPUESTO_OPTIONS: { value: Presupuesto; label: string }[] = [
  { value: "lt6", label: "Menos de $ 6.000.000" },
  { value: "6-12", label: "Entre $ 6.000.000 y $ 12.000.000" },
  { value: "12-20", label: "Entre $ 12.000.000 y $ 20.000.000" },
  { value: "gt20", label: "Más de $ 20.000.000" },
];

const PREFERENCIA_OPTIONS: { value: Preferencia; title: string; body: string }[] = [
  { value: "rendimiento", title: "Máximo rendimiento", body: "Cada peso convertido en FPS." },
  { value: "precio-calidad", title: "Mejor precio-calidad", body: "El equilibrio más inteligente." },
  { value: "silencio", title: "Silencio y diseño", body: "Potente, pero discreto y fresco." },
  { value: "no-seguro", title: "No estoy seguro", body: "Que decida el asesor contigo." },
];

const STEP_LABELS = ["Uso", "Presupuesto", "Preferencias"] as const;

/** Highest tier each budget band can reach (upgrade ceiling). */
const BAND_CEILING: Record<Presupuesto, number> = {
  lt6: 0,
  "6-12": 1,
  "12-20": 1,
  gt20: 2,
};

function baseTier(presupuesto: Presupuesto, preferencia: Preferencia): number {
  switch (presupuesto) {
    case "lt6":
      return 0;
    case "6-12":
      return preferencia === "rendimiento" || preferencia === "silencio" ? 1 : 0;
    case "12-20":
      return 1;
    case "gt20":
      return 2;
  }
}

function SelectCard({
  title,
  body,
  selected,
  onSelect,
}: {
  title: string;
  body: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex min-h-11 flex-col gap-2 rounded-card border p-8 text-left transition-all duration-300 ease-expo",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        selected
          ? "border-accent ring-1 ring-accent"
          : "border-line bg-bg hover:ring-1 hover:ring-accent",
      )}
    >
      <span className="text-h3 text-ink">{title}</span>
      <span className="text-small text-muted">{body}</span>
    </button>
  );
}

export function BuildWizard({
  builds,
  complement,
}: {
  /** Live pc-gamer catalog products (Fenix Ignite / Blaze / Inferno). */
  builds: Product[];
  /** Monitor LG UltraGear 27" (or null if unavailable) — complement card. */
  complement: Product | null;
}) {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState<Step>(1);
  const [uso, setUso] = useState<Uso | null>(null);
  const [presupuesto, setPresupuesto] = useState<Presupuesto | null>(null);
  const [preferencia, setPreferencia] = useState<Preferencia | null>(null);

  const recommendation = useMemo(() => {
    if (!uso || !presupuesto || !preferencia) return null;
    let tier = baseTier(presupuesto, preferencia);
    // Creación de contenido upgrades one tier when the budget allows it.
    if (uso === "creacion") {
      tier = Math.min(tier + 1, BAND_CEILING[presupuesto]);
    }
    const product =
      builds.find((p) => p.slug === TIER_SLUGS[tier]) ?? null;
    // Complement: monitor when budget > $6M; else the next tier down.
    let secondary: Product | null = null;
    if (presupuesto !== "lt6") {
      secondary = complement;
    } else if (tier > 0) {
      secondary = builds.find((p) => p.slug === TIER_SLUGS[tier - 1]) ?? null;
    }
    return { tier, product, secondary };
  }, [uso, presupuesto, preferencia, builds, complement]);

  const reset = () => {
    setStep(1);
    setUso(null);
    setPresupuesto(null);
    setPreferencia(null);
  };

  const selectUso = (value: Uso) => {
    setUso(value);
    window.setTimeout(() => setStep(2), 250);
  };

  const selectPreferencia = (value: Preferencia) => {
    setPreferencia(value);
    window.setTimeout(() => setStep("result"), 250);
  };

  const stepIndex = step === "result" ? 3 : step - 1;

  const transition = {
    duration: reducedMotion ? 0.15 : 0.3,
    ease: [0.22, 1, 0.36, 1] as const,
  };
  const variants = {
    initial: { opacity: 0, y: reducedMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reducedMotion ? 0 : -8 },
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Progress indicator */}
      {step !== "result" && (
        <ol className="mb-12 flex items-center justify-center gap-3">
          {STEP_LABELS.map((label, i) => {
            const completed = i < stepIndex;
            const current = i === stepIndex;
            return (
              <li key={label} className="flex items-center gap-3">
                <span
                  aria-current={current ? "step" : undefined}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300",
                    completed && "bg-accent text-white",
                    current && "ring-2 ring-ink ring-offset-2 text-ink",
                    !completed && !current && "bg-surface text-muted",
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "text-small",
                    current ? "font-semibold text-ink" : "text-muted",
                  )}
                >
                  {label}
                </span>
                {i < STEP_LABELS.length - 1 && (
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                )}
              </li>
            );
          })}
        </ol>
      )}

      {/* Back / restart */}
      <div className="mb-6 flex min-h-11 items-center">
        {step === 2 && (
          <Button variant="ghost" onClick={() => setStep(1)}>
            <ArrowLeft className="size-4" aria-hidden="true" /> Atrás
          </Button>
        )}
        {step === 3 && (
          <Button variant="ghost" onClick={() => setStep(2)}>
            <ArrowLeft className="size-4" aria-hidden="true" /> Atrás
          </Button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
          >
            <h2 className="text-h2 text-center text-ink">¿Qué uso le darás?</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {USO_OPTIONS.map((opt) => (
                <SelectCard
                  key={opt.value}
                  title={opt.title}
                  body={opt.body}
                  selected={uso === opt.value}
                  onSelect={() => selectUso(opt.value)}
                />
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
          >
            <h2 className="text-h2 text-center text-ink">
              ¿Cuál es tu presupuesto?
            </h2>
            <div className="mt-8 flex flex-col gap-3" role="radiogroup" aria-label="Presupuesto">
              {PRESUPUESTO_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={presupuesto === opt.value}
                  onClick={() => setPresupuesto(opt.value)}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-card border px-6 text-left transition-all duration-300 ease-expo",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    presupuesto === opt.value
                      ? "border-accent ring-1 ring-accent"
                      : "border-line bg-bg hover:ring-1 hover:ring-accent",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-4 rounded-full border transition-colors duration-300",
                      presupuesto === opt.value
                        ? "border-accent bg-accent"
                        : "border-line bg-bg",
                    )}
                  />
                  <span className="text-body font-medium text-ink">
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button
                disabled={!presupuesto}
                onClick={() => setStep(3)}
              >
                Siguiente
              </Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
          >
            <h2 className="text-h2 text-center text-ink">¿Qué prefieres?</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PREFERENCIA_OPTIONS.map((opt) => (
                <SelectCard
                  key={opt.value}
                  title={opt.title}
                  body={opt.body}
                  selected={preferencia === opt.value}
                  onSelect={() => selectPreferencia(opt.value)}
                />
              ))}
            </div>
          </motion.div>
        )}

        {step === "result" && recommendation && (
          <motion.div
            key="result"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
          >
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-eyebrow">TU RECOMENDACIÓN</p>
                <h2 className="text-h2 mt-3 text-ink">
                  Te recomendamos la {TIER_NAMES[recommendation.tier]}
                </h2>

                {recommendation.product && (
                  <div className="mx-auto mt-8 max-w-sm text-left">
                    <ProductCard product={recommendation.product} />
                  </div>
                )}

                {preferencia === "silencio" && (
                  <p className="mt-6 text-small text-muted">
                    Por tu preferencia de silencio y diseño, el asesor te
                    propondrá refrigeración líquida y gabinete silencioso.
                  </p>
                )}

                {recommendation.secondary && (
                  <div className="mx-auto mt-10 max-w-sm text-left">
                    <h3 className="text-small mb-3 text-center font-semibold uppercase tracking-wider text-muted">
                      Complementa tu setup:
                    </h3>
                    <ProductCard product={recommendation.secondary} />
                  </div>
                )}

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <a
                    href={buildWhatsAppLink(
                      `Hola Fenix Tech, hice el test de Arma tu PC y me recomendaron la ${TIER_NAMES[recommendation.tier]}. Quiero más detalles.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex h-14 select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-9 text-lg font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent-pressed active:scale-[0.98] active:duration-150"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Consultar esta build por WhatsApp
                  </a>
                  {recommendation.product && (
                    <Button
                      variant="secondary"
                      href={`/productos/${recommendation.product.slug}`}
                    >
                      Ver el producto
                    </Button>
                  )}
                  <Button variant="ghost" onClick={reset}>
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Reiniciar el test
                  </Button>
                </div>
              </div>
            </Reveal>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
