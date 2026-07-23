"use client";

import { Accordion } from "@/components/ui/Accordion";
import type { Product } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

function SpecsRows({ specs }: { specs: Product["specs"] }) {
  return (
    <dl>
      {specs.map((spec, index) => (
        <div
          key={spec.label}
          className={cn(
            "flex gap-4 border-b border-line px-4 py-3.5",
            index % 2 === 1 && "bg-surface",
          )}
        >
          <dt className="w-1/3 shrink-0 text-small text-muted">
            {spec.label}
          </dt>
          <dd className="text-small text-ink">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * SpecsTable — catalogo-productos.md Part 2 §3. Definition list with
 * alternating white/surface rows and 1px line borders on desktop; becomes an
 * Accordion (open by default) on mobile per responsive rules (design.md §3).
 */
export function SpecsTable({
  specs,
  className,
}: {
  specs: Product["specs"];
  className?: string;
}) {
  return (
    <div className={className}>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-card border border-line md:block">
        <SpecsRows specs={specs} />
      </div>
      {/* Mobile accordion */}
      <div className="md:hidden">
        <Accordion
          items={[
            {
              title: "Especificaciones",
              content: <SpecsRows specs={specs} />,
            },
          ]}
          defaultOpen={0}
        />
      </div>
    </div>
  );
}
