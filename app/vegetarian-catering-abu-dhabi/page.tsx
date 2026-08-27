import type { Metadata } from "next";
import { Phone, MessageCircle, Leaf } from "lucide-react";
import { site, links } from "@/lib/site";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Vegetarian Catering Abu Dhabi | Events | Vindhya Bhavan" },
  description:
    "Pure vegetarian catering in Abu Dhabi. Weddings, birthdays, corporate events. Thali spreads, curries, chaat, sweets. Jain options. Call to discuss.",
  alternates: { canonical: `${site.url}/vegetarian-catering-abu-dhabi/` },
};

const faqs = [
  {
    q: "Does Vindhya Bhavan do catering in Abu Dhabi?",
    a: "Yes, Vindhya Bhavan caters for weddings, birthdays, community gatherings, and corporate meals. Call or WhatsApp +971 56 858 0788 to discuss your event.",
  },
  {
    q: "Is Jain catering available?",
    a: "Yes, Jain options are available across all catering menus. Please mention your Jain requirement when enquiring.",
  },
  {
    q: "What catering options are available?",
    a: "Catering options include live chaat counters, thali spreads, North Indian curries, tandoor breads, biryani, and Indian sweets. All pure vegetarian.",
  },
  {
    q: "How do I book catering for my event?",
    a: "Call +971 56 858 0788 or WhatsApp the same number with your event date, number of guests, and requirements. We will prepare a menu and quote for your event.",
  },
  {
    q: "How far in advance should I book catering?",
    a: "Contact us as early as possible to ensure availability, especially for large events. Call or WhatsApp +971 56 858 0788.",
  },
];


const cateringItems = [
  { label: "Live Chaat Counter", sub: "Pani Puri, Dahi Bhalla, Bhel Puri and more" },
  { label: "Thali Spreads", sub: "Regular, Deluxe, and VB Special thalis" },
  { label: "North Indian Curries", sub: "Paneer, dal, mixed vegetable curries" },
  { label: "Tandoor Breads", sub: "Naan, roti, paratha fresh from the tandoor" },
  { label: "Biryani and Rice", sub: "Veg biryani, pulao, fried rice" },
  { label: "Indian Sweets", sub: "Gulab jamun, rabdi, and seasonal sweets" },
];

export default function VegetarianCateringPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Vegetarian Catering Abu Dhabi", item: `${site.url}/vegetarian-catering-abu-dhabi/` }]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Events and Gatherings · Abu Dhabi</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Vegetarian Catering in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            Pure vegetarian catering for weddings, birthdays, community events, and corporate meals. Live
            chaat counters, thali spreads, curries, biryani, sweets. Jain options available. Call to
            discuss your event and budget.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold">
            <Leaf size={14} aria-hidden /> Pure vegetarian · Jain options available
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappCatering}
              event="whatsapp_catering_click"
              eventParams={{ package_type: "general", cta_label: "catering_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> WhatsApp for catering
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "catering_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* CATERING PACKAGES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <h2 className="font-display text-3xl text-maroon mb-3">Catering packages</h2>
        <p className="text-charcoal/75 mb-8">
          WhatsApp your event date, guest count, location, and Jain requirement. We will suggest a pure
          vegetarian menu and confirm pricing.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              package: "Live Chaat Counter",
              for: "Birthdays, family gatherings, society events",
              items: "Pani puri, sev puri, bhel puri, dahi bhalla",
            },
            {
              package: "Pooja and Sattvic Food",
              for: "Religious events, satsang, griha pravesh",
              items: "Pure vegetarian, Jain and sattvic options available",
            },
            {
              package: "Corporate Lunch Box",
              for: "Offices, staff meals, team meetings",
              items: "Thali, rice bowl, tiffin boxes",
            },
            {
              package: "Family Function Buffet",
              for: "Birthdays, anniversaries, home events",
              items: "Starters, curries, breads, rice, sweets",
            },
            {
              package: "Jain Catering Package",
              for: "Jain families and community events",
              items: "No onion, no garlic, no root vegetables",
            },
            {
              package: "Wedding Catering",
              for: "Full-day wedding meals and receptions",
              items: "Full vegetarian menus, live counters, sweets",
            },
          ].map((item) => (
            <div key={item.package} className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/10 p-5 flex flex-col gap-4">
              <div>
                <h3 className="font-display text-xl text-maroon">{item.package}</h3>
                <p className="text-xs text-lotus font-semibold mt-1 uppercase tracking-wide">{item.for}</p>
                <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">{item.items}</p>
              </div>
              <TrackableLink
                href={links.whatsappCatering}
                event="whatsapp_catering_click"
                eventParams={{ package_type: item.package, cta_label: "catering_packages" }}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white text-sm font-medium px-4 py-2.5 min-h-[44px] transition"
              >
                <MessageCircle size={15} aria-hidden /> Enquire on WhatsApp
              </TrackableLink>
            </div>
          ))}
        </div>
      </section>

      {/* CATERING MENU ITEMS */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-2">What we serve</p>
          <h2 className="font-display text-3xl mb-8">Catering menu options</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cateringItems.map((item) => (
              <div key={item.label} className="rounded-xl bg-white/10 p-5">
                <h3 className="font-display text-lg text-cream">{item.label}</h3>
                <p className="mt-1 text-cream/70 text-sm">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO BOOK */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl text-maroon mb-8">How to book catering</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Contact us", body: "Call or WhatsApp +971 56 858 0788 with your event date and requirements." },
            { step: "2", title: "Discuss your menu", body: "We will discuss menu options, Jain requirements, number of guests, and setup." },
            { step: "3", title: "Confirm and enjoy", body: "We handle the food. You enjoy the event." },
          ].map((item) => (
            <div key={item.step} className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/10 p-6">
              <div className="w-8 h-8 rounded-full bg-maroon text-cream flex items-center justify-center font-display font-bold text-sm mb-4">
                {item.step}
              </div>
              <h3 className="font-display text-lg text-maroon">{item.title}</h3>
              <p className="mt-2 text-sm text-charcoal/75">{item.body}</p>
            </div>
          ))}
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
          <h2 className="font-display text-3xl text-maroon">Plan your event with us</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            Call or WhatsApp to discuss your event requirements. We cater across Abu Dhabi.
            Pure vegetarian, Jain options available.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "catering_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappCatering}
              event="whatsapp_catering_click"
              eventParams={{ package_type: "general", cta_label: "catering_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> WhatsApp for catering
            </TrackableLink>
          </div>
        </div>
      </section>
    </>
  );
}
