import Link from "next/link";
import { Home, Menu as MenuIcon, Phone } from "lucide-react";
import { site, links } from "@/lib/site";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-saffron/20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 md:py-28 text-center">
        <p className="font-display text-7xl md:text-8xl text-maroon font-bold">404</p>
        <h1 className="font-display text-3xl md:text-4xl text-maroon mt-3">
          Looks like this dish isn&apos;t on the menu
        </h1>
        <p className="mt-4 text-charcoal/80">
          We couldn&apos;t find the page you were looking for. The kettle is still on though, and
          the kitchen is open.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-5 py-3 font-medium transition-colors"
          >
            <Home size={18} aria-hidden /> Back home
          </Link>
          <Link
            href="/menu/"
            className="inline-flex items-center gap-2 rounded-2xl bg-maroon hover:bg-maroon-deep text-white px-5 py-3 font-medium transition-colors"
          >
            <MenuIcon size={18} aria-hidden /> Browse the menu
          </Link>
          <a
            href={links.call}
            className="inline-flex items-center gap-2 rounded-2xl bg-white text-maroon ring-1 ring-maroon/20 hover:bg-saffron/30 px-5 py-3 font-medium transition-colors"
          >
            <Phone size={18} aria-hidden /> Call {site.phonePrimaryDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
