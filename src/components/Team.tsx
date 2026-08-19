import { team } from "@/data/team";
import ScrollReveal from "./ScrollReveal";

export default function Team() {
  return (
    <section id="equipo" className="bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-mint-600">
            El equipo
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Fisioterapeutas y entrenadores en los que puedes confiar
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <ScrollReveal key={member.slug} delay={i * 100}>
              <div className="flex h-full flex-col items-center rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-sm">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 to-navy-950 font-display text-2xl font-bold text-white ring-4 ring-mint-100">
                  {member.initials}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-navy-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-mint-600">
                  {member.role}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {member.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-navy-600">
                  {member.bio}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
