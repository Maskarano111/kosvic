import { buildDirectWhatsAppUrl } from '../utils/booking';

export function FloatingWhatsApp() {
  const url = buildDirectWhatsAppUrl(
    'Hello Event By Koosvic! I would like to inquire about event styling.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Event By Koosvic on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-[#DFB13B]/50 bg-[#4B2410] px-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0 text-[#DFB13B] group-hover:text-white"
        aria-hidden="true"
      >
        <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.93.55 3.74 1.5 5.28L2 22l4.86-1.45A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2Zm5.82 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.45-.14-1.02-.33-1.76-.65-3.1-1.34-5.12-4.48-5.27-4.68-.15-.21-1.26-1.68-1.26-3.2 0-1.52.8-2.27 1.08-2.58.28-.31.62-.39.82-.39h.6c.19 0 .45-.07.7.53.26.62.88 2.15.96 2.31.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.41-.47.55-.16.15-.32.32-.14.63.18.31.81 1.34 1.74 2.17 1.2 1.07 2.21 1.4 2.52 1.55.31.16.49.13.67-.08.19-.21.78-.91.99-1.22.21-.31.42-.26.7-.15.29.1 1.82.86 2.13 1.01.31.16.52.23.6.36.08.13.08.76-.17 1.46Z" />
      </svg>
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp Us</span>
    </a>
  );
}
