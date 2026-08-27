import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Vindhya Bhavan Restaurant" },
  description:
    "Privacy policy for Vindhya Bhavan Restaurant website. Learn how we collect, use, and protect your data under UAE data protection law.",
  alternates: { canonical: "https://vindhyabhavan.ae/privacy-policy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
    <BreadcrumbJsonLd crumbs={[{ name: "Privacy Policy", item: "https://vindhyabhavan.ae/privacy-policy/" }]} />
    <div className="bg-cream">
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 md:py-16">
          <h1 className="font-display text-4xl md:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-cream/80">Last updated: 26 May 2026</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 md:py-16 prose prose-charcoal max-w-none">
        <h2>Who we are</h2>
        <p>
          This website is operated by <strong>Vindhya Bhavan Restaurant</strong>, located at Shabiya ME-10, near
          Al Surour Park, Mohammed Bin Zayed City, Abu Dhabi, UAE. Trade Licence issued by the Abu Dhabi Department of
          Economic Development.
        </p>
        <p>
          You can contact us about this privacy policy at{" "}
          <a href="mailto:namaste@vindhyabhavan.ae">namaste@vindhyabhavan.ae</a> or by calling{" "}
          <a href="tel:+971568580788">+971 56 858 0788</a>.
        </p>

        <h2>What data we collect</h2>
        <p>We collect the following categories of data when you use this website:</p>
        <ul>
          <li>
            <strong>Analytics data</strong> (with your consent): pages visited, time on site, country/city of access,
            browser type, device type, and referral source. This data is collected by Google Analytics (GA4) and is
            anonymised. No individual user profiles are created.
          </li>
          <li>
            <strong>Contact data</strong> (voluntarily provided): if you call us or send us a WhatsApp message, we
            receive your phone number. We use this solely to respond to your enquiry.
          </li>
          <li>
            <strong>Order data</strong> (voluntarily provided): if you place an order by phone or WhatsApp, we collect
            your name, delivery address, and phone number. We use this solely to fulfil your order.
          </li>
        </ul>
        <p>
          We do <strong>not</strong> collect payment card details on this website. We do not run advertising campaigns
          and do not use advertising or retargeting cookies.
        </p>

        <h2>Cookies</h2>
        <p>
          This website uses cookies for analytics purposes only. We use Google Analytics (GA4), managed via Google Tag
          Manager (GTM). Analytics cookies are only activated after you give your consent via the cookie banner.
        </p>
        <p>
          We also use a single functional cookie (<code>vindhya_consent_v1</code>) to remember your cookie consent
          choice. This cookie contains no personal data and is required for the website to function correctly.
        </p>
        <p>
          You can withdraw your consent at any time by clearing your browser cookies and declining again when the
          consent banner reappears.
        </p>

        <h2>How we use your data</h2>
        <ul>
          <li>To understand how visitors use our website (analytics, only with consent)</li>
          <li>To process and deliver food orders placed by phone or WhatsApp</li>
          <li>To respond to enquiries and contact requests</li>
        </ul>
        <p>We do not sell, rent, or share your personal data with third parties for marketing purposes.</p>

        <h2>Third-party services</h2>
        <p>We use the following third-party services on this website:</p>
        <ul>
          <li>
            <strong>Google Analytics (GA4)</strong> and <strong>Google Tag Manager</strong>: analytics and tag
            management. Data is processed by Google LLC. See{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong>Google Maps</strong>: embedded map on the contact page. Google may set cookies if you interact
            with the map.
          </li>
        </ul>

        <h2>Data retention</h2>
        <p>
          Analytics data is retained for 14 months in Google Analytics, in line with standard GA4 settings. Order and
          contact data is kept only as long as needed to fulfil your order or enquiry and is not stored in any online
          database.
        </p>

        <h2>Your rights under UAE law</h2>
        <p>
          Under Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL), you have the right to:
        </p>
        <ul>
          <li>Know what personal data we hold about you</li>
          <li>Correct inaccurate personal data</li>
          <li>Request deletion of your personal data</li>
          <li>Withdraw consent at any time without affecting the lawfulness of processing before withdrawal</li>
        </ul>
        <p>
          To exercise any of these rights, contact us at{" "}
          <a href="mailto:namaste@vindhyabhavan.ae">namaste@vindhyabhavan.ae</a>.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top of this page shows when it was last revised.
          Continued use of the website after changes are published constitutes acceptance of the updated policy.
        </p>

        <p className="mt-10 text-sm text-charcoal/75">
          <Link href="/" className="underline hover:text-maroon">
            Back to home
          </Link>
        </p>
      </article>
    </div>
    </>
  );
}
