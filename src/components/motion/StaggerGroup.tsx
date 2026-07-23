"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * Staggered group reveal — design.md A6: grid children stagger 80–120ms.
 * Wrap children in <StaggerItem> inside a <StaggerGroup>.
 */
export function StaggerGroup({
  children,
  stagger = 0.1, // 100ms — inside the approved 80–120ms band
  once = true,
  className,
}: {
  children: React.ReactNode;
  stagger?: number;
  once?: boolean;
  className?: string;
}) {
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger } },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10%" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  y = 32,
  className,
}: {
  children: React.ReactNode;
  y?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : y,
      filter: reducedMotion ? "blur(0px)" : "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
