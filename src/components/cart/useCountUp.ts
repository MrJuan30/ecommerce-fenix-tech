"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Animated numeric value — count-up on change (A10 totals count-up).
 * Reduced-motion: jumps straight to the target value.
 */
export function useCountUp(target: number, duration = 0.45): number {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(target);
  const previous = useRef(target);

  useEffect(() => {
    if (reducedMotion) {
      previous.current = target;
      setValue(target);
      return;
    }
    const controls = animate(previous.current, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    previous.current = target;
    return () => controls.stop();
  }, [target, duration, reducedMotion]);

  return value;
}
