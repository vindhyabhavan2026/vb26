import type { Metadata } from "next";
import { Phone, MessageCircle, Leaf } from "lucide-react";
import { site, links } from "@/lib/site";
import { menu } from "@/app/menu/data";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Vegetarian Thali Abu Dhabi | Full Thali | Vindhya Bhavan" },
  description:
    "4 vegetarian thali options from AED 15. Regular, Deluxe, VB Special, South Indian Tiffin Combo. Dal, sabzi, roti, rice, sweet. Jain options. Abu Dhabi.",
  alternates: { canonical: `${site.url}/vegetarian-thali-abu-dhabi/` },
};

const faqs = [
  {
    q: "What thali options are available at Vindhya Bhavan?",
    a: "Four thalis are available: South Indian Tiffin Combo (AED 15), Regular North Indian Thali (AED 15), Deluxe North Indian Thali (AED 18), and VB Special Thali (AED 21). All are pure vegetarian.",
  },
  {
    q: "What is included in the VB Special Thali?",
    a: "The VB Special Thali (AED 21) includes 1 snack, 3 veg dishes, 2 roti or naan, dal, pulao or biryani, gulab jamun, papad, raita, salad, and pickle.",
  },
  {
    q: "What is included in the Regular North Indian Thali?",
    a: "The Regular North Indian Thali (AED 15) includes 1 veg dish, dry bhaji, dal, rice, 2 roti, 1 sweet, papad, pickle, raita, and buttermilk.",
  },
  {
    q: "Can I get thali delivered to my home in Abu Dhabi?",
    a: "Yes, free home delivery to Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Minimum order AED 30. Average delivery 30 to 45 minutes.",
  },
  {
    q: "What is the South Indian Tiffin Combo?",
    a: "The South Indian Tiffin Combo (AED 15) includes mini dosa, upma, vada, idly, kesari, sambar, and chutney.",
  },
];

const thaliSection = menu.find((s) => s.id === "thali")!;

export default function VegetarianThaliPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Vegetarian Thali Abu Dhabi", item: `${site.url}/vegetarian-thali-abu-dhabi/` }]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Full Meals · Abu Dhabi</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Vegetarian Thali in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            4 thali options from AED 15. Dal, sabzi, roti, rice, sweet — a complete vegetarian meal.
            North Indian and South Indian thalis. Jain-friendly curries available. Mohammed Bin Zayed City.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold">
            <Leaf size={14} aria-hidden /> Pure vegetarian since 2017
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "thali_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "thali_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* THALI CARDS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <h2 className="font-display text-3xl md:text-4xl text-maroon mb-3">Our Thali Options</h2>
        <p className="text-charcoal/75 mb-10">
          All thalis are pure vegetarian and served with full accompaniments. Prices in AED.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {thaliSection.dishes.map((thali) => {
            const parts = thali.name.split("(");
            const title = parts[0].trim();
            const includes = parts[1] ? parts[1].replace(")", "").trim() : "";
            return (
              <article
                key={thali.name}
                className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/10 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl text-maroon leading-snug">{title}</h3>
                  <span className="font-display font-semibold text-maroon text-xl tabular-nums whitespace-nowrap">
                    AED {thali.price}
                  </span>
                </div>
                {includes && (
                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">
                    Includes: {includes}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* JAIN CALLOUT */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl text-maroon">Jain Options Available</h2>
            <p className="mt-3 text-charcoal/80 leading-relaxed">
              Jain-friendly curries are available across our menu. When ordering your thali, please mention
              that you require Jain options and we will prepare your meal without onion and garlic.
            </p>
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
          <h2 className="font-display text-3xl text-maroon">Order a thali now</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            {site.street}, {site.area}, {site.city}. Open {site.hoursDisplay}.
            Free home delivery: min order AED 30.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "thali_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "thali_cta" }}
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
