"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Logo } from "@/components/media/Logo";
import { cloudinaryPoster } from "@/lib/cloudinary";
import { VIDEOS } from "@/lib/constants";

/**
 * Boot Loader — design.md §2.2 (A1) "system start", ~4.0s, once per session.
 * GSAP timeline over VIDEOS.LOADER: dimmed video fade-in → logo light sweep →
 * vertical scanline → orange energy pulse across the phoenix → eye-ignite glow
 * → boot-log microtext + counter 0→100 → peak glow → fade/scale out.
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
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<HTMLDivElement>(null);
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

  // Full A1 GSAP timeline (~4.0s).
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

      // 0.0–0.4s — video dim-in (capped at 35% brightness via CSS filter)
      tl.fromTo(
        video,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power1.in" },
        0,
      );

      // 0.4–1.2s — logo wireframe light sweep (20% → 100% + diagonal sheen)
      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0.2 },
        { opacity: 1, duration: 0.8, ease: "power2.inOut" },
        0.4,
      );
      tl.fromTo(
        sheenRef.current,
        { xPercent: -160 },
        { xPercent: 260, duration: 0.8, ease: "power2.inOut" },
        0.4,
      );

      // 1.2–1.6s — vertical scanline pass across the logo
      tl.fromTo(
        scanlineRef.current,
        { top: "0%", opacity: 0 },
        { top: "100%", opacity: 1, duration: 0.4, ease: "power1.inOut" },
        1.2,
      );
      tl.set(scanlineRef.current, { opacity: 0 }, 1.65);

      // 1.6–2.2s — orange energy pulse travelling across the phoenix wings
      tl.fromTo(
        pulseRef.current,
        { xPercent: -70, opacity: 0 },
        { xPercent: 0, opacity: 0.9, duration: 0.35, ease: "power2.in" },
        1.6,
      );
      tl.to(
        pulseRef.current,
        { xPercent: 70, opacity: 0, duration: 0.35, ease: "power2.out" },
        1.95,
      );

      // 2.2–2.6s — eye ignite: focused radial pulse that peaks then settles
      tl.fromTo(
        eyeRef.current,
        { opacity: 0, scale: 0.4 },
        { opacity: 1, scale: 1.3, duration: 0.22, ease: "power2.out" },
        2.2,
      );
      tl.to(eyeRef.current, { opacity: 0.55, scale: 1, duration: 0.18 }, 2.42);
      tl.fromTo(
        logoRef.current,
        { filter: "drop-shadow(0 0 0px rgba(242,74,0,0))" },
        {
          filter: "drop-shadow(0 0 24px rgba(242,74,0,0.9))",
          duration: 0.25,
        },
        2.2,
      );
      tl.to(
        logoRef.current,
        { filter: "drop-shadow(0 0 10px rgba(242,74,0,0.5))", duration: 0.15 },
        2.45,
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

      // 3.4–3.7s — peak glow (drop-shadow 40px accent), counter holds 100
      tl.to(
        logoRef.current,
        {
          filter: "drop-shadow(0 0 40px rgba(242,74,0,0.95))",
          duration: 0.3,
          ease: "power2.in",
        },
        3.4,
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
      >
        <Logo size="lg" href={null} className="h-[120px] w-auto" />
      </div>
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
      {/* Beat 1 — dimmed loader video (35% brightness) */}
      <video
        ref={videoRef}
        src={VIDEOS.LOADER}
        poster={cloudinaryPoster(VIDEOS.LOADER)}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-0 [filter:brightness(.35)]"
      />

      {/* Centered phoenix logo (~180px) with light sweep / scanline / pulse layers */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={logoWrapRef}
          className="relative overflow-visible opacity-20"
        >
          <div ref={logoRef}>
            <Logo
              size="lg"
              href={null}
              className="h-[180px] w-auto"
            />
          </div>

          {/* Beat 2 — diagonal white sheen sweeping across the logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              ref={sheenRef}
              className="absolute inset-y-[-20%] left-0 w-1/3 -skew-x-12 bg-white/40 blur-md mix-blend-overlay"
            />
          </div>

          {/* Beat 3 — vertical scanline pass */}
          <div
            ref={scanlineRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[-12%] h-0.5 w-[124%] bg-white/80 opacity-0 blur-[1px]"
            style={{ top: "0%" }}
          />

          {/* Beat 4 — orange energy pulse travelling across the wings */}
          <div
            ref={pulseRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-[-30%] left-1/2 w-[160%] -translate-x-1/2 opacity-0 mix-blend-screen"
            style={{
              background:
                "radial-gradient(closest-side, rgba(242,74,0,0.85), rgba(242,74,0,0.25) 55%, transparent 75%)",
            }}
          />

          {/* Beat 5 — eye-ignite radial pulse (phoenix eye ≈ 51% x, 40% y) */}
          <div
            ref={eyeRef}
            aria-hidden="true"
            className="pointer-events-none absolute size-8 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
            style={{
              left: "51%",
              top: "40%",
              background:
                "radial-gradient(circle, rgba(242,74,0,0.95), rgba(242,74,0,0.35) 45%, transparent 70%)",
              boxShadow: "0 0 24px rgba(242,74,0,0.8)",
            }}
          />
        </div>
      </div>

      {/* Beat 6 — boot-log microtext (bottom-left) */}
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

      {/* Beat 6 — counter 0→100 (bottom-right, tabular-nums) */}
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
