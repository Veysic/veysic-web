export type TeamMember = {
  slug: string;
  name: string;
  initials: string;
  role: string;
  specialties: string[];
  bio: string;
};

export const team: TeamMember[] = [
  {
    slug: "luis",
    name: "Luis",
    initials: "LU",
    role: "Fisioterapeuta y Entrenador Personal",
    specialties: ["Fisioterapia invasiva", "Readaptación deportiva", "Entrenamiento de fuerza"],
    bio: "Fisioterapeuta especializado en readaptación de lesiones deportivas y fisioterapia invasiva ecoguiada. Combina el trabajo clínico con la planificación de entrenamiento para acompañar a cada paciente desde el dolor hasta el rendimiento.",
  },
  {
    slug: "gonzalo",
    name: "Gonzalo",
    initials: "GO",
    role: "Fisioterapeuta y Entrenador Personal",
    specialties: ["Terapia manual", "Punción seca", "Entrenamiento funcional"],
    bio: "Especializado en terapia manual y punción seca para el tratamiento de dolor musculoesquelético. Diseña programas de entrenamiento funcional que ayudan a sus pacientes a recuperar movilidad y prevenir recaídas.",
  },
  {
    slug: "rafael",
    name: "Rafael Rayo Martín",
    initials: "RR",
    role: "Podólogo",
    specialties: ["Podología deportiva", "Estudio biomecánico de la pisada", "Quiropodia"],
    bio: "Podólogo especializado en el estudio biomecánico de la pisada y en podología deportiva. Realiza una exploración completa del pie para detectar la causa real de cada molestia y así prevenir lesiones y mejorar el rendimiento de corredores y deportistas.",
  },
];
