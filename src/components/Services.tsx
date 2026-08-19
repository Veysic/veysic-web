import Image from "next/image";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import ScrollReveal from "./ScrollReveal";

export default function Services() {
  return (
    <section id="servicios" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-mint-600">
            Nuestros servicios
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Todo lo que necesitas para moverte mejor
          </h2>
          <p className="mt-4 text-navy-600">
            Tres especialidades, un mismo equipo, un objetivo: tu bienestar.
          </p>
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
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-4 text-navy-600 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-navy-700">
                        <svg
                          className="mt-0.5 h-5 w-5 flex-none text-mint-500"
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

                  <div className="mt-7 overflow-hidden rounded-2xl border border-navy-100">
                    <table className="w-full text-left text-sm">
                      <tbody>
                        {service.prices.map((row, idx) => (
                          <tr
                            key={row.label}
                            className={idx % 2 === 0 ? "bg-sand-50" : "bg-white"}
                          >
                            <td className="px-4 py-3">
                              <p className="font-medium text-navy-900">{row.label}</p>
                              {row.detail && (
                                <p className="mt-0.5 text-xs text-navy-500">{row.detail}</p>
                              )}
                            </td>
                            <td className="px-4 py-3 text-right align-top font-display text-base font-bold text-mint-600 whitespace-nowrap">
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
                    className="mt-7 inline-flex items-center justify-center rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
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
