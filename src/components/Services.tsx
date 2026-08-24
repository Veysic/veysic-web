import Image from "next/image";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="servicios" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Nuestros servicios"
            title="Todo lo que necesitas para moverte mejor"
            description="Tres especialidades, un mismo equipo, un objetivo: tu bienestar."
          />
        </ScrollReveal>

        <div className="mt-16 flex flex-col gap-16">
          {services.map((service, i) => (
            <ScrollReveal key={service.slug} delay={i * 80}>
              <div
                id={service.slug}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg ring-1 ring-cream-300">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-cream-100 sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-4 text-muted leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-cream-100">
                        <svg
                          className="mt-0.5 h-5 w-5 flex-none text-burgundy-600"
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M5 10.5 8.5 14 15 6.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 overflow-hidden rounded-2xl border border-cream-300">
                    <table className="w-full text-left text-sm">
                      <tbody>
                        {service.prices.map((row, idx) => (
                          <tr
                            key={row.label}
                            className={idx % 2 === 0 ? "bg-surface" : "bg-background"}
                          >
                            <td className="px-4 py-3">
                              <p className="font-medium text-cream-100">{row.label}</p>
                              {row.detail && (
                                <p className="mt-0.5 text-xs text-muted">{row.detail}</p>
                              )}
                            </td>
                            <td className="px-4 py-3 text-right align-top font-display text-base font-bold text-burgundy-600 whitespace-nowrap">
                              {row.price}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center justify-center rounded-lg bg-burgundy-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-burgundy-500"
                  >
                    Reservar {service.name.toLowerCase()}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
