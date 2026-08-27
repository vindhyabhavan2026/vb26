import { Phone, MessageCircle, MapPin, BookOpen } from "lucide-react";
import { links, site } from "@/lib/site";

export default function StickyMobileCta() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-maroon border-t-2 border-saffron/40 shadow-[0_-4px_16px_rgba(0,0,0,0.2)]"
    >
      <div className="grid grid-cols-4">
        <a
          href={links.call}
          aria-label={`Call ${site.phonePrimaryDisplay}`}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] py-3 text-cream text-xs font-medium hover:bg-white/10 active:bg-white/10 transition-colors"
        >
          <Phone size={20} aria-hidden />
          Call
        </a>
        <a
          href={links.whatsappOrder}
          aria-label="Order on WhatsApp"
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] py-3 text-cream text-xs font-medium hover:bg-white/10 active:bg-white/10 transition-colors"
        >
          <MessageCircle size={20} aria-hidden />
          WhatsApp
        </a>
        <a
          href={links.maps}
          aria-label="Get directions to Vindhya Bhavan"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] py-3 text-cream text-xs font-medium hover:bg-white/10 active:bg-white/10 transition-colors"
        >
          <MapPin size={20} aria-hidden />
          Directions
        </a>
        <a
          href="/menu/"
          aria-label="View menu"
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] py-3 text-cream text-xs font-medium hover:bg-white/10 active:bg-white/10 transition-colors"
        >
          <BookOpen size={20} aria-hidden />
          Menu
        </a>
      </div>
    </nav>
  );
}
