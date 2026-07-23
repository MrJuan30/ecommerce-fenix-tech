"use client";

import { useEffect, useState } from "react";

/**
 * Global reduced-motion gate — design.md §2.1.
 * When true: parallax/marquee/scrub collapse to simple fades,
 * the Boot Loader is skipped, and videos show poster only.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
