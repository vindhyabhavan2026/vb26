import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, ArrowRight } from "lucide-react";
import GalleryGrid from "@/components/GalleryGrid";
import CtaRow from "@/components/CtaRow";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Food Gallery | Vindhya Bhavan Restaurant Abu Dhabi" },
  description:
    "Food photos from Vindhya Bhavan, Abu Dhabi's pure vegetarian Indian restaurant. Browse thalis, dosa, biryani, sizzlers, noodles, and street food.",
  alternates: { canonical: "https://vindhyabhavan.ae/gallery/" },
  openGraph: {
    title: "Food Gallery | Vindhya Bhavan Restaurant Abu Dhabi",
    description:
      "Pure vegetarian Indian food photography from Vindhya Bhavan Restaurant, Abu Dhabi. Thalis, dosa, biryani, sizzlers, noodles, and street food.",
    url: "https://vindhyabhavan.ae/gallery/",
    images: [{ url: "/client-images/vindhya-bhavan-masala-dosa-abu-dhabi.webp", width: 1200, height: 900 }],
  },
};

const BASE_URL = "https://vindhyabhavan.ae";

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Vindhya Bhavan Food Gallery",
  description: "Pure vegetarian Indian food photography from Vindhya Bhavan Restaurant, Abu Dhabi",
  url: `${BASE_URL}/gallery/`,
  image: [
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/client-images/vindhya-bhavan-vegetarian-thali-abu-dhabi.webp`,
      name: "Vegetarian Thali",
      description: "North Indian vegetarian thali with curries, dal, rice, raita and gulab jamun at Vindhya Bhavan, Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-01.webp`,
      name: "Family Thali",
      description: "Family thali at Vindhya Bhavan Restaurant, Abu Dhabi, with curries, dal, rice, roti and gulab jamun",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-04.webp`,
      name: "Deluxe Thali",
      description: "Deluxe vegetarian thali at Vindhya Bhavan, Mohammed Bin Zayed City, Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-05.webp`,
      name: "Thali",
      description: "Vegetarian thali close-up with rice, curries, dal and gulab jamun at Vindhya Bhavan, Mohammed Bin Zayed City",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/client-images/vindhya-bhavan-masala-dosa-abu-dhabi.webp`,
      name: "Masala Dosa",
      description: "Crispy masala dosa with sambar, tomato chutney and coconut chutney at Vindhya Bhavan Restaurant, Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-14.webp`,
      name: "Plain Dosa",
      description: "Plain dosa with sambar and chutneys at Vindhya Bhavan South Indian restaurant Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-16.webp`,
      name: "Crispy Dosa",
      description: "Crispy dosa with coconut chutney at Vindhya Bhavan Restaurant, Mohammed Bin Zayed City",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/client-images/vindhya-bhavan-veg-biryani-copper-abu-dhabi.webp`,
      name: "Veg Biryani",
      description: "Vegetable dum biryani in hammered copper bowl at Vindhya Bhavan Restaurant, Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-09.webp`,
      name: "Biryani in Copper",
      description: "Vegetable biryani in copper bowl at Vindhya Bhavan Restaurant Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/client-images/vindhya-bhavan-veg-hakka-noodles-abu-dhabi.webp`,
      name: "Veg Hakka Noodles",
      description: "Veg hakka noodles with vegetables at Vindhya Bhavan Restaurant, Mohammed Bin Zayed City, Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-06.webp`,
      name: "Hakka Noodles",
      description: "Veg hakka noodles at Vindhya Bhavan pure vegetarian restaurant Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-08.webp`,
      name: "Noodles",
      description: "Veg noodles with spring onion and vegetables, top view, at Vindhya Bhavan pure vegetarian restaurant Abu Dhabi",
    },
    {
      "@type": "ImageObject",
      contentUrl: `${BASE_URL}/client-images/vindhya-bhavan-pav-bhaji-abu-dhabi.webp`,
      name: "Pav Bhaji",
      description: "Pav bhaji with buttered pav at Vindhya Bhavan Restaurant, Mohammed Bin Zayed City, Abu Dhabi",
    },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <BreadcrumbJsonLd crumbs={[{ name: "Food Gallery", item: "https://vindhyabhavan.ae/gallery/" }]} />

      {/* HERO */}
      <section className="bg-saffron/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16 text-center">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-maroon bg-saffron/40 rounded-full px-3 py-1 mb-4">
            <Leaf size={14} aria-hidden /> 100% Pure Vegetarian
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-maroon">
            Food Gallery
          </h1>
          <p className="mt-4 text-lg text-charcoal/80 max-w-2xl mx-auto">
            A look at what comes out of our kitchen every day. Crispy dosas, hearty thalis,
            fragrant biryani, bold sizzlers, stir-fried noodles, and street food favourites.
            All pure vegetarian, all made with love.
          </p>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        <GalleryGrid />

        {/* Dish descriptions — matches gallery filter categories */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-charcoal/80 text-sm leading-relaxed">
          <div>
            <h2 className="font-display text-xl text-maroon mb-2">Thali</h2>
            <p>
              A full plate with rice, dal, two or three curries, raita, gulab jamun, roti, and a drink.
              North Indian home cooking served the way it is meant to be: complete, filling, and made fresh.
              Jain thali available on request.
            </p>
            <Link
              href="/menu/"
              className="inline-flex items-center gap-1 mt-3 text-maroon font-medium hover:text-lotus transition-colors"
            >
              See thali on menu <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            <h2 className="font-display text-xl text-maroon mb-2">South Indian</h2>
            <p>
              Crispy dosa served with sambar, coconut chutney, and tomato chutney. Made from fermented batter
              prepared fresh every day. Plain dosa, masala dosa, and rava dosa available from 6:30 AM, seven days a week.
            </p>
            <Link
              href="/menu/"
              className="inline-flex items-center gap-1 mt-3 text-maroon font-medium hover:text-lotus transition-colors"
            >
              See dosa on menu <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            <h2 className="font-display text-xl text-maroon mb-2">Biryani</h2>
            <p>
              Vegetable dum biryani slow-cooked in a sealed copper handi with whole spices and fragrant basmati rice.
              Traditional dum method, no shortcuts. Served with raita. Jain biryani without onion and garlic available.
            </p>
            <Link
              href="/menu/"
              className="inline-flex items-center gap-1 mt-3 text-maroon font-medium hover:text-lotus transition-colors"
            >
              See biryani on menu <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            <h2 className="font-display text-xl text-maroon mb-2">Noodles</h2>
            <p>
              Veg hakka noodles stir-fried with bell peppers, spring onion, and fresh vegetables. Indo-Chinese style,
              made without eggs. Served in a white bowl, hot and crisp from the wok.
            </p>
            <Link
              href="/menu/"
              className="inline-flex items-center gap-1 mt-3 text-maroon font-medium hover:text-lotus transition-colors"
            >
              See noodles on menu <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            <h2 className="font-display text-xl text-maroon mb-2">Street Food</h2>
            <p>
              Pav bhaji: spiced mashed vegetables cooked on a tawa with butter, served with soft buttered pav.
              A Mumbai street food classic made pure vegetarian. Available for dine-in and delivery.
            </p>
            <Link
              href="/menu/"
              className="inline-flex items-center gap-1 mt-3 text-maroon font-medium hover:text-lotus transition-colors"
            >
              See street food on menu <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            Come taste it for yourself
          </h2>
          <p className="text-cream/80 mb-7 max-w-xl mx-auto">
            Shabiya ME-10, near Al Surour Park, Mohammed Bin Zayed City, Abu Dhabi.
            Open every day, 6:30 AM to 11:30 PM. Free home delivery.
          </p>
          <CtaRow centered />
        </div>
      </section>
    </>
  );
}
