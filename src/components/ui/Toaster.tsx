"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { dismissToast, useToastStore } from "@/lib/toast";
import { IconButton } from "./IconButton";

/**
 * Toaster — design.md A9: toasts slide in bottom-right, auto-dismiss 4s
 * (handled by lib/toast). Consumes the shared toast store.
 */
export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[110] flex w-[min(92vw,360px)] flex-col gap-3"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 48 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-start gap-3 rounded-card border border-line bg-bg p-4 shadow-card-hover"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">
                {t.title}
              </p>
              {t.description && (
                <p className="mt-0.5 text-small text-muted">{t.description}</p>
              )}
              {t.actionLabel && t.href && (
                <Link
                  href={t.href}
                  onClick={() => dismissToast(t.id)}
                  className="mt-2 inline-block text-sm font-semibold text-accent hover:text-accent-pressed"
                >
                  {t.actionLabel}
                </Link>
              )}
            </div>
            <IconButton
              label="Cerrar notificación"
              onClick={() => dismissToast(t.id)}
              className="-mr-1 -mt-1 size-8"
            >
              <X className="size-4" aria-hidden="true" />
            </IconButton>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
