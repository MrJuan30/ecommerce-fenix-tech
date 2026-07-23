import { cn } from "@/lib/utils";

/**
 * Section heading block — eyebrow + title + optional description,
 * using the fluid type roles from globals.css (design.md §1.2).
 */
export function Heading({
  eyebrow,
  title,
  description,
  level = 2,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: 1 | 2 | 3;
  align?: "left" | "center";
  className?: string;
}) {
  const Tag = `h${level}` as const;
  const titleClass =
    level === 1 ? "text-h1" : level === 2 ? "text-h2" : "text-h3";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <p className="text-eyebrow">{eyebrow}</p>}
      <Tag className={cn(titleClass, "mt-3 text-ink")}>{title}</Tag>
      {description && (
        <p className="mt-4 text-body text-muted">{description}</p>
      )}
    </div>
  );
}
