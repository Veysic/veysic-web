export type PriceRow = {
  label: string;
  price: string;
  detail?: string;
};

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  includes: string[];
  prices: PriceRow[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "fisioterapia",
    name: "Fisioterapia",
    shortDescription:
      "Tratamiento personalizado del dolor y las lesiones, con técnicas avanzadas y ecografía.",
    description:
      "Valoramos, diagnosticamos y tratamos cada lesión de forma individual. Nuestro equipo de fisioterapeutas combina terapia manual, ecografía y técnicas invasivas para acelerar tu recuperación y evitar recaídas.",
    includes: [
      "Valoración y diagnóstico fisioterapéutico",
      "Terapia manual y punción seca",
      "Ecografía musculoesquelética",
      "Fisioterapia invasiva",
      "Plan de recuperación personalizado",
    ],
    prices: [
      { label: "Fisioterapia Esencial", price: "50€", detail: "sesión de 45 min" },
      {
        label: "Fisioterapia Avanzada",
        price: "65€",
        detail: "sesión de 45-75 min · incluye ecografía, fisioterapia invasiva y técnicas avanzadas",
      },
      { label: "Bono Fisioterapia Esencial · 10 sesiones", price: "450€" },
      { label: "Bono Fisioterapia Avanzada · 10 sesiones", price: "550€" },
    ],
    image:
      "https://images.unsplash.com/photo-1583911860205-72f8ac8ddcbe?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Fisioterapeuta tratando la rodilla de un paciente en camilla",
  },
  {
    slug: "entrenamiento-personal",
    name: "Entrenamiento Personal",
    shortDescription:
      "Entrenamiento individual, en dúo o en grupos reducidos de máximo 5 personas.",
    description:
      "Entrena con la supervisión de fisioterapeutas y entrenadores titulados. Diseñamos programas adaptados a tu nivel y objetivos, en sesiones individuales, en pareja o en grupos reducidos para que la atención sea siempre de calidad.",
    includes: [
      "Valoración física inicial",
      "Programación de entrenamiento personalizada",
      "Grupos de máximo 5 personas",
      "Seguimiento de progreso",
      "Entrenadores con formación en fisioterapia",
    ],
    prices: [
      { label: "Individual", price: "45€", detail: "por sesión" },
      { label: "Individual · Bono 10 sesiones", price: "400€" },
      { label: "Dúo", price: "45€", detail: "entre dos personas, por sesión" },
      {
        label: "Dúo · Mensualidad 2x/semana",
        price: "400€",
        detail: "entre los dos · 200€ por persona",
      },
      { label: "Grupo (máx. 5)", price: "15€", detail: "por sesión" },
      { label: "Grupo · Mensualidad 2x/semana", price: "96€", detail: "al mes" },
    ],
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Entrenador personal supervisando un ejercicio con mancuernas",
  },
  {
    slug: "podologia",
    name: "Podología",
    shortDescription:
      "Cuidado integral de la salud del pie, de la mano de profesionales especializados.",
    description:
      "Cuidamos la salud de tus pies con un enfoque preventivo y terapéutico: desde la exploración biomecánica hasta el tratamiento de patologías comunes, para que el dolor de pie no limite tu actividad diaria ni deportiva.",
    includes: [
      "Exploración y estudio biomecánico de la pisada",
      "Tratamiento de patologías del pie",
      "Quiropodia y cuidado de la piel y uñas",
      "Asesoramiento en calzado y plantillas",
    ],
    prices: [{ label: "Consulta de podología", price: "Consultar precios" }],
    image:
      "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Primer plano de los pies durante la carrera, cuidado podológico",
  },
];
