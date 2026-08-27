import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Leaf, Clock, MapPin, Phone, MessageCircle } from "lucide-react";
import CtaRow from "@/components/CtaRow";
import TrackableLink from "@/components/TrackableLink";
import { site, links } from "@/lib/site";

// ─── OWNER ACTION REQUIRED before going live ──────────────────────────────────
// Replace these with your real Google Business Profile values.
// Find them at: Google Maps > your listing > "Write a review" > copy the URL.
const gbpRating = 0;        // e.g. 4.6
const gbpReviewCount = 0;   // e.g. 128
const gbpReviews: { name: string; text: string }[] = [];
// Example once you have real reviews:
// const gbpReviews = [
//   { name: "Amit", text: "Best vegetarian food in Abu Dhabi! The pani puri is unbelievable." },
//   { name: "Priya", text: "Love the thali. Jain option available, which is rare here." },
//   { name: "Suresh", text: "Feels like home food. My family orders from here every week." },
// ];
// ─────────────────────────────────────────────────────────────────────────────

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://vindhyabhavan.ae/#restaurant",
  "name": "Vindhya Bhavan Restaurant",
  "url": "https://vindhyabhavan.ae/",
  "telephone": "+971568580788",
  "servesCuisine": ["Indian", "Vegetarian", "North Indian", "South Indian", "Chaat", "Jain"],
  "priceRange": "AED 1 to AED 26",
  "menu": "https://vindhyabhavan.ae/menu/",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shabiya ME-10, near Al Surour Park, Mohammed Bin Zayed City",
    "addressLocality": "Abu Dhabi",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 24.331322,
    "longitude": 54.535706
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "06:30",
    "closes": "23:30"
  }],
  "areaServed": ["Mohammed Bin Zayed City", "Mussafah", "Shahama", "Khalifa City", "Al Wahda", "Al Nahyan"]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-saffron/40 via-cream to-cream" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-maroon bg-saffron/30 rounded-full px-3 py-1 mb-5">
              <Leaf size={14} aria-hidden /> A Vegetarian Promise · Since 2017
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-maroon leading-[1.05]">
              Pure Vegetarian Indian Restaurant in Mohammed Bin Zayed City
            </h1>
            <p className="mt-5 inline-block text-sm font-semibold tracking-[0.2em] uppercase text-lotus-dark bg-cream border border-maroon/40 rounded-full px-4 py-1.5">
              Home of our Signature Semolina Pani Puri in MBZ City
            </p>
            <p className="mt-5 text-lg text-charcoal/80 max-w-xl">
              Vindhya Bhavan is a family run restaurant in Shabiya ME-10, Abu Dhabi, founded by a family from Banaras
              to bring you 165 dishes of North Indian chaat, South Indian, and home style vegetarian cooking since 2017.
              Jain options on every section. Free home delivery.
            </p>
            <div className="mt-7">
              <CtaRow />
            </div>
            <p className="mt-4 text-sm text-maroon/70 font-medium">
              Serving Abu Dhabi since 2017. Relaunched at our refreshed MBZ City location on 14 May 2026.
            </p>
            <p className="mt-2 text-sm text-charcoal/75">
              {site.phonePrimaryDisplay} · {site.hoursDisplay}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl ring-1 ring-maroon/10">
              <Image
                src="/client-images/vindhya-bhavan-masala-dosa-abu-dhabi.webp"
                alt="Crispy masala dosa with sambar, tomato chutney and coconut chutney at Vindhya Bhavan Restaurant, Abu Dhabi"
                fill
                priority
                className="object-cover object-center"
                sizes="(min-width: 768px) 520px, 100vw"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg ring-1 ring-maroon/10">
                <Image
                  src="/client-images/vindhya-bhavan-veg-biryani-copper-abu-dhabi.webp"
                  alt="Vegetable dum biryani in hammered copper bowl at Vindhya Bhavan Restaurant, Abu Dhabi"
                  fill
                  className="object-cover object-center"
                  sizes="(min-width: 768px) 252px, 45vw"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg ring-1 ring-maroon/10">
                <Image
                  src="/client-images/vindhya-bhavan-vegetarian-thali-abu-dhabi.webp"
                  alt="North Indian vegetarian thali with curries, dal, rice, raita and gulab jamun at Vindhya Bhavan, Abu Dhabi"
                  fill
                  className="object-cover object-center"
                  sizes="(min-width: 768px) 252px, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS — hidden until owner sets gbpRating and gbpReviewCount above */}
      {gbpRating > 0 && (
        <section className="bg-saffron/15 border-b border-saffron/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
            <div className="flex flex-wrap items-start gap-6 md:gap-10">
              {/* Rating summary */}
              <div className="shrink-0">
                <p className="font-display text-5xl font-bold text-maroon leading-none">{gbpRating}</p>
                <div className="flex gap-0.5 my-2" aria-label={`${gbpRating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className={`text-xl leading-none ${i <= Math.round(gbpRating) ? "text-saffron" : "text-charcoal/20"}`}>
                      ★
                    </span>
                  ))}
                </div>
                <TrackableLink
                  href={links.gmbReview}
                  event="google_review_click"
                  eventParams={{ cta_label: "review_strip" }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-maroon font-medium hover:underline inline-flex items-center min-h-[44px]"
                >
                  {gbpReviewCount.toLocaleString()} reviews on Google
                </TrackableLink>
              </div>
              {/* Review excerpts */}
              {gbpReviews.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 min-w-0">
                  {gbpReviews.slice(0, 3).map((r) => (
                    <div key={r.name} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-charcoal/8">
                      <div className="flex gap-0.5 mb-2" aria-hidden>
                        {[1, 2, 3, 4, 5].map((i) => <span key={i} className="text-saffron text-sm">★</span>)}
                      </div>
                      <p className="text-sm text-charcoal/85 leading-relaxed italic">&#8220;{r.text}&#8221;</p>
                      <p className="mt-2 text-xs font-semibold text-maroon">{r.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* BEST SELLERS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="text-center mb-8">
          <p className="text-lotus text-sm tracking-[0.25em] uppercase mb-2">Order these first</p>
          <h2 className="font-display text-3xl md:text-4xl text-maroon">Most ordered dishes</h2>
          <p className="mt-2 text-charcoal/70">Tap WhatsApp to order any dish for delivery.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Pani Puri", price: "AED 8", tag: "Chaat favourite" },
            { name: "Vindhya Bhavan Special Chaat Platter", price: "AED 16", tag: "Signature" },
            { name: "Masala Dosa", price: "AED 8", tag: "South Indian" },
            { name: "Chola Bhatura", price: "AED 11", tag: "North Indian" },
            { name: "Paneer Tikka", price: "AED 22", tag: "Starter" },
            { name: "Veg Hyderabadi Biryani", price: "AED 22", tag: "Delivery hero" },
            { name: "North Indian Thali", price: "AED 15", tag: "Value meal" },
            { name: "Vindhya Bhavan Special Thali", price: "AED 21", tag: "Best value" },
          ].map((dish) => (
            <div
              key={dish.name}
              className="rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/8 p-5 flex flex-col gap-3"
            >
              <div>
                <p className="text-xs font-semibold tracking-wide uppercase text-lotus mb-1">{dish.tag}</p>
                <h3 className="font-display text-lg text-maroon leading-snug">{dish.name}</h3>
                <p className="text-charcoal font-semibold mt-1">{dish.price}</p>
              </div>
              <TrackableLink
                href={links.whatsappOrder}
                event="whatsapp_order_click"
                eventParams={{ cta_label: "best_sellers", item_name: dish.name }}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f7a6e] hover:bg-[#0d6960] text-white text-sm font-medium px-4 py-2 min-h-[44px] transition"
              >
                <MessageCircle size={15} aria-hidden /> Order on WhatsApp
              </TrackableLink>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE DISH STRIP */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Mumbai Chaat", from: "From AED 8", note: "16 chaats · Jain option" },
            { title: "Family Thalis", from: "From AED 15", note: "Regular, Deluxe, VB Special" },
            { title: "South Indian", from: "From AED 7", note: "Dosa, idly, vada, uttappam" },
            {
              title: "Semolina Pani Puri",
              subtitle: "A UAE first",
              from: "From AED 8",
              note: "Crispy semolina puris, delicious and nutritious",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-charcoal/5 hover:shadow-md transition-shadow relative"
            >
              {card.subtitle && (
                <p className="text-sm font-semibold tracking-[0.18em] uppercase text-lotus-dark mb-2">
                  {card.subtitle}
                </p>
              )}
              <h3 className="font-display text-2xl text-maroon">{card.title}</h3>
              <p className="text-lotus-dark font-semibold mt-2">{card.from}</p>
              <p className="text-sm text-charcoal/70 mt-1">{card.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20 grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3">
            <h2 className="font-display text-3xl md:text-4xl">From Banaras to Abu Dhabi, cooking since 2017</h2>
            <p className="mt-5 text-cream/90 leading-relaxed">
              We are a family from Banaras who opened Vindhya Bhavan in 2017 to bring Abu Dhabi the street food we
              grew up with. Mumbai chaat, South Indian dosa, North Indian curries, fresh tandoor breads. All
              vegetarian. All pure. Made fresh every day since 2017.
            </p>
            <Link
              href="/about/"
              className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-cream text-maroon px-5 py-3 font-medium hover:bg-saffron transition-colors"
            >
              Read our story <ChevronRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="md:col-span-2">
            <ul className="space-y-3 text-cream/95">
              <li className="flex items-start gap-3">
                <Leaf className="mt-0.5 text-saffron" size={20} aria-hidden />
                <span>100% pure vegetarian, Jain options on every section</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 text-saffron" size={20} aria-hidden />
                <span>{site.hoursDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-saffron" size={20} aria-hidden />
                <span>{site.street}, {site.area}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* MENU TEASER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-maroon">
            165 dishes. One promise. Pure vegetarian.
          </h2>
          <p className="mt-4 text-charcoal/80">
            Mumbai chaat, South Indian breakfast, North Indian curries, fresh tandoor breads, traditional thalis,
            Indian sweets. Jain options on every section.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/menu/"
              className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-6 py-3 font-medium transition-colors"
            >
              View full menu <ChevronRight size={18} aria-hidden />
            </Link>
            <TrackableLink
              href={links.menuPdf}
              event="menu_pdf_click"
              eventParams={{ file_url: links.menuPdf }}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream px-6 py-3 font-medium transition-colors"
            >
              Download PDF
            </TrackableLink>
          </div>
        </div>
      </section>

      {/* TIFFIN */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-cream/80 text-sm tracking-[0.25em] uppercase mb-3">Monthly Plans</p>
              <h2 className="font-display text-3xl md:text-4xl">Monthly Tiffin Delivery in Abu Dhabi</h2>
              <p className="mt-4 text-cream/90 leading-relaxed">
                Hot, home-cooked vegetarian meals delivered to your door every day. Choose a monthly or weekly
                plan. Dal, sabzi, rotis, rice. Jain options available. Free delivery across Mohammed Bin Zayed
                City, Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan.
              </p>
              <p className="mt-3 text-cream/70 text-sm">
                Minimum order AED 30. Average delivery 30 to 45 minutes.
              </p>
              <TrackableLink
                href={links.whatsappTiffin}
                event="whatsapp_tiffin_click"
                eventParams={{ plan_type: "general", cta_label: "tiffin_home" }}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cream text-maroon px-6 py-3 font-medium hover:bg-saffron transition-colors"
              >
                <MessageCircle size={18} aria-hidden /> Ask about tiffin plans
              </TrackableLink>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Dal + Sabzi", sub: "Fresh every day" },
                { label: "Rotis", sub: "Fresh from the tandoor" },
                { label: "Rice", sub: "Steamed or flavoured" },
                { label: "Sweet", sub: "Seasonal daily sweet" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white/10 p-5 text-center">
                  <p className="font-display text-xl text-cream">{item.label}</p>
                  <p className="mt-1 text-cream/75 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATERING */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-lotus text-sm tracking-[0.25em] uppercase mb-3">Events and Gatherings</p>
            <h2 className="font-display text-3xl md:text-4xl text-maroon">
              Catering for Indian Families in Abu Dhabi
            </h2>
            <p className="mt-4 text-charcoal/80 leading-relaxed">
              We cater for weddings, birthdays, community gatherings, and corporate meals. Pure vegetarian,
              Jain options available. Chaat counters, thali spreads, curries, sweets. Call to discuss your
              event and budget.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <TrackableLink
                href={links.call}
                event="call_click"
                eventParams={{ phone_number: site.phonePrimary, cta_label: "catering_home" }}
                className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-6 py-3 font-medium transition-colors"
              >
                <Phone size={18} aria-hidden /> Call for catering
              </TrackableLink>
              <TrackableLink
                href={links.whatsappCatering}
                event="whatsapp_catering_click"
                eventParams={{ package_type: "general", cta_label: "catering_home" }}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream px-6 py-3 font-medium transition-colors"
              >
                <MessageCircle size={18} aria-hidden /> WhatsApp for catering
              </TrackableLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { event: "Weddings", detail: "Full vegetarian menus, Jain options" },
              { event: "Birthdays", detail: "Chaat counter, snacks, sweets" },
              { event: "Community Events", detail: "Bulk thalis, dal, sabzi" },
              { event: "Corporate Meals", detail: "Tiffin boxes and buffet options" },
            ].map((item) => (
              <div key={item.event} className="rounded-2xl bg-saffron/20 p-5">
                <h3 className="font-display text-lg text-maroon">{item.event}</h3>
                <p className="mt-1 text-sm text-charcoal/70">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION STRIP */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display text-3xl text-maroon">Find us</h2>
            <p className="mt-4 text-charcoal/85">
              {site.street}
              <br />
              {site.area}, {site.city}, {site.country}
            </p>
            <p className="mt-3 text-charcoal/85">
              {site.hoursDisplay}
              <br />
              {site.hoursChaatDisplay}
            </p>
            <div className="mt-6">
              <CtaRow />
            </div>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden ring-1 ring-charcoal/10 shadow-md bg-white">
            <iframe
              title="Vindhya Bhavan Restaurant location map"
              src={links.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
