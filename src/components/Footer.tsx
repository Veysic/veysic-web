import Link from "next/link";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-gold-500/15 bg-background text-white/70">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Centro de fisioterapia, entrenamiento personal y podología en
              Sevilla. Atención de calidad en grupos reducidos.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navegación
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-burgundy-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contacto
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>{site.address.full}</li>
              <li>
                <a href={site.phoneHref} className="hover:text-burgundy-400">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.emails.luis}`} className="hover:text-burgundy-400">
                  {site.emails.luis}
                </a>
              </li>
              <li>{site.hours}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Reservas
            </h4>
            <p className="mt-4 text-sm">
              Reserva tu cita online en cualquier momento.
            </p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-burgundy-600 px-5 py-2.5 text-sm font-semibold text-[#1C1C1E] hover:bg-burgundy-500"
            >
              Reservar cita
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <Link href="/aviso-legal" className="hover:text-burgundy-400">
              Aviso legal
            </Link>
            <Link href="/privacidad" className="hover:text-burgundy-400">
              Política de privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
