"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/media/Logo";
import { IconButton } from "@/components/ui/IconButton";
import { useCartCount, useCartStore } from "@/lib/cart/store";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

/**
 * Navbar — design.md A3: transparent → glass past 24px scroll
 * (backdrop-blur, bg-white/70, hairline border, resting shadow; 300ms).
 * Link hover: accent underline slides in from the left.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[80] transition-all duration-300 ease-expo",
          scrolled
            ? "border-b border-line bg-white/70 shadow-card backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-16 max-w-site items-center justify-between gap-6 px-5 md:px-8"
        >
          <Logo size="md" />

          {/* Desktop links (≥1024px) */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative py-2 text-sm font-medium transition-colors duration-300",
                      active ? "text-ink" : "text-muted hover:text-ink",
                      // Accent underline slides in from the left (A3)
                      "after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 after:ease-expo hover:after:w-full",
                      active && "after:w-full",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <CartButton />
            <IconButton
              label="Abrir menú"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden"
              aria-expanded={menuOpen}
            >
              <Menu className="size-5" aria-hidden="true" />
            </IconButton>
          </div>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

/**
 * Cart button with count badge — A3/A9: spring pop (stiffness 500,
 * damping 20) whenever the count increases. Opens the cart via the store.
 */
function CartButton() {
  const count = useCartCount();
  const openCart = useCartStore((state) => state.openCart);

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={count > 0 ? `Abrir carrito, ${count} productos` : "Abrir carrito"}
      className="relative inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-accent-soft"
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count} // re-mount on change → spring pop
            initial={{ scale: 1.35 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold tabular-nums text-white"
            aria-hidden="true"
          >
            {count > 99 ? "99+" : count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
