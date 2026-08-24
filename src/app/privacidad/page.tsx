import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Política de privacidad de ${site.name}, centro de fisioterapia, entrenamiento personal y podología en Sevilla.`,
};

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
          <h1 className="text-3xl font-bold text-cream-100">
            Política de privacidad
          </h1>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
            <p>
              En {site.name} nos comprometemos a proteger la privacidad de los
              usuarios de nuestro sitio web y de nuestros pacientes y clientes,
              de conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley
              Orgánica 3/2018 de Protección de Datos Personales y garantía de
              los derechos digitales (LOPDGDD).
            </p>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Responsable del tratamiento
              </h2>
              <p className="mt-2">
                {site.name}, con domicilio en {site.address.full} y contacto en{" "}
                {site.emails.luis}, es el responsable del tratamiento de los
                datos personales facilitados a través de este sitio web.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Finalidad del tratamiento
              </h2>
              <p className="mt-2">
                Los datos facilitados a través del formulario de contacto se
                utilizan exclusivamente para responder a tu consulta, gestionar
                la solicitud de información sobre nuestros servicios y, en su
                caso, gestionar la relación como paciente o cliente del centro.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Legitimación
              </h2>
              <p className="mt-2">
                La base legal para el tratamiento de tus datos es el
                consentimiento que otorgas al enviar el formulario de contacto,
                así como la ejecución de la relación contractual en el caso de
                pacientes y clientes del centro.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Conservación de los datos
              </h2>
              <p className="mt-2">
                Los datos se conservarán durante el tiempo necesario para
                atender tu solicitud y, en su caso, durante los plazos legales
                exigidos para la actividad sanitaria y deportiva.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Derechos de las personas usuarias
              </h2>
              <p className="mt-2">
                Puedes ejercer tus derechos de acceso, rectificación,
                supresión, oposición, limitación y portabilidad enviando un
                email a {site.emails.luis}, indicando el derecho que deseas
                ejercer.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Seguridad
              </h2>
              <p className="mt-2">
                {site.name} adopta las medidas técnicas y organizativas
                necesarias para garantizar la seguridad de los datos personales
                y evitar su alteración, pérdida o acceso no autorizado.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
