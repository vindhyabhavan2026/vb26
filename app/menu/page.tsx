import type { Metadata } from "next";
import Link from "next/link";
import { Download, Phone, MessageCircle, Utensils } from "lucide-react";
import { menu, totalDishes } from "./data";
import { links, site } from "@/lib/site";
import TrackableLink from "@/components/TrackableLink";
import PageViewTracker from "@/components/PageViewTracker";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Menu | 165 Pure Vegetarian Dishes | Vindhya Bhavan Abu Dhabi" },
  description: `${totalDishes} pure vegetarian dishes. Chaat, South Indian, North Indian, tandoor, biryani, thalis, sweets. Jain options. AED prices. MBZ City, Abu Dhabi.`,
  alternates: { canonical: `${site.url}/menu/` },
};

export default function MenuPage() {
  return (
    <>
      <PageViewTracker event="html_menu_view" />
      <BreadcrumbJsonLd crumbs={[{ name: "Menu", item: `${site.url}/menu/` }]} />
      {/* HEADER BAND */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
          <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Our Menu</p>
          <h1 className="font-display text-4xl md:text-5xl">
            {totalDishes}+ dishes. One promise. Pure vegetarian.
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            {menu.length} sections, Jain options on every category, free home delivery across MBZ City and surrounding
            areas. Call {site.phonePrimaryDisplay} to place an order.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TrackableLink
              href={links.whatsappMenu}
              event="whatsapp_order_click"
              eventParams={{ label: "menu_order" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </TrackableLink>
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "menu_header" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream/10 hover:bg-cream/20 text-cream px-5 py-3 font-medium transition"
            >
              <Phone size={18} aria-hidden /> Call to order
            </TrackableLink>
            <TrackableLink
              href={links.menuPdf}
              event="menu_pdf_click"
              eventParams={{ label: "menu_header" }}
              className="inline-flex items-center gap-2 rounded-2xl border border-cream/40 hover:bg-cream/10 text-cream px-5 py-3 font-medium transition"
            >
              <Download size={18} aria-hidden /> PDF menu (June 2026)
            </TrackableLink>
            <TrackableLink
              href={links.messMenuPdf}
              event="mess_menu_pdf_click"
              eventParams={{ label: "menu_header" }}
              className="inline-flex items-center gap-2 rounded-2xl border border-cream/40 hover:bg-cream/10 text-cream px-5 py-3 font-medium transition"
            >
              <Download size={18} aria-hidden /> Monthly Mess PDF
            </TrackableLink>
          </div>
          <p className="mt-3 text-cream/55 text-xs">PDF is image-only · HTML menu below is always current · Prices subject to confirmation</p>
        </div>
      </section>

      {/* QUICK SECTION JUMP */}
      <nav aria-label="Menu sections" className="bg-saffron/15 border-b border-maroon/10 sticky top-[64px] z-30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 overflow-x-auto">
          <ul className="flex gap-2 whitespace-nowrap text-sm">
            {menu.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex items-center rounded-full bg-white/70 hover:bg-white text-maroon px-3 py-2.5 min-h-[44px] ring-1 ring-maroon/10"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* MONTHLY EXECUTIVE MESS */}
      <section id="monthly-mess" className="bg-gradient-to-b from-saffron/25 to-cream scroll-mt-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
          <header className="text-center">
            <p className="text-lotus text-sm tracking-[0.25em] uppercase mb-3">Monthly Plan</p>
            <h2 className="font-display text-3xl md:text-4xl text-maroon">Monthly Executive Mess</h2>
            <p className="mt-3 text-charcoal/80 max-w-2xl mx-auto">
              Daily breakfast, lunch, and dinner for the whole month. Pure vegetarian, home delivery available.
              Choose South Indian or North Indian.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <TrackableLink
                href={links.messMenuPdf}
                event="mess_menu_pdf_click"
                eventParams={{ label: "mess_section" }}
                className="inline-flex items-center gap-2 rounded-2xl bg-maroon hover:bg-maroon-deep text-cream px-5 py-3 font-medium transition"
              >
                <Download size={18} aria-hidden /> Download mess menu PDF
              </TrackableLink>
              <TrackableLink
                href={links.whatsappTiffin}
                event="whatsapp_tiffin_click"
                eventParams={{ plan_type: "mess", cta_label: "mess_section" }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
              >
                <MessageCircle size={18} aria-hidden /> Enquire on WhatsApp
              </TrackableLink>
            </div>
          </header>

          <div className="mt-10 grid lg:grid-cols-2 gap-8">
            {/* SOUTH INDIAN MESS */}
            <div className="rounded-2xl bg-white ring-1 ring-maroon/10 shadow-sm overflow-hidden">
              <div className="bg-maroon text-cream px-5 py-4">
                <h3 className="font-display text-xl">South Indian Menu</h3>
                <p className="text-cream/80 text-sm mt-1">Daily breakfast, lunch, and dinner</p>
              </div>
              <div className="px-5 py-5 grid grid-cols-3 gap-3 border-b border-charcoal/10">
                <div className="text-center">
                  <p className="text-xs uppercase tracking-wider text-charcoal/60">Breakfast</p>
                  <p className="font-display text-xl text-maroon mt-1">AED 200</p>
                </div>
                <div className="text-center border-x border-charcoal/10">
                  <p className="text-xs uppercase tracking-wider text-charcoal/60">Lunch</p>
                  <p className="font-display text-xl text-maroon mt-1">AED 350</p>
                </div>
                <div className="text-center">
                  <p className="text-xs uppercase tracking-wider text-charcoal/60">Dinner</p>
                  <p className="font-display text-xl text-maroon mt-1">AED 350</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-saffron/20 text-maroon">
                    <tr>
                      <th className="text-left px-4 py-2.5 font-medium">Day</th>
                      <th className="text-left px-4 py-2.5 font-medium">Breakfast</th>
                      <th className="text-left px-4 py-2.5 font-medium">Lunch</th>
                      <th className="text-left px-4 py-2.5 font-medium">Dinner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal/10 text-charcoal">
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Monday</td>
                      <td className="px-4 py-2.5">Idly / Vada</td>
                      <td className="px-4 py-2.5">White Rice, Curry</td>
                      <td className="px-4 py-2.5">Masala Dosa, Vada</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Tuesday</td>
                      <td className="px-4 py-2.5">Set Dosa, Vada</td>
                      <td className="px-4 py-2.5">Curd Rice, Pickle</td>
                      <td className="px-4 py-2.5">Veg Fried Rice, Sauce</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Wednesday</td>
                      <td className="px-4 py-2.5">Pongal</td>
                      <td className="px-4 py-2.5">Tomato Rice, Fries</td>
                      <td className="px-4 py-2.5">Rava Masala Dosa</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Thursday</td>
                      <td className="px-4 py-2.5">Podi Idli</td>
                      <td className="px-4 py-2.5">White Rice, Vathal Kuzhambu</td>
                      <td className="px-4 py-2.5">Parotta, Curry</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Friday</td>
                      <td className="px-4 py-2.5">Onion Uttappam</td>
                      <td className="px-4 py-2.5">White Rice, Rasam, Fries</td>
                      <td className="px-4 py-2.5">Pepper Idli</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Saturday</td>
                      <td className="px-4 py-2.5">Poori, Bhaji</td>
                      <td className="px-4 py-2.5">Lemon Rice, Pickle</td>
                      <td className="px-4 py-2.5">Masala Dosa, Vada</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Sunday</td>
                      <td className="px-4 py-2.5">Masala Dosa</td>
                      <td className="px-4 py-2.5">Veg Biryani, Raita</td>
                      <td className="px-4 py-2.5">Mysore Masala Dosa</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* NORTH INDIAN MESS */}
            <div className="rounded-2xl bg-white ring-1 ring-maroon/10 shadow-sm overflow-hidden">
              <div className="bg-maroon text-cream px-5 py-4">
                <h3 className="font-display text-xl">North Indian Menu</h3>
                <p className="text-cream/80 text-sm mt-1">Daily breakfast, lunch, and dinner</p>
              </div>
              <div className="px-5 py-5 grid grid-cols-3 gap-3 border-b border-charcoal/10">
                <div className="text-center">
                  <p className="text-xs uppercase tracking-wider text-charcoal/60">Breakfast</p>
                  <p className="font-display text-xl text-maroon mt-1">AED 250</p>
                </div>
                <div className="text-center border-x border-charcoal/10">
                  <p className="text-xs uppercase tracking-wider text-charcoal/60">Lunch</p>
                  <p className="font-display text-xl text-maroon mt-1">AED 400</p>
                </div>
                <div className="text-center">
                  <p className="text-xs uppercase tracking-wider text-charcoal/60">Dinner</p>
                  <p className="font-display text-xl text-maroon mt-1">AED 400</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-saffron/20 text-maroon">
                    <tr>
                      <th className="text-left px-4 py-2.5 font-medium">Day</th>
                      <th className="text-left px-4 py-2.5 font-medium">Breakfast</th>
                      <th className="text-left px-4 py-2.5 font-medium">Lunch</th>
                      <th className="text-left px-4 py-2.5 font-medium">Dinner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal/10 text-charcoal">
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Monday</td>
                      <td className="px-4 py-2.5">Idly / Vada</td>
                      <td className="px-4 py-2.5">Chaval, Rajma</td>
                      <td className="px-4 py-2.5">Aloo Matar, Butter Naan</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Tuesday</td>
                      <td className="px-4 py-2.5">Masala Dosa</td>
                      <td className="px-4 py-2.5">Curd Rice, Pickle</td>
                      <td className="px-4 py-2.5">Fried Rice, Sauce</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Wednesday</td>
                      <td className="px-4 py-2.5">Poha</td>
                      <td className="px-4 py-2.5">Dal Khichdi, Papad, Pickle</td>
                      <td className="px-4 py-2.5">Veg Biryani, Raita</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Thursday</td>
                      <td className="px-4 py-2.5">Aloo Paratha, Curd</td>
                      <td className="px-4 py-2.5">Jeera Rice, Daal</td>
                      <td className="px-4 py-2.5">Plain Paratha, Veg Curry</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Friday</td>
                      <td className="px-4 py-2.5">Poha</td>
                      <td className="px-4 py-2.5">Poori, Chole</td>
                      <td className="px-4 py-2.5">Jeera Rice, Daal Tadka</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Saturday</td>
                      <td className="px-4 py-2.5">Poori Bhaji</td>
                      <td className="px-4 py-2.5">Lemon Rice</td>
                      <td className="px-4 py-2.5">Tandoori Roti, Veg Curry</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Sunday</td>
                      <td className="px-4 py-2.5">Masala Dosa</td>
                      <td className="px-4 py-2.5">Plain Paratha, Veg Curry</td>
                      <td className="px-4 py-2.5">Veg Biryani, Raita</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-charcoal/70">
            Home delivery available. Call {site.phonePrimaryDisplay} or {site.phoneSecondaryDisplay} to subscribe.
          </p>
        </div>
      </section>

      {/* SECTIONS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-x-12 gap-y-12">
        {menu.map((section) => (
          <article key={section.id} id={section.id} className="scroll-mt-36">
            <header className="mb-4 pb-3 border-b-2 border-saffron">
              <h2 className="font-display text-2xl md:text-3xl text-maroon flex items-center gap-2">
                <Utensils size={20} aria-hidden className="text-lotus" /> {section.title}
              </h2>
              {section.note && <p className="text-sm text-charcoal/70 mt-1">{section.note}</p>}
            </header>
            <dl className="divide-y divide-charcoal/10">
              {section.dishes.map((dish) => (
                <div key={dish.name} className="flex items-baseline gap-4 py-2.5">
                  <dt className="flex-1 text-charcoal leading-snug">{dish.name}</dt>
                  <dd className="font-display font-semibold text-maroon tabular-nums whitespace-nowrap">
                    AED {dish.price}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      {/* CTA TAIL */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 text-center">
          <h2 className="font-display text-3xl text-maroon">Ready to order?</h2>
          <p className="mt-3 text-charcoal/80">
            Free home delivery to MBZ City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Minimum order
            AED 30. Average delivery 30 to 45 minutes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackableLink
              href={links.call}
              event="call_click"
              eventParams={{ label: "menu_cta" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium"
            >
              <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
            </TrackableLink>
            <TrackableLink
              href={links.whatsappMenu}
              event="whatsapp_order_click"
              eventParams={{ label: "menu_order_bottom" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white px-5 py-3 font-medium transition"
            >
              <MessageCircle size={18} aria-hidden /> WhatsApp order
            </TrackableLink>
            <TrackableLink
              href={links.whatsappTiffin}
              event="whatsapp_tiffin_click"
              eventParams={{ plan_type: "general", cta_label: "menu_tiffin" }}
              className="inline-flex items-center gap-2 rounded-2xl bg-maroon hover:bg-maroon-deep text-white px-5 py-3 font-medium"
            >
              Monthly tiffin enquiry
            </TrackableLink>
          </div>
          <p className="mt-6 text-sm text-charcoal/70">
            <Link href="/contact/" className="underline">
              See our service area and hours →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
