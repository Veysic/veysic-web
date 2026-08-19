import { testimonials } from "@/data/testimonials";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-amber-400"
          aria-hidden="true"
        >
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.7l-5.2 2.9 1-5.8-4.2-4.1 5.8-.8L10 1.6Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Testimonios"
            title="Lo que dicen nuestros pacientes y clientes"
          />
          <div className="mx-auto -mt-1 flex items-center justify-center gap-2">
            <Stars rating={5} />
            <span className="text-sm font-medium text-charcoal">
              Basado en nuestras reseñas de Google
            </span>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-2xl border border-cream-300 bg-white p-6 shadow-sm">
                <Stars rating={t.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-5 border-t border-cream-300 pt-4">
                  <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                  <p className="text-xs font-medium text-emerald-600">{t.service}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
