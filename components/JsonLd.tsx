import { site, links } from "@/lib/site";

const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  alternateName: "Vindhya Bhavan",
  description:
    "Pure vegetarian Indian restaurant in Mohammed Bin Zayed City, Abu Dhabi, run by the Upadhyay family from Banaras (Varanasi) since 2017. 165 dishes across 20 sections including Mumbai chaat, South Indian, North Indian, biryani, thalis, and Indian sweets. Jain options on every section. Home of the Semolina Pani Puri, a UAE first. Free home delivery.",
  image: `${site.url}${site.ogImage}`,
  logo: `${site.url}/logo-hero.webp`,
  "@id": `${site.url}/`,
  url: `${site.url}/`,
  telephone: site.phonePrimary,
  email: site.email,
  priceRange: "AED 1 to AED 26",
  foundingDate: "2017-05-11",
  servesCuisine: [
    "Indian",
    "North Indian",
    "South Indian",
    "Gujarati",
    "Chaat",
    "Vegetarian",
    "Jain",
    "Indo-Chinese",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.street}, ${site.area}`,
    addressLocality: site.city,
    addressRegion: site.city,
    addressCountry: site.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.lat,
    longitude: site.lng,
  },
  hasMap: `https://www.google.com/maps?q=${site.lat},${site.lng}`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      name: "Restaurant",
      dayOfWeek: allDays,
      opens: site.hoursRestaurant.open,
      closes: site.hoursRestaurant.close,
    },
    {
      "@type": "OpeningHoursSpecification",
      name: "Chaat counter",
      dayOfWeek: allDays,
      opens: site.hoursChaat.open,
      closes: site.hoursChaat.close,
    },
  ],
  menu: `${site.url}/menu/`,
  hasMenu: `${site.url}/menu/`,
  acceptsReservations: true,
  paymentAccepted: "Cash, Credit Card, Debit Card",
  currenciesAccepted: "AED",
  areaServed: site.deliveryZones.map((z) => ({ "@type": "City", name: z })),
  sameAs: [links.instagram, links.facebook, links.pinterest],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: site.phonePrimary,
      contactType: "reservations",
      areaServed: "AE",
      availableLanguage: ["en", "hi"],
    },
    {
      "@type": "ContactPoint",
      telephone: site.phoneSecondary,
      contactType: "customer service",
      areaServed: "AE",
      availableLanguage: ["en", "hi"],
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
