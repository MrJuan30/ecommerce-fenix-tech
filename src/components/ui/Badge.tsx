import { cn } from "@/lib/utils";

/**
 * Badge — pill status marker. Text on accent-soft is always accent-pressed
 * (design.md §1.1).
 */
export function Badge({
  children,
  variant = "soft",
  className,
}: {
  children: React.ReactNode;
  variant?: "soft" | "accent" | "surface" | "outline";
  className?: string;
}) {
  const variants = {
    soft: "bg-accent-soft text-accent-pressed",
    accent: "bg-accent text-white",
    surface: "bg-surface text-ink",
    outline: "border border-line bg-bg text-muted",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
