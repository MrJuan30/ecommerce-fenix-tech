"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { Checkbox, type CheckboxProps } from "@/components/ui/Checkbox";

/**
 * ConsentCheckbox — required data-treatment consent (carrito-checkout.md §3.1).
 * Verbatim Spanish label with accent link to /legal/privacidad. Forwards all
 * checkbox props (React Hook Form `register` spread compatible).
 */
export const ConsentCheckbox = forwardRef<
  HTMLInputElement,
  Omit<CheckboxProps, "label">
>(function ConsentCheckbox(props, ref) {
  return (
    <Checkbox
      ref={ref}
      label={
        <span className="text-muted">
          Acepto la{" "}
          <Link
            href="/legal/privacidad"
            className="text-accent underline-offset-4 transition-colors duration-300 hover:text-accent-pressed hover:underline"
          >
            política de tratamiento de datos personales
          </Link>{" "}
          de Fenix Tech (Ley 1581 de 2012).
        </span>
      }
      {...props}
    />
  );
});
