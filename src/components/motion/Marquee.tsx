"use client";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * CSS infinite marquee — design.md A2/A13.
 * Duplicated track translates -50% for a seamless loop; duplicate is
 * aria-hidden; pauseOnHover; reduced-motion renders a static row.
 */
export function Marquee({
  children,
  speed = 30, // seconds per loop
  pauseOnHover = true,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    // Static, centered, wrapping row (design.md §2.1 fallback)
    return (
      <div className={cn("flex flex-wrap items-center justify-center gap-8", className)}>
        {children}
      </div>
    );
  }

  return (
    <div className={cn("group overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max items-center gap-8 [animation:marquee_var(--marquee-speed)_linear_infinite]",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{ "--marquee-speed": `${speed}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center gap-8">{children}</div>
        <div className="flex shrink-0 items-center gap-8" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
