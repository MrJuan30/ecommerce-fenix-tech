"use client";

import { ANNOUNCEMENT_ITEMS } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Announcement marquee — design.md A2: infinite translateX(-50%) loop over a
 * duplicated track (~30s/loop), items separated by "•", duplicate aria-hidden,
 * pause on hover. Reduced-motion → static centered bar.
 */
export function AnnouncementBar() {
  const reducedMotion = usePrefersReducedMotion();

  const track = (
    <>
      {ANNOUNCEMENT_ITEMS.map((item, index) => (
        <span key={index} className="flex items-center gap-6">
          <span>{item}</span>
          <span aria-hidden="true" className="text-line">
            •
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div className="border-b border-line bg-bg text-xs font-medium text-muted">
      {reducedMotion ? (
        <p className="px-4 py-2 text-center">
          {ANNOUNCEMENT_ITEMS.join(" · ")}
        </p>
      ) : (
        <div className="group overflow-hidden py-2" role="marquee">
          <div className="flex w-max animate-marquee gap-6 group-hover:[animation-play-state:paused]">
            <div className="flex shrink-0 items-center gap-6">{track}</div>
            <div
              className="flex shrink-0 items-center gap-6"
              aria-hidden="true"
            >
              {track}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
