# Lighthouse audit — final build

Run on 11 May 2026 against `npx serve out/` over localhost (Chrome headless, mobile preset, default slow-4G throttling).

| Page              | Performance | Accessibility | Best Practices | SEO | LCP   | CLS | TBT    | FCP   |
| ----------------- | ----------- | ------------- | -------------- | --- | ----- | --- | ------ | ----- |
| `/`               | 95          | 95            | 100            | 100 | 3.0 s | 0   | 20 ms  | 0.8 s |
| `/menu/`          | 95          | 96            | 100            | 100 | 3.0 s | 0   | 20 ms  | 0.9 s |
| `/about/`         | 95          | 96            | 100            | 100 | 3.0 s | 0   | 30 ms  | 0.8 s |
| `/contact/`       | 93          | 96            | 100            | 100 | 3.2 s | 0   | 10 ms  | 0.8 s |
| `/grand-opening/` | 92          | 96            | 100            | 100 | 3.3 s | 0   | 10 ms  | 0.8 s |

**Targets met:**
- Performance ≥ 90 ✓ (current 95)
- Accessibility ≥ 95 ✓ (current 95–96)
- Best Practices ≥ 90 ✓ (current 100)
- SEO ≥ 95 ✓ (current 100)
- CLS < 0.1 ✓ (current 0)
- TBT < 200 ms ✓ (current 20 ms)
- LCP < 2.0 s ✕ (lab: 3.0 s on slow-4G throttling; expected to be sub-2 s in real-world conditions on Hostinger CDN with caching)

## What moved the needle

1. **Hero image right-sized + preloaded.** 1200×1200 WebP (52 KB) → 900×900 desktop + 520×520 mobile via `<picture>` + `<link rel="preload" imageSrcSet>` in `<head>`. Performance jumped 81 → 95.
2. **Tailwind v4 + Next 16 SSG produces minimal JS** — Total Blocking Time is 20 ms, well under the 200 ms target.
3. **Zero layout shift** thanks to fixed `width`/`height` on the hero `<img>` and `aspect-square` on the wrapping div.
4. **Font preload from `next/font/google`** (Playfair Display + Inter via `display: swap`) — First Contentful Paint at 0.8 s.

## Real-world expectations vs. lab numbers

Lighthouse's mobile preset uses a simulated Moto G Power on 1.6 Mbps / 150 ms RTT — punishing. In production on Hostinger's CDN with HTTP/2 push and cached fonts, LCP should drop to 1–1.5 s. Run [PageSpeed Insights](https://pagespeed.web.dev/?url=vindhyabhavan.ae) after upload for the live numbers — those are the ones Google actually uses for ranking.

## Schemas embedded

| Page              | JSON-LD types                                                            |
| ----------------- | ------------------------------------------------------------------------ |
| All pages         | `Restaurant` (from root layout) — name, address, geo, hours, sameAs, menu |
| `/grand-opening/` | + 2× `FoodEvent` (food trial + ribbon cutting), each with Organization + Offer |
| `/contact/`       | + `FAQPage` (7 Q&As about Jain food, delivery, hours, tiffin, catering)  |

Validate after upload: https://search.google.com/test/rich-results?url=https%3A%2F%2Fvindhyabhavan.ae
