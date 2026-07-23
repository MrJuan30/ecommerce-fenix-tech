"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Tooltip — shows on hover and focus (keyboard-accessible), 150ms fade.
 */
export function Tooltip({
  content,
  children,
  side = "top",
  className,
}: {
  content: string;
  children: React.ReactNode;
  side?: "top" | "bottom";
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      aria-describedby={visible ? tooltipId : undefined}
    >
      {children}
      <span
        role="tooltip"
        id={tooltipId}
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs text-white transition-opacity duration-150",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          visible ? "opacity-100" : "opacity-0",
        )}
      >
        {content}
      </span>
    </span>
  );
}
