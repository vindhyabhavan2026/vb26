import Link from "next/link";
import {
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaWhatsapp,
  FaYoutube,
  FaGoogle,
} from "react-icons/fa6";
import { FaTripadvisor } from "react-icons/fa";
import { site, links, nav } from "@/lib/site";
import TrackableLink from "@/components/TrackableLink";
import GmbIcon from "@/components/icons/GmbIcon";

export default function Footer() {
  return (
    <footer className="bg-maroon text-cream mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Col 1 — Restaurant info (full width on mobile, 1 col on desktop) */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="font-display text-2xl mb-3">Vindhya Bhavan Restaurant</h3>
          <p className="text-cream/80 text-sm leading-relaxed">
            {site.street}
            <br />
            {site.area}, {site.city}
            <br />
            {site.country}
          </p>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex items-center min-h-[44px]">
              <a href={links.call} className="inline-flex items-center min-h-[44px] py-2 hover:underline">
                {site.phonePrimaryDisplay}
              </a>{" "}
              <span className="ml-1">(WhatsApp + calls)</span>
            </div>
            <div className="flex items-center min-h-[44px]">
              <a href={links.callSecondary} className="inline-flex items-center min-h-[44px] py-2 hover:underline">
                {site.phoneSecondaryDisplay}
              </a>{" "}
              <span className="ml-1">(calls only)</span>
            </div>
            <div className="flex items-center min-h-[44px]">
              <a href="mailto:namaste@vindhyabhavan.ae" className="inline-flex items-center min-h-[44px] py-2 hover:underline">Email us</a>
            </div>
          </div>
        </div>

        {/* Col 2 — Quick links */}
        <div className="col-span-1">
          <h4 className="font-display text-xl mb-3">Quick links</h4>
          <ul className="space-y-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/grand-opening/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Grand Opening
              </Link>
            </li>
            <li>
              <TrackableLink
                href={links.menuPdf}
                event="menu_pdf_click"
                eventParams={{ cta_label: "footer", file_url: links.menuPdf }}
                className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline"
              >
                Download menu PDF
              </TrackableLink>
            </li>
            <li>
              <Link href="/privacy-policy/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3 — Order and services */}
        <div className="col-span-1">
          <h4 className="font-display text-xl mb-3">Order and services</h4>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/chaat-abu-dhabi/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Chaat in Abu Dhabi
              </Link>
            </li>
            <li>
              <Link href="/south-indian-breakfast-mbz-city/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                South Indian Breakfast
              </Link>
            </li>
            <li>
              <Link href="/vegetarian-thali-abu-dhabi/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Vegetarian Thali
              </Link>
            </li>
            <li>
              <Link href="/jain-food-abu-dhabi/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Jain Food Abu Dhabi
              </Link>
            </li>
            <li>
              <Link href="/monthly-tiffin-abu-dhabi/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Monthly Tiffin Delivery
              </Link>
            </li>
            <li>
              <Link href="/vegetarian-catering-abu-dhabi/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Vegetarian Catering
              </Link>
            </li>
            <li>
              <Link href="/delivery-areas/" className="inline-flex items-center min-h-[44px] py-2 px-3 min-w-[44px] hover:underline">
                Delivery Areas
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4 — Follow us (full width on mobile, 1 col on desktop) */}
        <div className="col-span-2 lg:col-span-1">
          <h4 className="font-display text-xl mb-3">Follow us</h4>
          <ul className="flex flex-wrap gap-2">
            {[
              { href: links.instagram, label: "Instagram", Icon: FaInstagram },
              { href: links.facebook, label: "Facebook", Icon: FaFacebook },
              { href: links.pinterest, label: "Pinterest", Icon: FaPinterest },
              { href: links.youtube, label: "YouTube", Icon: FaYoutube },
              { href: links.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
              { href: links.gmb, label: "Google Business", Icon: FaGoogle },
              { href: links.gmbProfile, label: "Google Business profile", Icon: GmbIcon },
              { href: links.tripadvisor, label: "TripAdvisor", Icon: FaTripadvisor },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-cream/10 hover:bg-cream/20 w-11 h-11 inline-flex items-center justify-center"
                >
                  <Icon size={18} aria-hidden />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-cream/75 leading-relaxed">
            {site.hoursDisplay}
          </p>
          <p className="mt-1 text-sm text-cream/60 leading-relaxed">
            {site.hoursChaatDisplay}
          </p>
        </div>

      </div>

      <div className="border-t border-cream/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 text-xs text-cream/70 flex flex-wrap items-center justify-between gap-2">
          <p>
            {site.legalName} · Trade Licence {site.tradeLicence} · Established {site.established}
          </p>
          <p>© {new Date().getFullYear()} Vindhya Bhavan Restaurant</p>
        </div>
      </div>
    </footer>
  );
}
