export const site = {
  name: "Veysic",
  tagline: "Fisioterapia, entrenamiento personal y podología en Sevilla",
  description:
    "Centro de fisioterapia, entrenamiento personal y podología en Sevilla. Atención personalizada en grupos reducidos de máximo 5 personas. Reserva tu cita online.",
  url: "https://www.veysic.com",
  bookingUrl: "https://veysic-app-omega.vercel.app/reservar",
  address: {
    street: "Avda. Paseo de Europa 7-9",
    city: "Sevilla",
    postalCode: "41012",
    country: "España",
    full: "Avda. Paseo de Europa 7-9, 41012 Sevilla, España",
  },
  phone: "610 178 423",
  phoneHref: "tel:+34610178423",
  whatsappHref: "https://wa.me/34610178423",
  emails: {
    luis: "luis_garvey@hotmail.com",
    gonzalo: "gonzalo_garvey@hotmail.com",
  },
  hours: "Lunes a Viernes, de 5:30h a 21:00h",
  social: {
    instagram: "https://www.instagram.com/veysic",
    facebook: "https://www.facebook.com/veysic",
    whatsapp: "https://wa.me/34610178423",
  },
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Avda.+Paseo+de+Europa+7-9,+41012+Sevilla,+Espa%C3%B1a&output=embed",
  foundedYear: 2024,
} as const;

export const navLinks = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Equipo", href: "/#equipo" },
  { label: "Blog", href: "/#blog" },
  { label: "Contacto", href: "/#contacto" },
];
