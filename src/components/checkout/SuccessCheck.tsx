"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

/**
 * SuccessCheck — /gracias success icon (carrito-checkout.md PART 4, A14):
 * 88px accent-soft pill with a 40px accent check that draws on (SVG stroke,
 * 500ms). Reduced-motion: renders statically.
 */
export function SuccessCheck() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="flex size-[88px] items-center justify-center rounded-full bg-accent-soft"
      role="img"
      aria-label="Pedido confirmado"
    >
      {reducedMotion ? (
        <Check className="size-10 text-accent" strokeWidth={2.5} />
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-10 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <motion.path
            d="M20 6 9 17l-5-5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      )}
    </div>
  );
}
