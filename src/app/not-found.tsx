import { Button } from "@/components/ui/Button";

/**
 * 404 — design.md §6 (verbatim Spanish copy).
 */
export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-site flex-col items-center px-5 py-32 text-center md:px-8">
      <h1 className="text-h1 text-ink">Esta página despegó sin nosotros.</h1>
      <p className="mt-4 max-w-md text-body text-muted">
        La ruta que buscas no existe o fue movida. Te llevamos de vuelta a la
        acción.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button href="/">Volver al inicio</Button>
        <Button href="/productos" variant="secondary">
          Explorar productos
        </Button>
      </div>
    </div>
  );
}
