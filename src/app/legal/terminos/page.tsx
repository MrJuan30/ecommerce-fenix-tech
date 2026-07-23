import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones de uso y compra en Fenix Tech: precios, disponibilidad, garantías, envíos y devoluciones.",
  robots: { index: true, follow: false },
};

export default function TerminosPage() {
  return (
    <>
      <Container className="max-w-3xl pb-24 pt-16">
        <Reveal>
          <h1 className="text-h1 text-ink">Términos y condiciones</h1>
          <p className="mt-3 text-small text-muted">
            Última actualización: enero de 2025
          </p>

          <div className="mt-10 space-y-6 text-body text-muted">
            <p>
              Al usar este sitio y realizar pedidos en Fenix Tech aceptas los
              siguientes términos. Fenix Tec opera desde el Centro Comercial
              Unilago, Ak 15 #78-33, Chapinero, Bogotá.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Productos y precios</h2>
            <p>
              Todos los precios están expresados en pesos colombianos (COP) e
              incluyen IVA. Los precios y la disponibilidad pueden cambiar sin
              previo aviso; el precio final se confirma con tu asesor al momento
              de cerrar el pedido.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Pedidos y pagos</h2>
            <p>
              Los pedidos se confirman por WhatsApp con un asesor, quien acuerda
              contigo el medio de pago disponible. Ningún pedido se considera
              finalizado hasta su confirmación expresa por parte de Fenix Tech.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Envíos</h2>
            <p>
              Realizamos envíos a toda Colombia. El costo y el tiempo de entrega
              se calculan al confirmar tu pedido y dependen de la ciudad de
              destino. En Bogotá puedes recoger tu compra en nuestra tienda de
              Unilago.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Garantías</h2>
            <p>
              Todos los productos cuentan con garantía del fabricante,
              gestionada directamente por Fenix Tech. Los PCs ensamblados por
              nosotros tienen garantía adicional sobre el ensamble. La garantía
              no cubre daños por mal uso, modificaciones no autorizadas o daños
              físicos.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Devoluciones</h2>
            <p>
              Conforme a la ley colombiana, puedes ejercer el derecho de
              retracto dentro de los cinco (5) días hábiles siguientes a la
              entrega, siempre que el producto esté sin uso y en su empaque
              original.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Propiedad intelectual</h2>
            <p>
              El contenido de este sitio (textos, diseño y marca) pertenece a
              Fenix Tec. Las marcas de terceros (ASUS, MSI, AMD, Intel y otras)
              pertenecen a sus respectivos titulares.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Contacto</h2>
            <p>
              Para cualquier inquietud sobre estos términos escríbenos a
              ventas@fenixtech.com.co o al WhatsApp 315 714 4620.
            </p>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
