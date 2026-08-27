import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-maroon/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image
            src="/logo-hero.webp"
            alt="Vindhya Bhavan Restaurant Logo"
            width={48}
            height={48}
            className="rounded-full"
            priority
          />
          <span className="font-display text-maroon leading-tight">
            <span className="block font-bold text-base sm:text-xl">Vindhya Bhavan</span>
            <span className="hidden sm:block text-xs tracking-[0.2em] uppercase text-maroon/70">
              A Vegetarian Promise
            </span>
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-charcoal hover:text-lotus transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="tel:+971568580788"
            className="inline-flex items-center gap-2 rounded-2xl bg-lotus hover:bg-lotus-dark text-white px-4 py-2 transition-colors"
          >
            Call now
          </a>
        </nav>
        <a
          href="tel:+971568580788"
          className="md:hidden inline-flex items-center gap-2 rounded-2xl bg-lotus text-white px-3 py-3 text-sm font-medium min-h-[44px]"
        >
          Call
        </a>
      </div>
      <nav
        aria-label="Mobile"
        className="md:hidden border-t border-maroon/10 px-4 py-2 flex flex-wrap gap-1 text-sm"
      >
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="inline-flex items-center justify-center py-3 px-3 min-h-[44px] min-w-[44px] text-charcoal whitespace-nowrap">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
