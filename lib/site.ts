export const site = {
  name: "Vindhya Bhavan Restaurant",
  shortName: "Vindhya Bhavan",
  tagline: "Abu Dhabi's Chaat Specialist Since 2017",
  promise: "A Vegetarian Promise",
  description:
    "Pure vegetarian Indian restaurant in MBZ City, Abu Dhabi. 165 dishes, Jain options, free delivery. Banaras family since 2017. Open daily 6:30 AM to 11:30 PM.",
  url: "https://vindhyabhavan.ae",
  ogImage: "/og.jpg",
  established: "11 May 2017",
  tradeLicence: "CN-2336269",
  legalName: "Vindhya Bhavan Restaurant L.L.C - S.P.C",

  // Phones
  phonePrimary: "+971568580788",
  phonePrimaryDisplay: "+971 56 858 0788",
  phoneSecondary: "+971568405636",
  phoneSecondaryDisplay: "+971 56 840 5636",
  email: "namaste@vindhyabhavan.ae",

  // Address
  street: "Shabiya ME-10, near Al Surour Park",
  area: "Mohammed Bin Zayed City",
  city: "Abu Dhabi",
  country: "United Arab Emirates",
  countryCode: "AE",
  // Coordinates from owner's Maps share, 2026-05-06
  lat: 24.331322,
  lng: 54.535706,

  // Hours (restaurant + chaat counter)
  hoursRestaurant: { open: "06:30", close: "23:30" },
  hoursChaat: { open: "16:00", close: "22:30" },
  hoursDisplay: "Every day, 6:30 AM to 11:30 PM",
  hoursChaatDisplay: "Chaat counter, 4:00 PM to 10:30 PM",

  // Delivery
  deliveryZones: [
    "Mohammed Bin Zayed City",
    "Mussafah",
    "Shahama",
    "Khalifa City",
    "Al Wahda",
    "Al Nahyan",
  ],

  // Grand opening
  foodTrial: { date: "2026-05-13", time: "18:00", display: "Wednesday, 13 May 2026, 6:00 PM" },
  grandOpening: { date: "2026-05-14", time: "12:00", display: "Thursday, 14 May 2026, 12:00 Noon" },
} as const;

// Deep links (used on every page)
export const links = {
  call: `tel:${site.phonePrimary}`,
  callSecondary: `tel:${site.phoneSecondary}`,
  whatsapp: "https://wa.me/971568580788",
  whatsappOrder:
    "https://wa.me/971568580788?text=Hi%20Vindhya%20Bhavan%2C%20I%20want%20to%20place%20a%20food%20order.%20Please%20share%20today%27s%20fastest%20available%20items%20and%20delivery%20time.",
  whatsappMenu:
    "https://wa.me/971568580788?text=Hi%20Vindhya%20Bhavan%2C%20I%20saw%20your%20menu%20on%20the%20website.%20I%20want%20to%20order%20food%20for%20delivery.%20My%20area%20is%20____.",
  whatsappChaat:
    "https://wa.me/971568580788?text=Hi%20Vindhya%20Bhavan%2C%20I%20want%20to%20order%20chaat.%20Please%20confirm%20what%20is%20available%20now%20and%20whether%20delivery%20is%20possible%20to%20my%20area.",
  whatsappTiffin:
    "https://wa.me/971568580788?text=Hi%20Vindhya%20Bhavan%2C%20I%20want%20details%20for%20vegetarian%20tiffin.%20Area%3A%20____.%20Number%20of%20people%3A%20____.%20Jain%20required%3A%20Yes%2FNo.",
  whatsappRsvp:
    "https://wa.me/971568580788?text=Hello%2C%20RSVP%20for%20the%20Vindhya%20Bhavan%20grand%20opening",
  whatsappCatering:
    "https://wa.me/971568580788?text=Hi%20Vindhya%20Bhavan%2C%20I%20need%20vegetarian%20catering.%20Date%3A%20____.%20Guests%3A%20____.%20Location%3A%20____.%20Jain%20required%3A%20Yes%2FNo.",
  email: `mailto:${site.email}`,
  maps: "https://www.google.com/maps?hl=en&mat=CS02jHmwZd_RElcBTVDHntyrQFHul9lI1UQLfV21Arw_Lgr60uRXP-8S1om5fjDbhEVLyzynmBetcX1m6CwBb6RSH7BfDkLSzRGvLmiHhAhFy25Vcox8myDLWLa67YAXxVA&authuser=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KQ0--9DPOV4-MSx8CQ5Y3P9m&daddr=near+Al+Surour+Park+-+Shabiya+-+ME10+-+Abu+Dhabi+-+United+Arab+Emirates",
  mapsEmbed: `https://www.google.com/maps?q=${site.lat},${site.lng}&z=16&output=embed`,
  menuPdf: "/assets/menu/vindhya-bhavan-new-menu.pdf",
  messMenuPdf: "/mess-menu.pdf",
  // Social (active accounts; YouTube + TikTok not live yet, so excluded)
  instagram: "https://www.instagram.com/vindhyabhavan/",
  facebook: "https://www.facebook.com/people/Vindhya-Bhavan-Restaurant/61589721325846/",
  pinterest: "https://www.pinterest.com/vindhyabhavan2026/",
  youtube: "https://www.youtube.com/@VindhyaBhavaan",
  gmb: "https://www.google.com/maps?q=24.331322,54.535706&z=17",
  gmbProfile: "https://share.google/F8rrE3HIQ7k4oePc8",
  gmbReview: "https://www.google.com/maps/search/Vindhya+Bhavan+Restaurant+Shabiya+ME-10+Abu+Dhabi/@24.331322,54.535706,17z",
  tripadvisor: "https://www.tripadvisor.com/Restaurant_Review-g294013-d34381594-Reviews-Vindhya_Bhavan_Restaurant-Abu_Dhabi_Emirate_of_Abu_Dhabi.html",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu/", label: "Menu" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
] as const;
