const WHATSAPP_NUMBER = "34610178423";
const WHATSAPP_MESSAGE =
  "Hola, he visto vuestra web y me gustaría obtener más información sobre Veysic.";

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <span className="whatsapp-pulse-ring absolute inset-0 rounded-full bg-[#25D366]" />
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="relative"
      >
        <path
          d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.3A9 9 0 1 0 12 3Z"
          fill="white"
        />
        <path
          d="M8.5 8.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.4.2.5.7 1.6.7 1.7.1.1.1.3 0 .4-.1.2-.1.3-.3.5-.1.1-.3.3-.4.4-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1.2-.2.7-.8.9-1.1.2-.2.4-.2.6-.1.2.1 1.5.7 1.8.8.3.1.4.2.5.3.1.2.1.9-.2 1.6-.3.7-1.6 1.4-2.2 1.4-.6.1-1.1.1-3.7-1-2.1-.9-3.6-3.1-3.8-3.4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.9.8-2.1Z"
          fill="#25D366"
        />
      </svg>
    </a>
  );
}
