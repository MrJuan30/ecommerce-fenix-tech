import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Política de privacidad y tratamiento de datos",
  description:
    "Conoce cómo Fenix Tech recolecta, usa y protege tus datos personales conforme a la Ley 1581 de 2012 (Habeas Data) de Colombia.",
  robots: { index: true, follow: false },
};

export default function PrivacidadPage() {
  return (
    <>
      <Container className="max-w-3xl pb-24 pt-16">
        <Reveal>
          <h1 className="text-h1 text-ink">
            Política de privacidad y tratamiento de datos
          </h1>
          <p className="mt-3 text-small text-muted">
            Última actualización: enero de 2025
          </p>

          <div className="mt-10 space-y-6 text-body text-muted">
            <p>
              En Fenix Tech (en adelante &quot;Fenix Tec&quot;), con domicilio
              en Ak 15 #78-33, Centro Comercial Unilago, Chapinero, Bogotá,
              tratamos tus datos personales conforme a la Ley 1581 de 2012 y el
              Decreto 1377 de 2013. Esta política explica qué datos
              recolectamos, para qué y cuáles son tus derechos.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Datos que recolectamos</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Nombre completo, correo electrónico, teléfono, ciudad y
                dirección, únicamente cuando los ingresas en nuestros
                formularios de contacto o checkout.
              </li>
            </ul>

            <h2 className="text-h2 pt-4 text-ink">Finalidad del tratamiento</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Gestionar y confirmar tus pedidos.</li>
              <li>Responder tus solicitudes de asesoría.</li>
              <li>Coordinar entregas y garantías.</li>
              <li>
                Enviarte información comercial solo si la aceptas expresamente.
              </li>
            </ul>

            <h2 className="text-h2 pt-4 text-ink">Tus derechos</h2>
            <p>
              Como titular puedes conocer, actualizar, rectificar y suprimir tus
              datos, y revocar la autorización en cualquier momento, escribiendo
              a ventas@fenixtech.com.co o al WhatsApp 315 714 4620. Atenderemos
              tu solicitud en máximo quince (15) días hábiles.
            </p>

            <h2 className="text-h2 pt-4 text-ink">
              Seguridad y conservación
            </h2>
            <p>
              Tus datos se almacenan de forma segura, no se venden ni se
              comparten con terceros ajenos a la gestión de tu pedido, y se
              conservan solo mientras sea necesario para las finalidades
              descritas o mientras la ley lo exija.
            </p>

            <h2 className="text-h2 pt-4 text-ink">Vigencia</h2>
            <p>
              Esta política rige desde su publicación. Cualquier cambio se
              anunciará en esta página.
            </p>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
