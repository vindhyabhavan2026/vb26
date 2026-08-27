import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import CtaRow from "@/components/CtaRow";
import FaqJsonLd, { type Faq } from "@/components/FaqJsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ObfuscatedEmailListItem from "@/components/ObfuscatedEmailListItem";
import { site, links } from "@/lib/site";

const faqs: Faq[] = [
  {
    q: "Do you offer Jain food at Vindhya Bhavan?",
    a: "Yes, Jain options are available on every section of the menu (chaat, dosa, curries, biryani, and snacks). Prepared without onion, garlic, or root vegetables. Just ask when ordering.",
  },
  {
    q: "What are your opening hours?",
    a: "We are open every day from 6:30 AM to 11:30 PM. The chaat counter runs from 4:00 PM to 10:30 PM.",
  },
  {
    q: "Do you deliver in Abu Dhabi?",
    a: "Yes, we deliver free of charge across Mohammed Bin Zayed City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Minimum order AED 30. Average delivery time is 30 to 45 minutes. Call +971 56 858 0788 or message us on WhatsApp to order.",
  },
  {
    q: "Is Vindhya Bhavan pure vegetarian?",
    a: "Yes, every dish on the menu is pure vegetarian. We do not serve meat, eggs, or any non-vegetarian items. Vegan options and gluten-free rice-based options are available on request.",
  },
  {
    q: "Do you offer monthly tiffin plans?",
    a: "Yes, we offer monthly tiffin meal plans for families and working professionals. Message us on WhatsApp at +971 56 858 0788 to discuss menus, pricing, and delivery schedule.",
  },
  {
    q: "Where is Vindhya Bhavan located?",
    a: "We are at Shabiya ME-10, right next to Al Surour Park, in Mohammed Bin Zayed City, Abu Dhabi, UAE. Free street parking is available nearby.",
  },
  {
    q: "Do you cater for weddings, birthdays, or community events?",
    a: "Yes, we offer catering for weddings, birthdays, community gatherings, and corporate events. Call +971 56 858 0788 to discuss menu and pricing.",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Contact Vindhya Bhavan Restaurant in MBZ City Abu Dhabi" },
  description: `Find Vindhya Bhavan at Shabiya ME-10, near Al Surour Park, MBZ City, Abu Dhabi. Open every day 6:30 AM to 11:30 PM. Call ${site.phonePrimaryDisplay}.`,
  alternates: { canonical: `${site.url}/contact/` },
};

export default function ContactPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd crumbs={[{ name: "Contact", item: `${site.url}/contact/` }]} />
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
          <p className="text-saffron text-sm tracking-[0.25em] uppercase mb-3">Visit Us</p>
          <h1 className="font-display text-4xl md:text-5xl">Find us in MBZ City</h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            Walk in any day from 6:30 AM to 11:30 PM. Free street parking nearby. Family friendly. The kettle is always on.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-10">
        {/* Address + contact */}
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl text-maroon flex items-center gap-2">
              <MapPin size={20} aria-hidden className="text-lotus" /> Address
            </h2>
            <p className="mt-3 text-charcoal/85 leading-relaxed">
              {site.name}
              <br />
              {site.street}
              <br />
              {site.area}, {site.city}
              <br />
              {site.country}
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-maroon flex items-center gap-2">
              <Phone size={20} aria-hidden className="text-lotus" /> Phone &amp; WhatsApp
            </h2>
            <ul className="mt-3 space-y-1.5 text-charcoal/85">
              <li>
                <a href={links.call} className="inline-flex items-center min-h-[44px] py-2 hover:underline font-medium">
                  {site.phonePrimaryDisplay}
                </a>{" "}
                (calls and WhatsApp)
              </li>
              <li>
                <a href={links.callSecondary} className="inline-flex items-center min-h-[44px] py-2 hover:underline font-medium">
                  {site.phoneSecondaryDisplay}
                </a>{" "}
                (calls only)
              </li>
              <ObfuscatedEmailListItem />
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-maroon flex items-center gap-2">
              <Clock size={20} aria-hidden className="text-lotus" /> Hours
            </h2>
            <table className="mt-3 text-sm text-charcoal/85 w-full max-w-sm">
              <tbody>
                <tr className="border-b border-charcoal/10">
                  <th className="text-left py-2 font-medium">Monday – Sunday</th>
                  <td className="text-right py-2 tabular-nums">6:30 AM – 11:30 PM</td>
                </tr>
                <tr>
                  <th className="text-left py-2 font-medium">Chaat counter</th>
                  <td className="text-right py-2 tabular-nums">4:00 PM – 10:30 PM</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h2 className="font-display text-2xl text-maroon flex items-center gap-2">
              <MessageCircle size={20} aria-hidden className="text-lotus" /> Free delivery zones
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">
              {site.deliveryZones.map((z) => (
                <li key={z} className="rounded-full bg-saffron/30 text-maroon px-3 py-1">
                  {z}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-charcoal/75">Minimum order AED 30. Average delivery 30 to 45 minutes.</p>
          </div>

          <CtaRow variant="all" />
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden ring-1 ring-charcoal/10 shadow-md min-h-[400px] bg-white">
          <iframe
            title="Vindhya Bhavan Restaurant location map"
            src={links.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[400px] border-0"
            allowFullScreen
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream border-t border-maroon/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 md:py-16">
          <h2 className="font-display text-3xl md:text-4xl text-maroon">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl bg-white ring-1 ring-charcoal/10 shadow-sm open:shadow-md transition-shadow"
              >
                <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4">
                  <span className="font-display text-lg text-maroon">{f.q}</span>
                  <span
                    aria-hidden
                    className="shrink-0 text-lotus text-xl leading-none group-open:rotate-45 transition-transform"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-charcoal/85 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
