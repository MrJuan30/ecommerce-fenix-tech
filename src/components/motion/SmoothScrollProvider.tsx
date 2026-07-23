"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Scroll orchestration — design.md §2.1 (scaffold owns).
 * ONE GSAP ticker drives Lenis + ScrollTrigger; no competing rAF loops.
 * Disabled entirely under prefers-reduced-motion.
 */

const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (null under reduced-motion or before init). */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const instance = new Lenis({ lerp: 0.1 });
    lenisRef.current = instance;
    setLenis(instance);

    // Single GSAP ticker drives everything scroll-linked (design.md §2.1)
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, [reducedMotion]);

  // Route change: jump to top and recalculate scroll triggers.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
