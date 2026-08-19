import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream-100 pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Fisioterapia · Entrenamiento Personal · Podología
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.12] text-navy-900 sm:text-5xl lg:text-[3.4rem]">
            Tu movimiento, tu salud,{" "}
            <em className="font-display italic text-emerald-600">
              nuestra especialidad
            </em>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal">
            En Veysic combinamos fisioterapia, entrenamiento personal y podología
            en un mismo centro de Sevilla, con atención de alta calidad en
            grupos poco masificados de máximo 5 personas.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-emerald-600"
            >
              Reservar cita
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-lg border border-navy-900 px-7 py-3.5 text-base font-semibold text-navy-900 transition-colors hover:border-emerald-600 hover:bg-emerald-600 hover:text-white"
            >
              Conocer servicios
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-cream-300 pt-8">
            <div>
              <p className="font-display text-2xl font-bold text-navy-900">3</p>
              <p className="text-sm text-charcoal">Profesionales titulados</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-navy-900">5</p>
              <p className="text-sm text-charcoal">Personas máximo por grupo</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-navy-900">5:30-21h</p>
              <p className="text-sm text-charcoal">Horario de lunes a viernes</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border-2 border-emerald-500/50 sm:-right-6 sm:-top-6" />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl ring-1 ring-cream-300 sm:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop"
              alt="Centro de entrenamiento y fisioterapia Veysic en Sevilla"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
