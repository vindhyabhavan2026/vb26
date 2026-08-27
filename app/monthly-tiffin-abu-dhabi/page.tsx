import type { Metadata } from "next";
import { Phone, MessageCircle, Leaf, MapPin } from "lucide-react";
import { site, links } from "@/lib/site";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Monthly Tiffin Delivery Abu Dhabi | Vindhya Bhavan" },
  description:
    "Monthly tiffin delivery in Abu Dhabi. Dal, sabzi, roti, rice, sweet every day. Jain options. Free delivery to MBZ City and Mussafah. WhatsApp to subscribe.",
  alternates: { canonical: `${site.url}/monthly-tiffin-abu-dhabi/` },
};

const faqs = [
  {
    q: "Does Vindhya Bhavan offer monthly tiffin delivery in Abu Dhabi?",
    a: "Yes, Vindhya Bhavan offers monthly and weekly tiffin plans. Hot, home-cooked vegetarian meals are delivered to your door every day. WhatsApp or call to discuss plans.",
  },
  {
    q: "What is included in the tiffin?",
    a: "Each tiffin includes dal, sabzi, rotis from the tandoor, rice, and a daily sweet. The exact contents vary by day. Jain options are available.",
  },
  {
    q: "Which areas receive tiffin delivery in Abu Dhabi?",
    a: "Tiffin delivery is available to Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Delivery is free.",
  },
  {
    q: "How do I subscribe to the tiffin plan?",
    a: "WhatsApp +971 56 858 0788 or call the same number to discuss monthly or weekly tiffin plans. Mention the number of people and any Jain requirements.",
  },
  {
    q: "Is Jain tiffin available?",
    a: "Yes, Jain options are available for the tiffin plan. Mention your Jain requirement when you WhatsApp or call to set up your plan.",
  },
];

const mealItems = [
  { label: "Dal", sub: "Fresh dal every day" },
  { label: "Sabzi", sub: "Rotating vegetable dishes" },
  { label: "Rotis", sub: "Fresh from the tandoor" },
  { label: "Rice", sub: "Steamed or flavoured" },
  { label: "Sweet", sub: "Daily seasonal sweet" },
  { label: "Jain Options", sub: "Available on request" },
];

