import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    title: "Atención personalizada",
    description: "Grupos reducidos de máximo 5 personas para que cada sesión sea realmente individual.",
    icon: (
      <path
        d="M12 21c-3-2.2-8-5.7-8-10.2A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 8 4.8C20 15.3 15 18.8 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Triple especialidad",
    description: "Fisioterapia, entrenamiento personal y podología en un mismo centro, con un enfoque integral.",
    icon: (
      <>
        <circle cx="7" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="16.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    title: "Profesionales especializados",
    description: "Equipo de fisioterapeutas y entrenadores titulados, con formación específica y actualizada.",
    icon: (
      <path
        d="M12 3 4 6.5v5c0 4.7 3.3 8.7 8 9.5 4.7-.8 8-4.8 8-9.5v-5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Horario amplio",
    description: "De 5:30h a 21:00h de lunes a viernes, para adaptarnos a tu día a día.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
];

export default function WhyVeysic() {
  return (
    <section className="bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-mint-600">
            Por qué elegir Veysic
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Salud y rendimiento, con un trato que marca la diferencia
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <ScrollReveal key={reason.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint-50 text-mint-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    {reason.icon}
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {reason.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
