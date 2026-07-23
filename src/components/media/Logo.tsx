import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brand logo — /brand/logo.png (transparent, portrait 835×1088).
 * Fixed dimensions per size → no layout shift.
 */
const SIZES = {
  sm: { height: 28, width: Math.round((28 * 835) / 1088) },
  md: { height: 36, width: Math.round((36 * 835) / 1088) },
  lg: { height: 48, width: Math.round((48 * 835) / 1088) },
} as const;

export function Logo({
  size = "md",
  href = "/",
  className,
}: {
  size?: keyof typeof SIZES;
  /** Pass null to render without the link wrapper (e.g. inside the footer). */
  href?: string | null;
  className?: string;
}) {
  const { height, width } = SIZES[size];

  const image = (
    <Image
      src="/brand/logo.png"
      alt="Fenix Tech"
      width={width}
      height={height}
      priority
      className={cn("object-contain", className)}
    />
  );

  if (href === null) return image;

  return (
    <Link href={href} aria-label="Fenix Tech — Inicio" className="inline-flex">
      {image}
    </Link>
  );
}
