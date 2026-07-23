"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cloudinaryPoster } from "@/lib/cloudinary";
import { VIDEOS } from "@/lib/constants";

/**
 * Boot Loader — video-only intro, ~4.0s, once per session.
 * GSAP timeline over VIDEOS.LOADER: video fade-in →
 * boot-log microtext + counter 0→100 → fade/scale out.
 *
 * Gate: sessionStorage "fenix-booted" — once per session. Skippable via
 * click / Esc / Enter (jumps to the exit beat). On finish (or when already
 * booted) emits `window.dispatchEvent(new CustomEvent("fenix:booted"))` so
 * the A4 hero cascade can start. Reduced-motion: simple 600ms crossfade.
 */

const BOOT_KEY = "fenix-booted";
const BOOT_EVENT = "fenix:booted";

const BOOT_LOG_LINES = [
  "> INICIANDO SISTEMA FENIX…",
  "> VERIFICANDO COMPONENTES… OK",
  "> GPU DETECTADA… OK",
  "> SINCRONIZANDO NÚCLEO… OK",
  "> SISTEMA LISTO",
] as const;

function emitBooted() {
  window.dispatchEvent(new CustomEvent(BOOT_EVENT));
}

export function BootLoader() {
  // "checking" renders nothing (SSR + first paint) → no hydration mismatch.
  const [phase, setPhase] = useState<"checking" | "show" | "done">("checking");
  const [simpleFade, setSimpleFade] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {
      // Storage unavailable (private mode) — the event still fires.
    }
    emitBooted();
    setPhase("done");
  }, []);

  // Mount gate: already booted this session → emit immediately, render nothing.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(BOOT_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      finishedRef.current = true;
      emitBooted();
      setPhase("done");
      return;
    }
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setSimpleFade(reduced);
    setPhase("show");
  }, []);

  // Reduced-motion fallback: simple 600ms crossfade.
  useEffect(() => {
    if (phase !== "show" || !simpleFade) return;
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.style.transition = "opacity 600ms cubic-bezier(0.22,1,0.36,1)";
    // Force a frame so the transition actually runs.
    const raf = requestAnimationFrame(() => {
      overlay.style.opacity = "0";
    });
    const timer = window.setTimeout(finish, 650);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [phase, simpleFade, finish]);

  // Full GSAP timeline (~4.0s) — video only.
  useEffect(() => {
    if (phase !== "show" || simpleFade) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const video = videoRef.current;
    if (video) void video.play().catch(() => undefined);

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });
      timelineRef.current = tl;

      // 0.0–0.4s — video fade-in
      tl.fromTo(
        video,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power1.in" },
        0,
      );

      // 2.4–3.4s — boot-log microtext, one line every 250ms
      const logLines = logRef.current
        ? Array.from(logRef.current.children)
        : [];
      tl.fromTo(
        logLines,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.2, stagger: 0.25 },
        2.4,
      );

      // 2.4–3.4s — counter 0→100 (POST metaphor), tabular-nums
      tl.to(
        counter,
        {
          value: 100,
          duration: 1.0,
          ease: "power1.inOut",
          snap: { value: 1 },
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(
                Math.round(counter.value),
              );
            }
          },
        },
        2.4,
      );

      // 3.7–4.0s — exit: fade + scale 1.0→1.04 (300ms, out-expo)
      tl.addLabel("exit", 3.7);
      tl.set(counter, { value: 100 }, "exit");
      tl.to(
        overlay,
        {
          opacity: 0,
          scale: 1.04,
          duration: 0.3,
          ease: "expo.out",
          onStart: () => {
            if (counterRef.current) counterRef.current.textContent = "100";
          },
        },
        "exit",
      );
    }, overlay);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [phase, simpleFade, finish]);

  // Skip: click / Esc / Enter jumps the timeline to the exit beat.
  const skip = useCallback(() => {
    if (finishedRef.current) return;
    const tl = timelineRef.current;
    if (tl) {
      if (tl.time() < 3.7) tl.play("exit");
    } else {
      finish();
    }
  }, [finish]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        event.preventDefault();
        skip();
      }
    },
    [skip],
  );

  if (phase !== "show") return null;

  if (simpleFade) {
    return (
      <div
        ref={overlayRef}
        role="button"
        tabIndex={0}
        aria-label="Saltar intro"
        onClick={finish}
        onKeyDown={(e) => {
          if (e.key === "Escape" || e.key === "Enter") finish();
        }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-dark"
      />
    );
  }

  return (
    <div
      ref={overlayRef}
      role="button"
      tabIndex={0}
      aria-label="Saltar intro"
      onClick={skip}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {/* Video — full brightness */}
      <video
        ref={videoRef}
        src={VIDEOS.LOADER}
        poster={cloudinaryPoster(VIDEOS.LOADER)}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-0"
      />

      {/* Boot-log microtext (bottom-left) */}
      <div
        ref={logRef}
        aria-hidden="true"
        className="absolute bottom-8 left-6 flex flex-col gap-1.5 md:bottom-10 md:left-10"
      >
        {BOOT_LOG_LINES.map((line) => (
          <p
            key={line}
            className="text-xs font-medium tracking-widest text-white/60 opacity-0"
          >
            {line}
          </p>
        ))}
      </div>

      {/* Counter 0→100 (bottom-right, tabular-nums) */}
      <span
        ref={counterRef}
        aria-hidden="true"
        className="absolute bottom-6 right-6 text-[clamp(1.5rem,1.1rem+2vw,2.75rem)] font-bold tabular-nums leading-none text-white md:bottom-8 md:right-10"
      >
        0
      </span>
    </div>
  );
}
