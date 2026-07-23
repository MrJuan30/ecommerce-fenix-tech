import Image from "next/image";
import { cn } from "@/lib/utils";

// Tiny neutral surface placeholder (keeps CLS ≈ 0 per design.md §3).
// URL-encoded (not base64/Buffer) so it works in both server and client bundles.
const BLUR_DATA_URL = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="12"><rect width="16" height="12" fill="#F3F3F3"/></svg>`,
)}`;

/**
 * next/image wrapper with a fixed aspect-ratio box (no layout shift),
 * blur placeholder and a required `sizes` prop — design.md §3/§4.
 */
export function OptimizedImage({
  src,
  alt,
  aspectRatio = "4/3",
  sizes,
  priority = false,
  className,
  imageClassName,
}: {
  src: string;
  alt: string;
  /** CSS aspect-ratio, e.g. "4/3", "1/1", "16/9". */
  aspectRatio?: string;
  /** Required responsive sizes hint for next/image. */
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div
      className={cn("relative w-full overflow-hidden", className)}
      style={{ aspectRatio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
