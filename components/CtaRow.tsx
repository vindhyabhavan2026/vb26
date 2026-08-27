"use client";

import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";
import { links } from "@/lib/site";
import { trackEvent } from "@/lib/track";

type Variant = "default" | "all";

// WhatsApp green passes WCAG AA 4.5:1 contrast with white (#ffffff).
// #25D366 (original) fails at 1.98:1; #0f7a6e passes at 5.22:1.
const WA_GREEN = "bg-[#0f7a6e] hover:bg-[#0d6960]";

export default function CtaRow({ variant = "default", centered = false }: { variant?: Variant; centered?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3${centered ? " justify-center" : ""}`}>
      <a
        href={links.call}
        className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
        onClick={() => trackEvent("call_click", { phone_number: "+971568580788", cta_label: "cta_row" })}
      >
        <Phone size={18} aria-hidden /> Call now
      </a>
      <a
        href={links.whatsappOrder}
        className={`inline-flex items-center gap-2 rounded-2xl ${WA_GREEN} text-white px-5 py-3 font-medium transition-colors`}
        onClick={() => trackEvent("whatsapp_order_click", { cta_label: "cta_row" })}
      >
        <MessageCircle size={18} aria-hidden /> WhatsApp
      </a>
      <a
        href={links.maps}
        className="inline-flex items-center gap-2 rounded-2xl bg-saffron hover:brightness-95 text-maroon px-5 py-3 font-medium transition-colors"
        onClick={() => trackEvent("directions_click", { cta_label: "cta_row" })}
      >
        <MapPin size={18} aria-hidden /> Directions
      </a>
      {variant === "all" && (
        <a
          href={links.email}
          className="inline-flex items-center gap-2 rounded-2xl bg-charcoal hover:opacity-90 text-white px-5 py-3 font-medium transition-colors"
        >
          <Mail size={18} aria-hidden /> Email
        </a>
      )}
    </div>
  );
}
