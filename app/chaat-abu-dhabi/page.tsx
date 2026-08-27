import type { Metadata } from "next";
import { Phone, MessageCircle, Clock, Leaf } from "lucide-react";
import { site, links } from "@/lib/site";
import { menu } from "@/app/menu/data";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Chaat in Abu Dhabi | Mumbai Chaat Counter | Vindhya Bhavan MBZ City" },
  description:
    "16 Mumbai chaat dishes from AED 8. Pani Puri, Dahi Bhalla, Ragda Samosa, Raj Kachori. Live chaat counter 4 PM to 10:30 PM. Jain options. MBZ City, Abu Dhabi.",
  alternates: { canonical: `${site.url}/chaat-abu-dhabi/` },
};

const faqs = [
  {
    q: "What chaat dishes does Vindhya Bhavan serve?",
    a: "Vindhya Bhavan serves 16 Mumbai chaat dishes including Pani Puri, Dahi Bhalla, Bhel Puri, Sev Puri, Dahi Raj Kachori, Ragda Samosa Chaat, Palak Chaat, Aloo Tikki Chaat, and the VB Special Chaat Platter. Prices range from AED 8 to AED 16.",
  },
  {
    q: "What time is the chaat counter open at Vindhya Bhavan?",
    a: "The live chaat counter at Vindhya Bhavan is open every day from 4:00 PM to 10:30 PM at Shabiya ME-10, Mohammed Bin Zayed City, Abu Dhabi.",
  },
  {
    q: "Does Vindhya Bhavan have Jain chaat options?",
    a: "Yes, Jain options are available across the chaat section. Please mention your Jain requirement when ordering.",
  },
  {
    q: "Does Vindhya Bhavan deliver chaat to Mohammed Bin Zayed City?",
    a: "Yes, free home delivery is available to Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Minimum order AED 30. Average delivery 30 to 45 minutes.",
  },
  {
    q: "What is the Semolina Pani Puri at Vindhya Bhavan?",
    a: "Vindhya Bhavan serves a signature Semolina Pani Puri made with crispy semolina puris for a lighter, crunchier bite. Available at the live chaat counter from 4:00 PM to 10:30 PM. Dine-in only.",
  },
];

const chaatSection = menu.find((s) => s.id === "mumbai-chaat")!;

export default function ChaatAbuDhabiPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Chaat in Abu Dhabi", item: `${site.url}/chaat-abu-dhabi/` }]} />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Mumbai Chaat · Abu Dhabi</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Chaat in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            16 Mumbai chaat dishes from AED 8. Live chaat counter open every day from 4:00 PM to 10:30 PM.
            Jain options available. Pure vegetarian. Mohammed Bin Zayed City, Abu Dhabi.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold">
            <Leaf size={14} aria-hidden /> Our signature: Semolina Pani Puri
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappChaat}
              event="whatsapp_order_click"
              eventParams={{ label: "chaat_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "chaat_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* COUNTER TIMING CALLOUT */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <Clock size={22} className="text-maroon" aria-hidden />
            <div>
              <p className="font-semibold text-maroon">Live Chaat Counter</p>
              <p className="text-sm text-charcoal/75">{site.hoursChaatDisplay}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Leaf size={22} className="text-maroon" aria-hidden />
            <div>
              <p className="font-semibold text-maroon">Jain Options Available</p>
              <p className="text-sm text-charcoal/75">Across the full chaat menu</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={22} className="text-maroon" aria-hidden />
            <div>
              <p className="font-semibold text-maroon">Delivery Available</p>
              <p className="text-sm text-charcoal/75">Free delivery · Min AED 30</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAAT MENU */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl md:text-4xl text-maroon mb-2">Mumbai Chaat Menu</h2>
        <p className="text-charcoal/75 mb-8">
          All prices in AED. Most chaat items available for dine-in, take-away, and home delivery.
          Our signature Semolina Pani Puri is best enjoyed fresh and is dine-in only at the live chaat counter.
          Jain options available.
        </p>
        <div className="grid sm:grid-cols-2 gap-x-12">
          <dl className="divide-y divide-charcoal/10">
            {chaatSection.dishes.slice(0, 8).map((dish) => (
              <div key={dish.name} className="flex items-baseline gap-4 py-3">
                <dt className="flex-1 text-charcoal leading-snug">{dish.name}</dt>
                <dd className="font-display font-semibold text-maroon tabular-nums whitespace-nowrap">
                  AED {dish.price}
                </dd>
              </div>
            ))}
          </dl>
          <dl className="divide-y divide-charcoal/10">
            {chaatSection.dishes.slice(8).map((dish) => (
              <div key={dish.name} className="flex items-baseline gap-4 py-3">
                <dt className="flex-1 text-charcoal leading-snug">{dish.name}</dt>
                <dd className="font-display font-semibold text-maroon tabular-nums whitespace-nowrap">
                  AED {dish.price}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SEMOLINA PANI PURI HIGHLIGHT */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-2">Our Signature</p>
            <h2 className="font-display text-3xl md:text-4xl">Semolina Pani Puri</h2>
            <p className="mt-4 text-cream/85 leading-relaxed">
              Our Semolina Pani Puri is made with crispy semolina puris for a lighter, crunchier texture.
              Served at the live chaat counter from 4:00 PM to 10:30 PM every day.
            </p>
            <p className="mt-3 text-cream/75 text-sm">Dine-in only at the live chaat counter.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Pani Puri", detail: "AED 8" },
              { label: "Dahi Bhalla", detail: "AED 11" },
              { label: "Raj Kachori", detail: "AED 11" },
              { label: "VB Special Platter", detail: "AED 16" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/10 p-5 text-center">
                <p className="font-display text-lg text-cream">{item.label}</p>
                <p className="mt-1 text-cream/70 text-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl text-maroon mb-6">Frequently Asked Questions</h2>
        <dl className="space-y-5">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-charcoal/10 pb-5">
              <dt className="font-semibold text-maroon mb-2">{f.q}</dt>
              <dd className="text-charcoal/80 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* CTA TAIL */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 text-center">
          <h2 className="font-display text-3xl text-maroon">Visit the chaat counter</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            {site.street}, {site.area}, {site.city}.
            Live chaat counter open 4:00 PM to 10:30 PM every day.
            Free home delivery: min order AED 30.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "chaat_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappChaat}
              event="whatsapp_order_click"
              eventParams={{ label: "chaat_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> WhatsApp order
            </TrackableLink>
          </div>
        </div>
      </section>
    </>
  );
}
