import { cn } from "@/lib/utils";

/** Site container — max-w 1320px, px-5 md:px-8 (design.md §1.3). */
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-site px-5 md:px-8", className)}>
      {children}
    </div>
  );
}
