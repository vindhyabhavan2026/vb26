import { site } from "@/lib/site";

// Two Event records: Food Trial (Wed 13 May 6 PM) and Grand Opening (Thu 14 May 12 Noon).
// Sitelinks / Search rich results may surface these. Times are in Asia/Dubai (+04:00).
const events = [
  {
    "@context": "https://schema.org",
    "@type": "FoodEvent",
    name: "Vindhya Bhavan Restaurant, Food Trial",
    startDate: "2026-05-13T18:00:00+04:00",
    endDate: "2026-05-13T23:00:00+04:00",
    eventStatus: "https://schema.org/EventCompleted",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Restaurant",
      name: site.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        addressLocality: site.area,
        addressRegion: site.city,
        addressCountry: site.countryCode,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng },
    },
    image: [`${site.url}${site.ogImage}`],
    description:
      "Pre-opening food trial at Vindhya Bhavan. Come taste the menu from 6 PM. All welcome. Pure vegetarian.",
    offers: {
      "@type": "Offer",
      url: `${site.url}/grand-opening/`,
      price: "0",
      priceCurrency: "AED",
      availability: "https://schema.org/SoldOut",
      validFrom: "2026-05-11T00:00:00+04:00",
    },
    organizer: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FoodEvent",
    name: "Vindhya Bhavan Restaurant, Grand Opening",
    startDate: "2026-05-14T12:00:00+04:00",
    endDate: "2026-05-14T15:00:00+04:00",
    eventStatus: "https://schema.org/EventCompleted",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Restaurant",
      name: site.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        addressLocality: site.area,
        addressRegion: site.city,
        addressCountry: site.countryCode,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng },
    },
    image: [`${site.url}${site.ogImage}`],
    description:
      "Ribbon cutting at 12 Noon followed by lunch and chaat counter open all day. Family welcome. Pure vegetarian.",
    offers: {
      "@type": "Offer",
      url: `${site.url}/grand-opening/`,
      price: "0",
      priceCurrency: "AED",
      availability: "https://schema.org/SoldOut",
      validFrom: "2026-05-11T00:00:00+04:00",
    },
    organizer: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  },
];

export default function EventJsonLd() {
  return (
    <>
      {events.map((e, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(e) }}
        />
      ))}
    </>
  );
}
