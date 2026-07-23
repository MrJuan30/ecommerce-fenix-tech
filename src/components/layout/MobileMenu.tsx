"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Mobile menu — design.md §3/§5: drawer from the right, 85% width
 * (max 380px), dark rgba(17,17,17,.92) + backdrop-blur — NOT fullscreen.
 * Stacked links with ≥44px targets, WhatsApp CTA at the bottom.
 */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Menú"
      panelClassName="w-[85%] max-w-[380px] border-l border-white/10 bg-[rgba(17,17,17,.92)] text-white backdrop-blur-xl [&>div:first-child]:border-white/10 [&_h2]:text-white [&_button]:text-white"
    >
      <nav aria-label="Navegación móvil" className="flex h-full flex-col">
        <ul className="flex flex-col px-4 py-4">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-card px-4 py-3 text-base font-medium transition-colors duration-300",
                    active
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto border-t border-white/10 p-6">
          <a
            href={buildWhatsAppLink("Hola Fenix Tech, quiero más información.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 font-semibold text-white transition-colors duration-300 hover:bg-accent-pressed"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Escríbenos por WhatsApp
          </a>
          <p className="mt-4 text-center text-xs text-white/50">
            {BUSINESS.location} · {BUSINESS.address}
          </p>
        </div>
      </nav>
    </Drawer>
  );
}
