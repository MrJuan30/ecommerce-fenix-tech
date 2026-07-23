import { Marquee } from "@/components/motion/Marquee";

/**
 * Brands Marquee — design.md §2.14 (A13) / home.md §6.
 * Text-based wordmarks (Sora 700, 24px, letterspaced — no logo files),
 * slow infinite 40s loop, opacity-60 → full ink on hover. Duplicate is
 * aria-hidden inside Marquee; reduced-motion → static wrapped row.
 */

const BRANDS = [
  "ASUS",
  "MSI",
  "GIGABYTE",
  "AMD",
  "INTEL",
  "CORSAIR",
  "SAMSUNG",
  "LG",
] as const;

export function BrandsMarquee() {
  return (
    <section aria-label="Marcas aliadas" className="bg-surface py-16">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <p className="text-eyebrow text-center">
          TRABAJAMOS CON LAS MEJORES MARCAS
        </p>
        <Marquee speed={40} pauseOnHover={false} className="mt-8">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="select-none text-2xl font-bold tracking-[0.14em] text-ink opacity-60 transition-opacity duration-300 hover:opacity-100"
            >
              {brand}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
