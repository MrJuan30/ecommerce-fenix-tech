import { cn } from "@/lib/utils";

/**
 * Skeleton — `surface` block pulsing at 1200ms (design.md §6).
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-card bg-surface [animation-duration:1200ms]",
        className,
      )}
    />
  );
}
