import { team } from "@/data/team";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

export default function Team() {
  return (
    <section id="equipo" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="El equipo"
            title="Fisioterapeutas, entrenadores y podólogo en los que puedes confiar"
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <ScrollReveal key={member.slug} delay={i * 100}>
              <div className="flex h-full flex-col items-center rounded-2xl border border-cream-300 border-b-2 border-b-transparent bg-surface p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-b-burgundy-500 hover:shadow-md">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-burgundy-700 to-burgundy-950 font-display text-2xl font-bold text-white ring-4 ring-gold-500/30">
                  {member.initials}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-cream-100">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-burgundy-600">
                  {member.role}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {member.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-background px-3 py-1 text-xs font-medium text-cream-100"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted">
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
