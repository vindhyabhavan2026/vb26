import type { Metadata } from "next";
import { Phone, MessageCircle, Leaf, CheckCircle } from "lucide-react";
import { site, links } from "@/lib/site";
import { menu } from "@/app/menu/data";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Jain Food Abu Dhabi | Pure Jain Restaurant | Vindhya Bhavan" },
  description:
    "Jain food in Abu Dhabi. No onion, no garlic. Jain chaat, curries, biryani, paav bhaji. Pure vegetarian kitchen. Free delivery. MBZ City, Abu Dhabi.",
  alternates: { canonical: `${site.url}/jain-food-abu-dhabi/` },
};

const faqs = [
  {
    q: "Does Vindhya Bhavan have Jain food?",
    a: "Yes, Jain options are available across the chaat, biryani, curries, Asian starters, sandwiches, and paav bhaji sections. Jain dishes are made without onion and garlic.",
  },
  {
    q: "Is Vindhya Bhavan a pure vegetarian restaurant?",
    a: "Yes, Vindhya Bhavan is 100% pure vegetarian. No eggs, no meat, no fish. The kitchen has maintained a pure vegetarian standard since it was founded in 2017.",
  },
  {
    q: "Which specific Jain dishes are available at Vindhya Bhavan?",
    a: "Dedicated Jain dishes include Jain Paav Bhaji (AED 13), Jain Cheese Paneer Paav Bhaji (AED 14), Jain Veg Grill Sandwich (AED 13), and Chinese Bhel (AED 14). Jain versions of curries, chaat, and biryani are also available on request.",
  },
  {
    q: "Is Jain food available for home delivery in Abu Dhabi?",
    a: "Yes, free home delivery to Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Minimum order AED 30. Average delivery 30 to 45 minutes.",
  },
  {
    q: "Can I order a full Jain meal at Vindhya Bhavan?",
    a: "Yes. A full Jain meal can include chaat, starters, Jain curries, tandoor breads, Jain biryani or pulao, and sweets. Please mention Jain when placing your order so the kitchen prepares without onion and garlic.",
  },
];

const jainSections = menu.filter((s) => s.note?.includes("Jain"));
const jainDishes = [
  { name: "Jain Paav Bhaji", price: "13", section: "Paav Bhaji" },
  { name: "Jain Cheese Paneer Paav Bhaji", price: "14", section: "Paav Bhaji" },
  { name: "Jain Veg Grill Sandwich", price: "13", section: "Sandwiches" },
  { name: "Chinese Bhel", price: "14", section: "Asian Starters" },
];

export default function JainFoodAbuDhabiPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Jain Food Abu Dhabi", item: `${site.url}/jain-food-abu-dhabi/` }]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Jain Vegetarian · Abu Dhabi</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Jain Food in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            No onion. No garlic. Jain options across every section of our menu: chaat, curries, biryani,
            Asian starters, sandwiches, and paav bhaji. Pure vegetarian kitchen since 2017.
            Mohammed Bin Zayed City, Abu Dhabi.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold">
            <Leaf size={14} aria-hidden /> 100% pure vegetarian · Jain options on every section
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "jain_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Order Jain Food on WhatsApp
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "jain_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* JAIN PROMISE */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "No onion, no garlic", body: "All Jain dishes prepared separately without onion and garlic." },
              { title: "Pure vegetarian kitchen", body: "No eggs, no meat, no fish. The entire kitchen is vegetarian." },
              { title: "Jain on every section", body: "From chaat to curries to biryani — Jain options are always available." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle size={20} className="mt-0.5 text-maroon shrink-0" aria-hidden />
                <div>
                  <p className="font-semibold text-maroon">{item.title}</p>
                  <p className="text-sm text-charcoal/75 mt-1">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED JAIN DISHES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl text-maroon mb-3">Dedicated Jain Dishes</h2>
        <p className="text-charcoal/75 mb-8">
          These dishes are made specifically for Jain requirements — no onion, no garlic, no underground vegetables.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {jainDishes.map((dish) => (
            <div
              key={dish.name}
              className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/10 p-5"
            >
              <p className="text-xs font-medium text-lotus tracking-wide uppercase mb-2">{dish.section}</p>
              <h3 className="font-display text-lg text-maroon leading-snug">{dish.name}</h3>
              <p className="mt-2 font-semibold text-maroon">AED {dish.price}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl text-maroon mb-3">Sections with Jain Options</h2>
        <p className="text-charcoal/75 mb-6">
          Mention Jain when ordering from these sections and we will prepare without onion and garlic.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jainSections.map((section) => (
            <div
              key={section.id}
              className="rounded-xl bg-saffron/10 p-4 flex items-center gap-3"
            >
              <Leaf size={18} className="text-maroon shrink-0" aria-hidden />
              <div>
                <p className="font-semibold text-maroon">{section.title}</p>
                <p className="text-sm text-charcoal/70">{section.dishes.length} dishes available</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ORDERING NOTE */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-6">
        <div className="rounded-2xl bg-saffron/10 p-5 text-charcoal/80 leading-relaxed text-sm">
          Please mention your Jain requirement clearly when ordering. Jain dishes are prepared without onion,
          garlic, and root vegetables. If you have very strict dietary or allergy requirements, please inform
          us before placing your order so the kitchen can guide you correctly.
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
          <h2 className="font-display text-3xl text-maroon">Order Jain food today</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            {site.street}, {site.area}, {site.city}. Open {site.hoursDisplay}.
            Mention Jain when ordering. Free home delivery: min order AED 30.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "jain_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "jain_cta" }}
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