export default function MonthlyTiffinPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Monthly Tiffin Abu Dhabi", item: `${site.url}/monthly-tiffin-abu-dhabi/` }]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Monthly Plans · Abu Dhabi</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Monthly Tiffin Delivery in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            Hot, home-cooked vegetarian meals delivered to your door every day. Dal, sabzi, roti, rice,
            sweet. Monthly and weekly plans. Jain options available. Free delivery across Mohammed Bin
            Zayed City and nearby areas.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold">
            <Leaf size={14} aria-hidden /> Pure vegetarian since 2017
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappTiffin}
              event="whatsapp_tiffin_click"
              eventParams={{ plan_type: "general", cta_label: "tiffin_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Ask about tiffin plans
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "tiffin_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* MEAL CONTENTS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <h2 className="font-display text-3xl text-maroon mb-3">What is in the tiffin?</h2>
        <p className="text-charcoal/75 mb-8">
          Every tiffin is prepared fresh. Content varies by day so you get variety throughout the month.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mealItems.map((item) => (
            <div key={item.label} className="rounded-2xl bg-saffron/15 p-5">
              <h3 className="font-display text-xl text-maroon">{item.label}</h3>
              <p className="mt-1 text-sm text-charcoal/70">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIFFIN PLANS */}
      <section className="bg-saffron/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
          <h2 className="font-display text-3xl text-maroon mb-2">Choose your tiffin plan</h2>
          <p className="text-charcoal/70 mb-8 text-sm">
            WhatsApp to confirm availability, pricing, and delivery schedule for your area.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                plan: "Trial Tiffin",
                for: "First-time customers",
                contents: "1 meal sample to try before committing to a plan.",
                cta: "Ask on WhatsApp",
              },
              {
                plan: "Weekly Tiffin",
                for: "Working professionals",
                contents: "Dal, sabzi, roti, rice, and sweet for the week.",
                cta: "Enquire now",
              },
              {
                plan: "Monthly Tiffin",
                for: "Families and regulars",
                contents: "Rotating vegetarian meals every day of your plan.",
                cta: "Start monthly plan",
              },
              {
                plan: "Jain Tiffin",
                for: "Jain families",
                contents: "No onion, no garlic, no root vegetables. Mention Jain when you enquire.",
                cta: "Ask Jain plan",
              },
            ].map((item) => (
              <div key={item.plan} className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/10 p-5 flex flex-col gap-4">
                <div>
                  <h3 className="font-display text-xl text-maroon">{item.plan}</h3>
                  <p className="text-xs text-lotus font-semibold mt-1 uppercase tracking-wide">{item.for}</p>
                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">{item.contents}</p>
                </div>
                <TrackableLink
                  href={links.whatsappTiffin}
                  event="whatsapp_tiffin_click"
                  eventParams={{ plan_type: item.plan, cta_label: "tiffin_plans" }}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white text-sm font-medium px-4 py-2.5 min-h-[44px] transition"
                >
                  <MessageCircle size={15} aria-hidden /> {item.cta}
                </TrackableLink>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#6e6558]">
            Prices and daily dishes are confirmed at the time of enquiry. Contents vary by day for variety.
          </p>
        </div>
      </section>

      {/* SAMPLE WEEKLY MENU */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl text-maroon mb-2">Sample weekly tiffin menu</h2>
        <p className="text-charcoal/75 mb-6 text-sm">
          This is a sample only. Actual dishes vary by kitchen availability and season.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { day: "Monday", dishes: "Dal Tadka, Aloo Gobi, roti, rice, sweet" },
            { day: "Tuesday", dishes: "Rajma, Mix Veg, roti, rice, raita" },
            { day: "Wednesday", dishes: "Dal Makhani, Bhindi Masala, roti, pulao, sweet" },
            { day: "Thursday", dishes: "Kadhi, Aloo Matar, roti, rice, papad" },
            { day: "Friday", dishes: "Chana Masala, Paneer dish, roti, jeera rice, sweet" },
            { day: "Saturday and Sunday", dishes: "Menu varies by kitchen availability" },
          ].map((item) => (
            <div key={item.day} className="rounded-2xl bg-saffron/15 p-5">
              <h3 className="font-display text-lg text-maroon">{item.day}</h3>
              <p className="mt-1 text-sm text-charcoal/70">{item.dishes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DELIVERY ZONES */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-2">Free Delivery</p>
              <h2 className="font-display text-3xl">Tiffin delivery areas</h2>
              <p className="mt-4 text-cream/85 leading-relaxed">
                Free tiffin delivery to all the areas below. Minimum order AED 30.
                Average delivery 30 to 45 minutes.
              </p>
            </div>
            <ul className="space-y-2">
              {site.deliveryZones.map((zone) => (
                <li key={zone} className="flex items-center gap-3">
                  <MapPin size={16} className="text-cream/60 shrink-0" aria-hidden />
                  <span className="text-cream/90">{zone}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW TO SUBSCRIBE */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl text-maroon mb-8">How to subscribe</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "WhatsApp or call us", body: "Message or call +971 56 858 0788 to enquire about plans." },
            { step: "2", title: "Choose your plan", body: "Tell us the number of people, your delivery address, and any Jain or dietary requirements." },
            { step: "3", title: "Get daily delivery", body: "Fresh hot meals delivered to your door every day of your plan." },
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
          <h2 className="font-display text-3xl text-maroon">Start your tiffin plan today</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            WhatsApp us to discuss monthly or weekly tiffin plans. Delivery across MBZ City,
            Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.whatsappTiffin}
              event="whatsapp_tiffin_click"
              eventParams={{ plan_type: "general", cta_label: "tiffin_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> WhatsApp for tiffin plans
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "tiffin_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>
    </>
  );
}
