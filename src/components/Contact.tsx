"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const serviceOptions = [
  "Fisioterapia Esencial",
  "Fisioterapia Avanzada",
  "Entrenamiento Individual",
  "Entrenamiento Dúo",
  "Entrenamiento Grupo",
  "Podología",
  "Otro",
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Hablemos de tu próximo paso"
            description="Escríbenos y te ayudamos a elegir el servicio más adecuado para ti."
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <ScrollReveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-cream-300 bg-surface p-7 shadow-md sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-cream-100">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="mt-1.5 w-full rounded-lg border border-cream-400 px-4 py-2.5 text-sm text-cream-100 outline-none focus:border-burgundy-500 focus:ring-2 focus:ring-burgundy-100"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-cream-100">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="mt-1.5 w-full rounded-lg border border-cream-400 px-4 py-2.5 text-sm text-cream-100 outline-none focus:border-burgundy-500 focus:ring-2 focus:ring-burgundy-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="text-sm font-medium text-cream-100">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="mt-1.5 w-full rounded-lg border border-cream-400 px-4 py-2.5 text-sm text-cream-100 outline-none focus:border-burgundy-500 focus:ring-2 focus:ring-burgundy-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="text-sm font-medium text-cream-100">
                    Servicio de interés
                  </label>
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    required
                    className="mt-1.5 w-full rounded-lg border border-cream-400 bg-surface px-4 py-2.5 text-sm text-cream-100 outline-none focus:border-burgundy-500 focus:ring-2 focus:ring-burgundy-100"
                  >
                    <option value="" disabled>
                      Selecciona un servicio
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-medium text-cream-100">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-1.5 w-full rounded-lg border border-cream-400 px-4 py-2.5 text-sm text-cream-100 outline-none focus:border-burgundy-500 focus:ring-2 focus:ring-burgundy-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-burgundy-600 px-6 py-3.5 text-sm font-semibold text-[#1C1C1E] transition-colors hover:bg-burgundy-500 disabled:opacity-60 sm:w-auto"
              >
                {status === "loading" ? "Enviando..." : "Enviar mensaje"}
              </button>

              {status === "success" && (
                <p className="mt-4 text-sm font-medium text-burgundy-700">
                  ¡Gracias! Hemos recibido tu mensaje y te contactaremos pronto.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 text-sm font-medium text-red-400">
                  Ha ocurrido un error al enviar el mensaje. Inténtalo de nuevo o
                  escríbenos por WhatsApp.
                </p>
              )}
            </form>
          </ScrollReveal>

          <ScrollReveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl border border-gold-500/15 bg-burgundy-950 p-7 text-white">
                <h3 className="text-lg font-semibold text-white">Datos de contacto</h3>
                <ul className="mt-5 space-y-4 text-sm text-white/85">
                  <li className="flex items-start gap-3">
                    <IconPin />
                    <span>{site.address.full}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconPhone />
                    <a href={site.phoneHref} className="hover:text-burgundy-400">
                      {site.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconMail />
                    <div className="flex flex-col">
                      <a href={`mailto:${site.emails.luis}`} className="hover:text-burgundy-400">
                        {site.emails.luis}
                      </a>
                      <a href={`mailto:${site.emails.gonzalo}`} className="hover:text-burgundy-400">
                        {site.emails.gonzalo}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconClock />
                    <span>{site.hours}</span>
                  </li>
                </ul>

                <div className="mt-6 flex gap-3 border-t border-white/15 pt-6">
                  <SocialIcon href={site.social.instagram} label="Instagram">
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
                  </SocialIcon>
                  <SocialIcon href={site.social.facebook} label="Facebook">
                    <path
                      d="M14.5 8.5H16V5.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.5V15h2.3v7h2.9v-7h2.4l.4-2.7h-2.8v-2c0-.8.2-1.3 1.5-1.3Z"
                      fill="currentColor"
                    />
                  </SocialIcon>
                  <SocialIcon href={site.social.whatsapp} label="WhatsApp">
                    <path
                      d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.3A9 9 0 1 0 12 3Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M8.5 8.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.4.2.5.7 1.6.7 1.7.1.1.1.3 0 .4-.1.2-.1.3-.3.5-.1.1-.3.3-.4.4-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1.2-.2.7-.8.9-1.1.2-.2.4-.2.6-.1.2.1 1.5.7 1.8.8.3.1.4.2.5.3.1.2.1.9-.2 1.6-.3.7-1.6 1.4-2.2 1.4-.6.1-1.1.1-3.7-1-2.1-.9-3.6-3.1-3.8-3.4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.9.8-2.1Z"
                      fill="currentColor"
                    />
                  </SocialIcon>
                </div>
              </div>

              <div className="min-h-[220px] flex-1 overflow-hidden rounded-2xl border border-cream-300 shadow-sm">
                <iframe
                  title="Ubicación de Veysic en Sevilla"
                  src={site.mapsEmbedSrc}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[220px] w-full border-0"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function IconPin() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="mt-0.5 flex-none text-burgundy-400" aria-hidden="true">
      <path d="M10 18s6-5.1 6-9.8A6 6 0 0 0 4 8.2C4 12.9 10 18 10 18Z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="mt-0.5 flex-none text-burgundy-400" aria-hidden="true">
      <path d="M4 4.5c0-.6.4-1 1-1h2.2c.4 0 .8.3.9.7l.8 2.8c.1.4 0 .8-.3 1.1L7.4 9.3a12 12 0 0 0 5.3 5.3l1.2-1.2c.3-.3.7-.4 1.1-.3l2.8.8c.4.1.7.5.7.9V17c0 .6-.4 1-1 1h-1C9.9 18 4 12.1 4 5.5v-1Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="mt-0.5 flex-none text-burgundy-400" aria-hidden="true">
      <rect x="3" y="5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 6.5 10 11l6-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="mt-0.5 flex-none text-burgundy-400" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 6v4l2.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:text-[#1C1C1E] hover:bg-burgundy-500"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {children}
      </svg>
    </a>
  );
}
