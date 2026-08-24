import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: `Aviso legal de ${site.name}, centro de fisioterapia, entrenamiento personal y podología en Sevilla.`,
};

export default function AvisoLegalPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
          <h1 className="text-3xl font-bold text-cream-100">Aviso legal</h1>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
            <p>
              En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de
              la Sociedad de la Información y de Comercio Electrónico (LSSI-CE),
              se informa a los usuarios de los siguientes datos identificativos
              de {site.name}, titular de este sitio web.
            </p>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Datos identificativos
              </h2>
              <p className="mt-2">
                Denominación: {site.name}
                <br />
                Domicilio: {site.address.full}
                <br />
                Teléfono: {site.phone}
                <br />
                Email: {site.emails.luis}
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Objeto y ámbito de aplicación
              </h2>
              <p className="mt-2">
                El presente aviso legal regula el uso del sitio web{" "}
                {site.url}, que {site.name} pone a disposición de los usuarios
                con el fin de informar sobre sus servicios de fisioterapia,
                entrenamiento personal y podología.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Propiedad intelectual e industrial
              </h2>
              <p className="mt-2">
                Los contenidos del sitio web (textos, imágenes, marca y diseño)
                son titularidad de {site.name} o de terceros que han autorizado
                su uso, y están protegidos por la normativa de propiedad
                intelectual e industrial. Queda prohibida su reproducción o
                distribución total o parcial sin autorización expresa.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Responsabilidad
              </h2>
              <p className="mt-2">
                {site.name} no se hace responsable de los daños derivados de un
                uso inadecuado del sitio web ni de las interrupciones o errores
                técnicos que puedan producirse durante su funcionamiento.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-cream-100">
                Legislación aplicable
              </h2>
              <p className="mt-2">
                Este aviso legal se rige por la legislación española. Para
                cualquier controversia derivada del uso del sitio web, las
                partes se someten a los juzgados y tribunales de Sevilla.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
