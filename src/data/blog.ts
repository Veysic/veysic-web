export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  author: string;
  readTime: string;
  image: string;
  imageAlt: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "como-prevenir-el-dolor-de-espalda",
    title: "Cómo prevenir el dolor de espalda en el día a día",
    excerpt:
      "El dolor de espalda es una de las consultas más frecuentes en nuestra clínica. Te contamos las causas más comunes y qué hábitos pueden ayudarte a prevenirlo.",
    date: "2026-06-02",
    dateLabel: "2 de junio de 2026",
    author: "Luis",
    readTime: "5 min de lectura",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Persona sujetándose la zona lumbar por dolor de espalda",
    content: [
      "El dolor de espalda, y en concreto el dolor lumbar, es uno de los motivos de consulta más habituales en fisioterapia. La mayoría de los casos no se deben a una lesión grave, sino a una combinación de malos hábitos posturales, falta de movilidad y debilidad de la musculatura estabilizadora del tronco.",
      "Pasar muchas horas sentado, cargar peso de forma incorrecta o mantener posturas mantenidas sin pausas son factores que, con el tiempo, sobrecargan la zona lumbar. A esto se suma, en muchos casos, un nivel bajo de actividad física que debilita la musculatura profunda encargada de proteger la columna.",
      "En Veysic solemos recomendar tres pilares básicos para prevenir el dolor de espalda: mantener una actividad física regular que incluya trabajo de fuerza y movilidad, cuidar la ergonomía en el puesto de trabajo, y no ignorar las molestias leves esperando a que se conviertan en un problema mayor.",
      "Si el dolor ya está presente, lo más recomendable es acudir a una valoración fisioterapéutica. Un diagnóstico correcto permite diseñar un plan de tratamiento específico, en lugar de aplicar soluciones genéricas que no siempre abordan la causa real del problema.",
      "En nuestras sesiones de Fisioterapia Esencial y Avanzada combinamos terapia manual con ejercicio terapéutico, para no solo aliviar el dolor sino trabajar sobre la causa que lo genera y reducir el riesgo de que vuelva a aparecer.",
    ],
  },
  {
    slug: "beneficios-del-entrenamiento-funcional",
    title: "Beneficios del entrenamiento funcional para tu día a día",
    excerpt:
      "El entrenamiento funcional trabaja movimientos, no solo músculos aislados. Descubre por qué es una de las formas más eficaces de mejorar tu calidad de vida.",
    date: "2026-05-14",
    dateLabel: "14 de mayo de 2026",
    author: "Gonzalo",
    readTime: "4 min de lectura",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Persona realizando un ejercicio de entrenamiento funcional con kettlebell",
    content: [
      "El entrenamiento funcional se basa en trabajar patrones de movimiento -empujar, tirar, agacharse, girar, caminar- en lugar de aislar músculos concretos como en las máquinas tradicionales. El objetivo es que la fuerza y la movilidad que ganas en el gimnasio se traduzcan directamente en tu día a día.",
      "Este tipo de entrenamiento es especialmente útil para mejorar la estabilidad articular, la coordinación y el equilibrio, aspectos que reducen el riesgo de lesión tanto en el deporte como en actividades cotidianas como subir escaleras, cargar la compra o jugar con los niños.",
      "Otra de sus ventajas es que se adapta a cualquier nivel: los ejercicios se pueden progresar o regresar según la condición física de cada persona, algo que trabajamos especialmente en nuestras sesiones de grupo reducido, donde el entrenador puede ajustar cada ejercicio de forma individual.",
      "En Veysic integramos el entrenamiento funcional dentro de nuestros programas de entrenamiento individual, en dúo y en grupo, siempre supervisados por profesionales con formación en fisioterapia, lo que nos permite entrenar de forma segura incluso en personas con antecedentes de lesión.",
    ],
  },
  {
    slug: "cuidado-del-pie-en-corredores",
    title: "Cuidado del pie en corredores: claves para evitar lesiones",
    excerpt:
      "Correr es una de las actividades más completas, pero también una de las que más exige a nuestros pies. Te contamos cómo cuidarlos para seguir disfrutando de tu deporte.",
    date: "2026-04-22",
    dateLabel: "22 de abril de 2026",
    author: "Rafael",
    readTime: "6 min de lectura",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Piernas y zapatillas de una persona corriendo al aire libre",
    content: [
      "El pie es la base de apoyo en la carrera y absorbe, en cada zancada, fuerzas de varias veces el peso corporal. No es de extrañar que buena parte de las lesiones en corredores, desde la fascitis plantar hasta las tendinopatías de Aquiles, tengan su origen en un mal apoyo del pie.",
      "Un estudio biomecánico de la pisada permite identificar si existen desequilibrios, apoyos incorrectos o alteraciones estructurales que puedan estar sobrecargando determinadas zonas del pie o de la cadena muscular ascendente. A partir de ahí, se puede recomendar el calzado adecuado o, en algunos casos, el uso de plantillas personalizadas.",
      "Además de la valoración podológica, es importante cuidar aspectos como la progresión del volumen de entrenamiento, el cambio periódico de calzado deportivo y el trabajo de fuerza específico del pie y el tobillo, que ayuda a prevenir lesiones por sobreuso.",
      "En nuestra consulta de podología realizamos una exploración completa de la pisada y, cuando es necesario, coordinamos el tratamiento con el equipo de fisioterapia para abordar tanto el origen del problema en el pie como sus posibles repercusiones en rodilla, cadera o espalda.",
      "Si eres corredor y notas molestias recurrentes en el pie, no esperes a que se conviertan en una lesión crónica: una valoración a tiempo puede ahorrarte semanas sin poder entrenar.",
    ],
  },
];
