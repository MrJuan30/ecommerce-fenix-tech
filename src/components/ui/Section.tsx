import { cn } from "@/lib/utils";
import { Container } from "./Container";

/**
 * Section rhythm — py-24 lg:py-36 (design.md §1.3).
 * `surface` alternates to the gray surface.
 */
export function Section({
  children,
  id,
  surface = false,
  contained = true,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  id?: string;
  surface?: boolean;
  /** Set false for full-bleed content (e.g. video heroes). */
  contained?: boolean;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={cn("py-24 lg:py-36", surface && "bg-surface", className)}
    >
      {contained ? (
        <Container className={containerClassName}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}
