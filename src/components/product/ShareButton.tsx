"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

/**
 * ShareButton — catalogo-productos.md Part 2 §2. Ghost button with lucide
 * Share2. Uses navigator.share when available; otherwise copies the URL to
 * the clipboard and fires a toast ("Enlace copiado al portapapeles").
 */
export function ShareButton({
  title,
  text,
  className,
}: {
  title: string;
  text: string;
  className?: string;
}) {
  const [sharing, setSharing] = useState(false);

  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    const url = window.location.href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, text, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast("Enlace copiado al portapapeles");
      }
    } catch (error) {
      // User dismissed the share sheet — nothing to do.
      if ((error as DOMException).name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(url);
          toast("Enlace copiado al portapapeles");
        } catch {
          // Clipboard unavailable (permissions) — fail silently.
        }
      }
    } finally {
      setSharing(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={cn(
        "group relative inline-flex h-11 items-center gap-2 self-start px-2 text-sm font-semibold text-ink",
        "after:absolute after:bottom-1 after:left-2 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-[calc(100%-1rem)]",
        className,
      )}
    >
      <Share2 className="size-4" aria-hidden="true" />
      Compartir
    </button>
  );
}
