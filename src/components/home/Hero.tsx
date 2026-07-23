"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mouse } from "lucide-react";
import { VideoBackground } from "@/components/media/VideoBackground";
import { VIDEOS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero — design.md §2.5 (A4 entrance cascade) + §2.6 (A5 scroll-out scrub).
 * 100svh fullscreen video (VIDEOS.HERO + Cloudinary poster), dark scrim,
 * content cascade triggered by the BootLoader's "fenix:booted" event
 * (or immediately when the session already booted). Copy per home.md §2.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: EASE },
  },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [started, setStarted] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const videoScaleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  // A4 trigger: wait for the BootLoader; handle the already-booted session.
  useEffect(() => {
    let booted = false;
    try {
      booted = sessionStorage.getItem("fenix-booted") === "1";
    } catch {
      booted = false;
    }
    if (booted) {
      setStarted(true);
      return;
    }
    const onBooted = () => setStarted(true);
    window.addEventListener("fenix:booted", onBooted);
    // Safety net: never leave the hero hidden if the event is missed.
    const fallback = window.setTimeout(() => setStarted(true), 5000);
    return () => {
      window.removeEventListener("fenix:booted", onBooted);
      window.clearTimeout(fallback);
    };
  }, []);

  // A5 — scroll-out parallax (scrub): content drifts up 12% and fades,
  // video scales 1.0→1.06, scroll cue fades out first. end: "bottom top".
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(cueRef.current, {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "25% top",
          scrub: 0.5,
        },
      });
      gsap.to(contentRef.current, {
        yPercent: -12,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      gsap.fromTo(
        videoScaleRef.current,
        { scale: 1 },
        {
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        },
      );
    }, hero);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      aria-label="Fenix Tech — PC Gaming en Bogotá"
      className="relative flex h-[100svh] items-center justify-center overflow-hidden lg:h-screen"
    >
      {/* A4: video settles scale 1.08→1.0 once the boot completes */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: reducedMotion ? 1 : 1.08 }}
        animate={started ? { scale: 1 } : { scale: reducedMotion ? 1 : 1.08 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <div ref={videoScaleRef} className="absolute inset-0">
          <VideoBackground
            src={VIDEOS.HERO}
            dim={0.45}
            ariaLabel="Video de ambiente: PC gaming Fenix Tech"
          />
        </div>
      </motion.div>

      {/* Content cascade — eyebrow → title (word by word) → subtitle →
          description → CTAs; 90ms stagger, y+24, blur 8→0 (A4) */}
      <motion.div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-site flex-col items-center px-5 pb-24 text-center md:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={started ? "visible" : "hidden"}
      >
        <motion.p
          variants={itemVariants}
          className="text-eyebrow tracking-[0.18em] text-white/70"
        >
          BOGOTÁ · CENTRO COMERCIAL UNILAGO
        </motion.p>

        <h1 className="text-display mt-4 font-extrabold text-white">
          <span className="sr-only">Fenix Tech</span>
          <span aria-hidden="true" className="flex justify-center gap-[0.25em]">
            {["Fenix", "Tech"].map((word) => (
              <span key={word} className="inline-block overflow-hidden">
                <motion.span variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          variants={itemVariants}
          className="text-h2 mt-4 font-semibold text-white"
        >
          Somos los número uno en PC Gaming.
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-body mt-4 max-w-xl text-white/80"
        >
          Te ayudamos a armar el computador que realmente necesitas.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
        >
          {/* Primary — accent pill */}
          <Link
            href="/productos"
            className="group relative inline-flex h-12 select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent-pressed active:scale-[0.98] active:duration-150 max-sm:w-full"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 transition-transform duration-500 ease-expo group-hover:translate-x-[400%]"
            />
            Explorar productos
          </Link>
          {/* Secondary — white 1px outline on dark (hover fills white → ink) */}
          <Link
            href="/arma-tu-pc"
            className="inline-flex h-12 select-none items-center justify-center gap-2 rounded-full border border-white bg-transparent px-7 font-semibold text-white transition-all duration-300 ease-expo hover:bg-white hover:text-ink active:scale-[0.98] active:duration-150 max-sm:w-full"
          >
            Arma tu PC
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue — fades out first in A5 */}
      <motion.div
        ref={cueRef}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 1.4, ease: EASE }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 text-white/70"
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Mouse className="size-5" aria-hidden="true" />
          <span className="text-small">Desliza para descubrir</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
