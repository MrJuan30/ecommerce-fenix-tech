"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Section reveal — design.md A6 / contract §7.7 (props must match EXACTLY).
 * whileInView: opacity 0→1, y 32→0, blur 6→0, once, viewport margin -10%.
 * Reduced-motion: simple fade only.
 */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  once = true,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : y,
        filter: reducedMotion ? "blur(0px)" : "blur(6px)",
      }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-10%" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
