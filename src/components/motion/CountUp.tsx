"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Number count-up on first view — GSAP tween, tabular-nums (design.md §1.2).
 * Reduced-motion: renders the final value immediately.
 */
export function CountUp({
  to,
  from = 0,
  duration = 1.2,
  format = (n: number) => Math.round(n).toLocaleString("es-CO"),
  className,
}: {
  to: number;
  from?: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.textContent = format(to);
      return;
    }

    const state = { value: from };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        value: to,
        duration,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = format(state.value);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [to, from, duration, format, reducedMotion]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {format(from)}
    </span>
  );
}
