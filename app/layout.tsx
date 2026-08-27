import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ConsentBanner from "@/components/ConsentBanner";
import StickyMobileCta from "@/components/StickyMobileCta";
import { site } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  alternates: {
    canonical: site.url,
    languages: { "en-AE": site.url, "x-default": site.url },
  },
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    "Indian restaurant Abu Dhabi",
    "vegetarian restaurant Abu Dhabi",
    "chaat Abu Dhabi",
    "pani puri Abu Dhabi",
    "Jain food Abu Dhabi",
    "South Indian Abu Dhabi",
    "MBZ City restaurant",
    "Shabiya ME-10",
    "Vindhya Bhavan",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name}, ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    locale: "en_AE",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [site.ogImage],
  },
  icons: {
    icon: [{ url: "/icon-64.png", sizes: "64x64", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  other: {
    "geo.region": "AE-AZ",
    "geo.placename": "Abu Dhabi",
    "geo.position": `${site.lat};${site.lng}`,
    ICBM: `${site.lat}, ${site.lng}`,
  },
};

export const viewport = {
  themeColor: "#6B1F1A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" className={`${playfair.variable} ${inter.variable} h-full`}>
      <head>
        {/* Google Consent Mode v2 — must run before GTM */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KWXV9DFR');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-NEJWGKB0TY" />
        <script
          dangerouslySetInnerHTML={{
            __html: `gtag('js',new Date());gtag('config','G-NEJWGKB0TY');`,
          }}
        />
        {/* End Google Analytics */}
        <link rel="preconnect" href="https://www.google.com" />
        <link rel="preconnect" href="https://vindhyabhavan-blog.azurewebsites.net" />
        <link
          rel="preload"
          as="image"
          href="/client-images/vindhya-bhavan-masala-dosa-abu-dhabi.webp"
          imageSrcSet="/client-images/vindhya-bhavan-masala-dosa-abu-dhabi.webp 520w"
          imageSizes="(min-width: 768px) 520px, 100vw"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal pb-16 md:pb-0">
        {/* Google Tag Manager (noscript) */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KWXV9DFR" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        {/* End Google Tag Manager (noscript) */}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd />
        <StickyMobileCta />
        <ConsentBanner />
      </body>
    </html>
  );
}
