import { cn } from "@/lib/utils";

/** Hairline divider — always 1px `line` (design.md §1.3). */
export function Divider({
  orientation = "horizontal",
  className,
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  return (
    <hr
      aria-hidden="true"
      className={cn(
        "border-0 bg-line",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
    />
  );
}
