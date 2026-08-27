import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Scissors, Sparkles } from "lucide-react";
import { site, links } from "@/lib/site";
import EventJsonLd from "@/components/EventJsonLd";
import TrackableLink from "@/components/TrackableLink";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Grand Opening | Vindhya Bhavan Restaurant Abu Dhabi" },
  description:
    "Vindhya Bhavan Restaurant opened on 14 May 2026 in Mohammed Bin Zayed City, Abu Dhabi. Pure vegetarian Indian restaurant. Open every day 6:30 AM to 11:30 PM.",
  alternates: { canonical: `${site.url}/grand-opening/` },
  robots: { index: true, follow: true },
};

export default function GrandOpeningPage() {
  return (
    <>
      <EventJsonLd />
      <BreadcrumbJsonLd crumbs={[{ name: "Grand Opening", item: `${site.url}/grand-opening/` }]} />
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-saffron via-saffron-soft to-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24 text-center">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-maroon bg-white/60 rounded-full px-3 py-1 mb-5">
            <Sparkles size={14} aria-hidden /> We are open
          </p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-maroon leading-[1.05]">
            Vindhya Bhavan Is Open
          </h1>
          <p className="mt-5 font-display text-2xl md:text-3xl text-lotus">
            Opened Thursday, 14 May 2026
          </p>
          <p className="mt-6 max-w-2xl mx-auto text-charcoal/80 leading-relaxed">
            Thank you to everyone who joined us for the grand opening celebration. Vindhya Bhavan is now open every
            day from 6:30 AM to 11:30 PM, serving 165 pure vegetarian dishes in Mohammed Bin Zayed City, Abu Dhabi.
          </p>
          <p className="mt-3 text-sm font-semibold text-maroon/80">
            A trusted vegetarian kitchen since 2017, now newly opened in MBZ City.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "grand_opening_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-6 py-3 font-medium shadow-md"
            >
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </TrackableLink>
            <a
              href="/menu/"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream px-6 py-3 font-medium transition-colors"
            >
              Browse the menu
            </a>
            <TrackableLink
              href={links.maps}
              event="directions_click"
              eventParams={{ cta_label: "grand_opening_hero" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-white text-maroon ring-1 ring-maroon/20 hover:bg-saffron/30 px-6 py-3 font-medium"
            >
              <MapPin size={18} aria-hidden /> Get directions
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* TWO BLOCKS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-6">
        <article className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-charcoal/10">
          <p className="text-lotus font-semibold text-sm tracking-widest uppercase">13 May 2026</p>
          <h2 className="font-display text-3xl text-maroon mt-2 flex items-center gap-2">
            <Sparkles size={24} aria-hidden className="text-lotus" /> Food Trial
          </h2>
          <p className="mt-3 text-charcoal/80">
            We opened our doors on Wednesday, 13 May 2026 from 6:00 PM for a pre-opening food trial. Thank you to
            everyone who came and tasted the menu.
          </p>
          <p className="mt-4 text-sm font-medium text-maroon">
            Pure vegetarian · Jain options on every section
          </p>
        </article>

        <article className="rounded-2xl bg-maroon text-cream p-8 shadow-sm">
          <p className="text-saffron font-semibold text-sm tracking-widest uppercase">14 May 2026</p>
          <h2 className="font-display text-3xl mt-2 flex items-center gap-2">
            <Scissors size={24} aria-hidden className="text-saffron" /> Grand Opening
          </h2>
          <p className="mt-3 text-cream/90">
            Ribbon cutting at 12:00 Noon on Thursday, 14 May 2026, followed by lunch and the chaat counter. Thank you
            Abu Dhabi for a wonderful opening day.
          </p>
          <p className="mt-4 text-sm font-medium">Lunch · Chaat counter · Sweets · Family welcome</p>
        </article>
      </section>

      {/* VISIT US */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 text-center">
          <h2 className="font-display text-3xl text-maroon">Visit us now</h2>
          <p className="mt-3 text-charcoal/85 max-w-xl mx-auto">
            {site.name}
            <br />
            {site.street}
            <br />
            {site.area}, {site.city}, {site.country}
          </p>
          <p className="mt-3 text-charcoal/85">
            Open every day, 6:30 AM to 11:30 PM. Free street parking nearby.
          </p>
          <p className="mt-4 text-charcoal/85">
            Call{" "}
            <a href={links.call} className="font-semibold text-maroon underline">
              {site.phonePrimaryDisplay}
            </a>{" "}
            or order on{" "}
            <a href={links.whatsappOrder} className="font-semibold text-maroon underline">
              WhatsApp
            </a>
            .
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "grand_opening" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
            >
              <Phone size={18} aria-hidden /> Call to order
            </TrackableLink>
            <TrackableLink
              href={links.whatsappOrder}
              event="whatsapp_order_click"
              eventParams={{ label: "grand_opening" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition-colors"
            >
              <MessageCircle size={18} aria-hidden /> WhatsApp order
            </TrackableLink>
            <TrackableLink
              href={links.maps}
              event="directions_click"
              eventParams={{ cta_label: "grand_opening" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-maroon hover:opacity-90 text-white px-5 py-3 font-medium transition-opacity"
            >
              <MapPin size={18} aria-hidden /> Directions
            </TrackableLink>
          </div>
        </div>
      </section>
    </>
  );
}
