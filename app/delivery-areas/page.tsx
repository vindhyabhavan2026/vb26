import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock, Leaf } from "lucide-react";
import Link from "next/link";
import { site, links } from "@/lib/site";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Vegetarian Food Delivery Abu Dhabi | Vindhya Bhavan" },
  description:
    "Free vegetarian food delivery in Abu Dhabi. MBZ City, Mussafah, Shahama, Khalifa City, Al Wahda, Al Nahyan. Min AED 30. WhatsApp to order.",
  alternates: { canonical: `${site.url}/delivery-areas/` },
};

const faqs = [
  {
    q: "Which areas does Vindhya Bhavan deliver to?",
    a: "Vindhya Bhavan delivers to Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Delivery is free to all these areas.",
  },
  {
    q: "Is delivery free?",
    a: "Yes, delivery is free to all delivery zones. The minimum order is AED 30.",
  },
  {
    q: "How long does delivery take?",
    a: "Average delivery time is 30 to 45 minutes depending on your location and order size.",
  },
  {
    q: "How do I place a delivery order?",
    a: "Call +971 56 858 0788 or WhatsApp the same number. You can also order via the WhatsApp button on this website.",
  },
  {
    q: "What is the minimum order for delivery?",
    a: "The minimum order for delivery is AED 30.",
  },
];

export default function DeliveryAreasPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Delivery Areas", item: `${site.url}/delivery-areas/` }]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Free Delivery · Abu Dhabi</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Vegetarian Food Delivery in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            Free home delivery of pure vegetarian food across Mohammed Bin Zayed City and nearby areas.
            Minimum order AED 30. Average delivery 30 to 45 minutes. Order by call or WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "delivery_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "delivery_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* DELIVERY STATS */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: <MapPin size={20} className="text-maroon" aria-hidden />, label: "6 delivery zones", sub: "MBZ City, Mussafah, Shahama and more" },
              { icon: <Leaf size={20} className="text-maroon" aria-hidden />, label: "Free delivery", sub: "No delivery charge. Min order AED 30." },
              { icon: <Clock size={20} className="text-maroon" aria-hidden />, label: "30 to 45 minutes", sub: "Average delivery time" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/60 p-4 flex items-start gap-3">
                <div className="mt-0.5">{item.icon}</div>
                <div>
                  <p className="font-semibold text-maroon">{item.label}</p>
                  <p className="text-sm text-charcoal/75 mt-1">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY ZONES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <h2 className="font-display text-3xl text-maroon mb-3">Delivery Areas</h2>
        <p className="text-charcoal/75 mb-8">
          All deliveries are free with a minimum order of AED 30. If your area is not listed, call us and
          we will confirm if we can deliver to you.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {site.deliveryZones.map((zone) => (
            <div
              key={zone}
              className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/10 p-5 flex items-center gap-3"
            >
              <MapPin size={20} className="text-lotus shrink-0" aria-hidden />
              <p className="font-semibold text-maroon">{zone}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-charcoal/70">
          Restaurant location: {site.street}, {site.area}, {site.city}.{" "}
          <TrackableLink href={links.maps} event="directions_click" eventParams={{ cta_label: "delivery_areas" }} className="underline text-maroon" target="_blank" rel="noopener noreferrer">
            Get directions
          </TrackableLink>
        </p>
      </section>

      {/* HOW TO ORDER */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-2">Ordering</p>
          <h2 className="font-display text-3xl mb-8">How to order for delivery</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: "1", title: "Browse the menu", body: "View all 165 pure vegetarian dishes on our menu page." },
              { step: "2", title: "Call or WhatsApp", body: "Call or WhatsApp +971 56 858 0788 with your order." },
              { step: "3", title: "Receive delivery", body: "Your food is prepared fresh and delivered in 30 to 45 minutes." },
            ].map((item) => (
              <div key={item.step} className="rounded-xl bg-white/10 p-5">
                <div className="w-7 h-7 rounded-full bg-cream/20 text-cream flex items-center justify-center font-display font-bold text-sm mb-3">
                  {item.step}
                </div>
                <h3 className="font-display text-lg text-cream">{item.title}</h3>
                <p className="mt-1 text-cream/75 text-sm">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/menu/" className="inline-flex items-center gap-2 rounded-2xl bg-cream text-maroon px-5 py-3 font-medium hover:bg-saffron/80 transition-colors">
              View full menu
            </Link>
          </p>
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
          <h2 className="font-display text-3xl text-maroon">Order now</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            165 pure vegetarian dishes. Free delivery across MBZ City and nearby areas.
            Min order AED 30. Open {site.hoursDisplay}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "delivery_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "delivery_cta" }}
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
