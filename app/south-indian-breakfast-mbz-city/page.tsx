import type { Metadata } from "next";
import { Phone, MessageCircle, Leaf } from "lucide-react";
import { site, links } from "@/lib/site";
import { menu } from "@/app/menu/data";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  title: { absolute: "South Indian Breakfast MBZ City, Abu Dhabi | Vindhya Bhavan" },
  description:
    "Dosa, idly, vada, uttappam in Mohammed Bin Zayed City. 21 South Indian dishes from AED 7. Masala Dosa, Paneer Dosa, Ragi Dosa. Pure vegetarian. Free delivery.",
  alternates: { canonical: `${site.url}/south-indian-breakfast-mbz-city/` },
};

const faqs = [
  {
    q: "What South Indian breakfast does Vindhya Bhavan serve?",
    a: "Vindhya Bhavan serves dosa, idly, vada, upma, uttappam, and more. 21 South Indian dishes including Sada Dosa, Masala Dosa, Ghee Masala Dosa, Paneer Masala Dosa, Plain Uttappam, Ragi Dosa, and Multigrain Dosa. Prices start from AED 7.",
  },
  {
    q: "What time does South Indian breakfast start at Vindhya Bhavan?",
    a: "Vindhya Bhavan opens at 6:30 AM every day. All South Indian breakfast items including dosa and idly are available throughout the day until 11:30 PM.",
  },
  {
    q: "Is South Indian food available for home delivery in MBZ City?",
    a: "Yes, free home delivery to Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Minimum order AED 30. Average delivery 30 to 45 minutes.",
  },
  {
    q: "Does Vindhya Bhavan have Masala Dosa?",
    a: "Yes, Masala Dosa is available at AED 8. Other dosa options include Ghee Masala Dosa (AED 9), Onion Masala Dosa (AED 9), Paneer Masala Dosa (AED 14), and Schezwan Masala Dosa (AED 11).",
  },
  {
    q: "Is the South Indian food at Vindhya Bhavan pure vegetarian?",
    a: "Yes. All food at Vindhya Bhavan is 100% pure vegetarian. No eggs, no meat, no fish. The restaurant has maintained a pure vegetarian kitchen since 2017.",
  },
];

const southIndianSection = menu.find((s) => s.id === "south-indian")!;
const uttappamSection = menu.find((s) => s.id === "uttappam")!;

export default function SouthIndianBreakfastPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "South Indian Breakfast MBZ City", item: `${site.url}/south-indian-breakfast-mbz-city/` }]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">South Indian · MBZ City</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            South Indian Breakfast and Brunch in Mohammed Bin Zayed City
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85 leading-relaxed">
            Dosa, idly, vada, upma, uttappam. 21 South Indian dishes from AED 7. Available every day from
            6:30 AM. 100% pure vegetarian. Free delivery across MBZ City and nearby areas.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold">
            <Leaf size={14} aria-hidden /> 100% pure vegetarian since 2017
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "south_indian_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "south_indian_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> {site.phonePrimaryDisplay}
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "21 South Indian dishes", sub: "Dosa, idly, vada, uttappam and more" },
              { label: "From AED 7", sub: "Upma, idly, vada from AED 7" },
              { label: "Open daily 6:30 AM", sub: site.hoursDisplay },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/60 p-4">
                <p className="font-semibold text-maroon">{item.label}</p>
                <p className="text-sm text-charcoal/75 mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOSA MENU */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-3xl text-maroon mb-2">South Indian Breakfast Menu</h2>
        <p className="text-charcoal/75 mb-8">All prices in AED. Available for dine-in and home delivery.</p>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          <div>
            <h3 className="font-display text-xl text-maroon mb-4 pb-2 border-b-2 border-saffron">
              Dosa, Idly and More
            </h3>
            <dl className="divide-y divide-charcoal/10">
              {southIndianSection.dishes.map((dish) => (
                <div key={dish.name} className="flex items-baseline gap-4 py-3">
                  <dt className="flex-1 text-charcoal leading-snug">{dish.name}</dt>
                  <dd className="font-display font-semibold text-maroon tabular-nums whitespace-nowrap">
                    AED {dish.price}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="font-display text-xl text-maroon mb-4 pb-2 border-b-2 border-saffron">
              Uttappam and Specialty
            </h3>
            <dl className="divide-y divide-charcoal/10">
              {uttappamSection.dishes.map((dish) => (
                <div key={dish.name} className="flex items-baseline gap-4 py-3">
                  <dt className="flex-1 text-charcoal leading-snug">{dish.name}</dt>
                  <dd className="font-display font-semibold text-maroon tabular-nums whitespace-nowrap">
                    AED {dish.price}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* TIFFIN COMBO CALLOUT */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="max-w-2xl">
            <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-2">Full Meal Deal</p>
            <h2 className="font-display text-3xl">South Indian Tiffin Combo</h2>
            <p className="mt-4 text-cream/85 leading-relaxed">
              Mini dosa, upma, vada, idly, kesari, sambar, and chutney — all for AED 15. The best value
              South Indian meal in Mohammed Bin Zayed City.
            </p>
            <p className="mt-2 text-cream/75 text-sm font-semibold">AED 15 · Available every day</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <TrackableLink
                href={links.whatsappOrder}
                event="whatsapp_order_click"
                eventParams={{ label: "south_indian_tiffin" }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
              >
                <MessageCircle size={18} aria-hidden /> Order Tiffin Combo
              </TrackableLink>
            </div>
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
          <h2 className="font-display text-3xl text-maroon">Order South Indian food now</h2>
          <p className="mt-3 text-charcoal/80 max-w-xl mx-auto">
            {site.street}, {site.area}, {site.city}. Open {site.hoursDisplay}.
            Free home delivery: min order AED 30.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "south_indian_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "south_indian_cta" }}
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
