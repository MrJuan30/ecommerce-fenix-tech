"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/**
 * Route error boundary — design.md §6 (verbatim Spanish copy).
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep a console trail for debugging without leaking copy changes.
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-site flex-col items-center px-5 py-32 text-center md:px-8">
      <h2 className="text-h2 text-ink">Algo salió mal de nuestro lado.</h2>
      <p className="mt-4 max-w-md text-body text-muted">
        Recarga la página; si el problema continúa, escríbenos por WhatsApp y lo
        resolvemos.
      </p>
      <Button onClick={reset} className="mt-10">
        Intentar de nuevo
      </Button>
    </div>
  );
}
