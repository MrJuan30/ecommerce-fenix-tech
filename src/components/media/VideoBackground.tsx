"use client";

import { useEffect, useRef, useState } from "react";
import { cloudinaryPoster } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Video background — design.md §7.2 contract.
 * Native <video>, object-cover, autoplay muted loop playsInline, poster from
 * the .jpg URL, preload="none" + IntersectionObserver lazy play below the fold.
 * Data-saver / reduced-motion → poster only. Optional dim overlay.
 */
export function VideoBackground({
  src,
  poster,
  dim = 0,
  className,
  videoClassName,
  ariaLabel = "Video decorativo",
}: {
  src: string;
  /** Defaults to the Cloudinary .jpg frame of `src`. */
  poster?: string;
  /** Dark scrim opacity 0–1 over the video (design.md §1: dark scrims only). */
  dim?: number;
  className?: string;
  videoClassName?: string;
  ariaLabel?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [canPlay, setCanPlay] = useState(false);

  const posterUrl = poster ?? cloudinaryPoster(src);

  // Data-saver / reduced-motion → poster only (design.md §7.2, §3)
  useEffect(() => {
    if (reducedMotion) return;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (connection?.saveData) return;
    setCanPlay(true);
  }, [reducedMotion]);

  // Lazy play/pause via IntersectionObserver; autoplay only when visible.
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video || !canPlay) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            // Autoplay may be blocked; the poster frame stays visible.
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "100px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [canPlay]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 overflow-hidden", className)}
      role="img"
      aria-label={ariaLabel}
    >
      {canPlay ? (
        <video
          ref={videoRef}
          src={src}
          poster={posterUrl}
          muted
          loop
          playsInline
          preload="none"
          className={cn("h-full w-full object-cover", videoClassName)}
        />
      ) : (
        // Poster-only fallback (reduced-motion / data-saver / SSR)
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterUrl}
          alt=""
          className={cn("h-full w-full object-cover", videoClassName)}
        />
      )}
      {dim > 0 && (
        <div
          className="absolute inset-0 bg-dark"
          style={{ opacity: dim }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
