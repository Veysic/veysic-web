import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2400&auto=format&fit=crop"
          alt="Centro de entrenamiento y fisioterapia Veysic en Sevilla"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/75 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-mint-400/40 bg-mint-500/10 px-4 py-1.5 text-sm font-medium text-mint-300">
            Fisioterapia · Entrenamiento Personal · Podología
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Tu movimiento, tu salud,
            <span className="text-mint-400"> nuestra especialidad</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
            En Veysic combinamos fisioterapia, entrenamiento personal y podología
            en un mismo centro de Sevilla, con atención de alta calidad en
            grupos poco masificados de máximo 5 personas.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-mint-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-mint-500/30 transition-colors hover:bg-mint-600"
            >
              Reservar cita
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              Conocer servicios
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-8 text-navy-100">
            <div>
              <p className="font-display text-2xl font-bold text-white">3</p>
              <p className="text-sm">Profesionales titulados</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">5</p>
              <p className="text-sm">Personas máximo por grupo</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">5:30-21h</p>
              <p className="text-sm">Horario de lunes a viernes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
