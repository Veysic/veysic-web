export type Testimonial = {
  name: string;
  rating: number;
  service: string;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "María del Carmen R.",
    rating: 5,
    service: "Fisioterapia",
    text: "Llegué con una lumbalgia que arrastraba desde hacía meses y en pocas sesiones noté una mejoría enorme. Luis me explicó todo el proceso y me dio pautas para casa. Trato cercano y muy profesional.",
  },
  {
    name: "Javier M.",
    rating: 5,
    service: "Entrenamiento Personal",
    text: "Entreno en el grupo reducido dos veces por semana y la diferencia con un gimnasio normal es abismal. Nunca somos más de 5 personas, así que Gonzalo corrige la técnica de cada ejercicio en persona.",
  },
  {
    name: "Ana Belén S.",
    rating: 5,
    service: "Podología",
    text: "Fui por un dolor en el talón que no me dejaba correr y me hicieron un estudio de la pisada muy completo. Ahora entreno sin molestias. Muy recomendable, se nota que saben lo que hacen.",
  },
  {
    name: "Rocío G.",
    rating: 5,
    service: "Fisioterapia Avanzada",
    text: "La sesión con ecografía y fisioterapia invasiva me solucionó una tendinopatía que llevaba arrastrando un año. Luis fue muy claro explicando el diagnóstico y el plan de tratamiento.",
  },
  {
    name: "Pedro A.",
    rating: 5,
    service: "Entrenamiento Dúo",
    text: "Entrenamos mi pareja y yo juntos y la experiencia ha sido genial. El precio del bono dúo compensa mucho y el entrenador siempre está pendiente de los dos. Instalaciones muy cuidadas.",
  },
];
