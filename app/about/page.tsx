import type { Metadata } from "next";
import CtaRow from "@/components/CtaRow";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Vindhya Bhavan | Pure Veg Indian Restaurant Abu Dhabi" },
  description:
    "Pure vegetarian Indian restaurant in MBZ City, Abu Dhabi. Run by the Upadhyay family from Banaras since 2017. Chaat, thalis, biryani, Jain options.",
  alternates: { canonical: `${site.url}/about/` },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "About", item: `${site.url}/about/` }]} />
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 md:py-16">
          <p className="text-saffron text-sm tracking-[0.25em] uppercase mb-3">Our Story</p>
          <h1 className="font-display text-4xl md:text-5xl">
            A family from Banaras, cooking for Abu Dhabi since 2017
          </h1>
          <p className="mt-4 text-cream/90 text-lg max-w-2xl">
            Pure vegetarian. Nutritious. The chaat and home flavours we grew up with, served from our kitchen in
            Mohammed Bin Zayed City.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-12 md:py-16">
        <p className="text-lg leading-relaxed text-charcoal/90">
          We are foodies ourselves. When we moved to Abu Dhabi, being vegetarian, we were always on the lookout for
          good vegetarian food. One day the thought struck us, why not do this ourselves. Why not offer this community
          food that is not just delicious, but nutritious as well. That is how Vindhya Bhavan began in 2017.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-charcoal/90">
          Every year we travel back to North India. We visit restaurants, and we eat on the streets. The chaat of
          Varanasi, the small town snacks, the flavours we grew up with. North Indian street food and chaat are what
          inspired us to bring the same authentic taste and feel to Abu Dhabi.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-charcoal/90">
          We come from a vegetarian family. We always wanted to share with this city the same recipes, and the same
          variety, we enjoy at home. Jain options are available on every section of the menu, prepared without onion,
          garlic, or root vegetables. Vegan options and gluten free rice based options on request.
        </p>

        <h2 className="mt-10 font-display text-2xl md:text-3xl text-maroon">Why &ldquo;Vindhya Bhavan&rdquo;</h2>
        <p className="mt-4 text-lg leading-relaxed text-charcoal/90">
          The name draws inspiration from the Vindhyachal mountain range, which runs through Uttar Pradesh, Madhya
          Pradesh, Bihar, and all the way down into Gujarat. The diversity and the tranquillity of those mountains
          inspire the food of North India, the culture, and the traditions of the people who live around them. That is
          the spirit we wanted in our kitchen.
        </p>

        <h2 className="mt-10 font-display text-2xl md:text-3xl text-maroon">What we missed from home</h2>
        <p className="mt-4 text-lg leading-relaxed text-charcoal/90">
          What we missed most when we came to UAE was the street food of Banaras, our home town. Visiting Dubai on
          weekends, we had a choice of street food, but the hometown flavour was always missing. People often asked us,
          what nutrition can a pani puri offer. That question stayed with us. So we decided to bring Abu Dhabi
          something delicious and nutritious at the same time. Our signature Semolina Pani Puri brings a lighter,
          crunchier version of pani puri to Abu Dhabi, made with the wholesome goodness of semolina.
        </p>

        <h2 className="mt-10 font-display text-2xl md:text-3xl text-maroon">Where to find us</h2>
        <p className="mt-4 text-lg leading-relaxed text-charcoal/90">
          Family run by the Upadhyay family, nine years in. Free home delivery across Mohammed Bin Zayed City,
          Mussafah, Shahama, Khalifa City, Al Wahda, and Al Nahyan. Monthly tiffin plans for families and working
          professionals. Catering for weddings, birthdays, and community events. Cards accepted, cash welcome.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-charcoal/90">
          Come visit us at Shabiya ME-10, right next to Al Surour Park. The kettle is always on.
        </p>
      </section>

      <section className="bg-saffron/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="font-display text-4xl text-maroon">{new Date().getFullYear() - 2017}+</p>
            <p className="mt-2 text-charcoal/80 text-sm">Years serving Abu Dhabi</p>
          </div>
          <div>
            <p className="font-display text-4xl text-maroon">165</p>
            <p className="mt-2 text-charcoal/80 text-sm">Pure vegetarian dishes</p>
          </div>
          <div>
            <p className="font-display text-4xl text-maroon">6</p>
            <p className="mt-2 text-charcoal/80 text-sm">Free delivery zones</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12 text-center">
        <h2 className="font-display text-3xl text-maroon">Come say hello</h2>
        <p className="mt-3 text-charcoal/80">
          {site.street}, {site.area}
        </p>
        <div className="mt-6 flex justify-center">
          <CtaRow />
        </div>
      </section>
    </>
  );
}
