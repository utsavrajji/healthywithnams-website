import { MessageCircle } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/brand";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.shortCoachName} on WhatsApp`}
      className="fixed bottom-4 right-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0B3D2E] text-[#8CF665] shadow-lg ring-2 ring-[#8CF665]/60 transition-transform duration-200 hover:scale-105 hover:bg-[#073B2C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">Book Consultation on WhatsApp</span>
    </a>
  );
}
