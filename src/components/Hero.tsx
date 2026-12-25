import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-background pt-32 pb-20 sm:pt-40 sm:pb-28">
      <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full" viewBox="0 0 1200 200" preserveAspectRatio="none" fill="none">
        <path d="M0 120 C 300 60, 500 190, 800 140 S 1100 40, 1200 30" stroke="white" strokeOpacity=".16" strokeWidth="1.2" />
        <path d="M0 150 C 280 100, 560 200, 840 150 S 1120 70, 1200 60" stroke="white" strokeOpacity=".09" strokeWidth="1" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Fisioterapia · Entrenamiento Personal · Podología
          </p>

          <h1 className="mt-5 text-4xl font-light leading-[1.1] tracking-tight text-cream-100 sm:text-5xl lg:text-[3.4rem]">
            Tu movimiento, tu salud,{" "}
            <span className="text-[#C8C8CC]">
              nuestra especialidad
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            En Veysic combinamos fisioterapia, entrenamiento personal y podología
            en un mismo centro de Sevilla, con atención de alta calidad en
            grupos poco masificados de máximo 5 personas.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-burgundy-600 px-7 py-3.5 text-base font-semibold text-[#1C1C1E] transition-colors hover:bg-burgundy-500"
            >
              Reservar cita
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-cream-100 px-7 py-3.5 text-base font-semibold text-cream-100 transition-colors hover:border-burgundy-600 hover:bg-burgundy-600 hover:text-[#1C1C1E]"
            >
              Conocer servicios
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-cream-300 pt-8">
            <div>
              <p className="text-2xl font-bold text-cream-100">3</p>
              <p className="text-sm text-muted">Profesionales titulados</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cream-100">5</p>
              <p className="text-sm text-muted">Personas máximo por grupo</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cream-100">5:30-21h</p>
              <p className="text-sm text-muted">Horario de lunes a viernes</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-white/15 sm:-right-6 sm:-top-6" />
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
