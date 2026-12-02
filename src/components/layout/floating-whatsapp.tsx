import { MessageCircle } from "lucide-react";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with davaeasy on WhatsApp"
      className="fixed bottom-5 right-4 z-30 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-[#073b1c] shadow-lift transition hover:scale-105 sm:right-6">
      <MessageCircle className="h-6 w-6" aria-hidden />
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
