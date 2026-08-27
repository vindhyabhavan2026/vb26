# Vindhya Bhavan — Build Brief v22 UPGRADED
## Visual elevation plus business engine — annotated against live codebase (2026-05-29)

This is the upgraded version of the original BMB brief. Every task has been cross-checked against
the actual repository. Status, file paths, and instructions are corrected for what the codebase
already contains so you do not redo done work or get tripped up by wrong assumptions.

---

## CODEBASE DISCOVERY (confirmed before editing)

| Item | Confirmed Value |
|---|---|
| Framework | Next.js 16.2.6, App Router |
| Styling | Tailwind CSS 4 (uses `@import "tailwindcss"` not `@tailwind base`) |
| Package manager | npm |
| Deployment | Vercel, production alias `vindhyabhavan.ae` |
| GA4 | G-NEJWGKB0TY |
| GTM | GTM-KWXV9DFR |
| Consent Mode | v2, fires before GTM inline in `<head>` |
| Fonts | `Playfair_Display` + `Inter` via `next/font/google` — self-hosted, zero layout shift |
| Image formats config | `next.config.ts` has `remotePatterns` but NO `formats` key |
| Scripts load method | Raw inline `dangerouslySetInnerHTML` in `<head>`, NOT `next/script` |
| Tracking layer | `lib/track.ts` — `trackEvent()` fires `gtag()` + `dataLayer.push()` |
| Tracking wrapper | `components/TrackableLink.tsx` — used on all major CTAs |
| Email obfuscation | `components/ObfuscatedEmailListItem.tsx` used on contact page, NOT in footer |
| Brand palette | Maroon, Saffron, Lotus (coral), Cream, Charcoal (NOT "Navy, Gold, Ivory") |
| priceRange in schema | `"AED 1 to AED 22"` — minimum dish in menu is AED 7, so AED 1 floor is incorrect |
| Hero image | Logo image (`logo-hero.webp`) — no food photography hero yet |
| Gallery | Exists at `app/gallery/page.tsx` + `components/GalleryGrid.tsx`, 8 images |
| Testimonials | Section exists in `app/page.tsx` but hidden behind `gbpRating > 0` guard |

---

## FILE MAP (use these exact paths, do not search)

```
06_website/
  app/
    layout.tsx               Root layout, fonts, GTM, GA4, viewport
    globals.css              Tailwind CSS 4 config, custom colors, fonts
    page.tsx                 Homepage, Restaurant JSON-LD schema
    menu/
      page.tsx               Menu page, category chips, PDF CTA
      data.ts                All 165 dishes with prices and section IDs
    blog/
      page.tsx               Blog listing, localImageOverrides
      [slug]/page.tsx        Blog post template, ISR, featured image
    gallery/
      page.tsx               Gallery page wrapper
    contact/page.tsx
    about/page.tsx
    grand-opening/page.tsx
    delivery-areas/page.tsx
    monthly-tiffin-abu-dhabi/page.tsx
    vegetarian-catering-abu-dhabi/page.tsx
    chaat-abu-dhabi/page.tsx
    jain-food-abu-dhabi/page.tsx
    vegetarian-thali-abu-dhabi/page.tsx
    south-indian-breakfast-mbz-city/page.tsx
    privacy-policy/page.tsx
  components/
    Header.tsx               Sticky header, desktop nav, mobile nav
    Footer.tsx               4-col footer grid, social icons
    StickyMobileCta.tsx      Fixed bottom bar (Call, WhatsApp, Directions, Menu)
    ConsentBanner.tsx        GA4 Consent Mode v2 UI
    CtaRow.tsx               Reusable CTA row (Call, WhatsApp, Directions)
    TrackableLink.tsx        "use client" anchor that fires trackEvent() on click
    GalleryGrid.tsx          "use client" gallery with lightbox
    JsonLd.tsx               Sitewide schema injection
    ObfuscatedEmailListItem.tsx  JS-assembled email (used on contact page only)
    EventJsonLd.tsx
    BreadcrumbJsonLd.tsx
    FaqJsonLd.tsx
  lib/
    site.ts                  NAP data, all phone/WhatsApp/social deep links
    track.ts                 trackEvent() — gtag + dataLayer dual-fire
  next.config.ts             trailingSlash, remotePatterns (no formats key yet)
  package.json
  tailwind.config.ts         (verify if exists; Tailwind 4 may use CSS-only config)
  public/
    logo-hero.webp           Current hero image — restaurant logo, 900px wide
    logo-hero-mobile.webp    Mobile version — 520px wide
    gallery/                 8 gallery WebP images (01,04,06,09,11,13,14,16)
    blog-images/             Blog featured image overrides
    assets/menu/             vindhya-bhavan-new-menu.pdf
```

---

## STATUS MATRIX (read before touching anything)

| Task | Status | Notes |
|---|---|---|
| A1 Hero | STRUCTURE EXISTS, BLOCKED ON ASSETS | Logo image in place, no food photography yet |
| A2 Gallery | STRUCTURE EXISTS, ImageObject schema MISSING | Gallery page and component built, schema not added |
| A3 Typography | DONE — no action needed | Playfair + Inter via next/font/google, correct weights |
| A4 Whitespace | PARTIAL — can improve | Good base spacing, room for more generous rhythm |
| A5 Testimonials | BLOCKED ON OWNER CONTENT | Section coded, hidden behind gbpRating guard |
| A6 Reservation CTA | NOT DONE | `links.whatsappRsvp` exists but points to old RSVP message |
| A7 Palette | DONE — no action needed | Maroon/Saffron/Cream, WCAG AA passes |
| B1 Tracking | DONE — no action needed | trackEvent fires gtag + dataLayer; all CTAs wired |
| B2 Blog LCP | PARTIAL — one line in next.config | `priority` set; `formats` key missing from next.config |
| B3 TBT | TODO — GTM not on next/script | Raw inline scripts; GalleryGrid already "use client" |
| B4 priceRange | BLOCKED ON OWNER — floor is wrong | AED 1 is incorrect; minimum dish is AED 7 |
| B5 Menu PDF | OWNER ACTION — cannot inspect PDF | Check if PDF has selectable text |
| B6 Titles over 60 chars | PARTIAL — 2 confirmed, blog posts TBD | Homepage (68 chars) and Chaat (67 chars) confirmed |
| B7 Menu small fonts | TODO — audit needed | `text-xs` found in homepage, need menu page audit |
| B8 Email obfuscation | PARTIAL — contact done, footer not | ObfuscatedEmailListItem used on contact, footer still has raw mailto |

---

## NON-NEGOTIABLE SAFETY PROTOCOL
(unchanged from original — read this whole section before touching any file)

### A. Branch and deploy safety
- Never commit to main or the production branch. Create a feature branch, for example `elevate-v22`, and open a pull request.
- Verify on the Vercel preview deployment the branch generates. Do not merge to production until every acceptance check and the final regression gate pass.

### B. Step 0 — capture baseline before editing
- Run the project build and save the full output, including bundle size per route.
- Record Lighthouse mobile LCP, CLS and TBT for the homepage, `/menu/` and one blog post.
- Save the homepage rendered HTML and the Restaurant JSON-LD block as-is.
- Record: number of URLs in sitemap.xml, that all return HTTP 200, the schema @type values per template, the canonical count, and the exact NAP strings below.

**Protected NAP strings (byte-identical — do not touch):**
- Address: `Shabiya ME-10, near Al Surour Park, Mohammed Bin Zayed City` (in `lib/site.ts`)
- Hours: opens `11:00`, closes `23:00` (in Restaurant schema in `app/page.tsx`)
- Phone primary: `+971568580788` (in `lib/site.ts`)
- Phone secondary: `+971568405636` (in `lib/site.ts`)
- Licence: `CN-2336269` (in `lib/site.ts`)

### C. Change discipline
- One task, one focused commit, clear message. After each task: `npm run build` and TypeScript check must pass before the next.
- Touch only the lines a task needs. Do not reformat surrounding code.
- If a task cannot meet its acceptance criteria without touching a protected item, STOP and report.

### D. Hard do-not-touch list
- NAP content (see B above)
- Canonical tags, `sitemap.xml`, `robots.txt` and its AI-crawler rules
- Existing schema types and fields, except the B4 priceRange correction
- The enforced Content-Security-Policy and other security headers
- URLs, slugs, redirects, H1 text content
- Existing `next.config.ts` image keys. You may ADD the `formats` key (B2), never remove existing keys
- Font configuration in `app/layout.tsx` — already correct, do not touch

### E. Forbidden actions
- No framework or library version bumps. Do not upgrade Next.js, React, or any package.
- Do not switch package manager and do not regenerate the lockfile.
- Permitted dependency additions: `@next/bundle-analyzer` as devDependency only.
- Do not add image sliders, carousel libraries, animation frameworks, or gallery plugins.
- No repo-wide reformatting, no Prettier or eslint --fix across files.
- Do not rename, move, or delete files or folders.
- Never silence the build. Do not set `typescript.ignoreBuildErrors` or `eslint.ignoreDuringBuilds`.
- Do not edit page copy, menu items, prices, or URLs beyond the explicit B4, B6, and B7 items.
- Do not remove or weaken any existing schema, canonical, meta robots, sitemap, or robots entry.
- Do not add third-party scripts beyond what is specified.

### F. Stop and ask if
- Photography assets for A1 or A2 are missing (see Photography Note below)
- The real menu price ceiling for B4 is unknown (AED 22 appears correct, but the floor AED 1 needs owner confirmation)
- A metric regresses and the cause is not obvious
- The build, type-check, or lint fails for a reason outside your current change

### Photography Note
The hero (A1) and gallery (A2) need real, high-quality food and restaurant images supplied by BMB.
Until those assets are provided, build the components and mark with a visible `{/* TODO: replace with real food photography */}` comment.
Do not ship placeholder or stock images to production.
If assets are not in the repo when you start: complete the structure, flag it, and continue with other tasks.
Current gallery images are at `public/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-0N.webp`.
New images should follow the same naming convention.

---

## GROUP A — VISUAL ELEVATION

### A1 — Cinematic full-bleed hero
**Status: STRUCTURE EXISTS — blocked on food photography asset**

**What exists now:**
`app/page.tsx` lines 59-101: Two-column hero — text left, logo image right.
The right column renders `logo-hero.webp` (900px, restaurant logo) as an `<img>` with `fetchPriority="high"`.

**What needs to change:**
Replace the right-column logo image with a full-bleed cinematic food photograph when BMB supplies it.

**Implementation:**
1. BMB supplies: a single optimised food hero image as WebP or AVIF, minimum 1400px wide.
2. Place the image at `public/hero-food.webp` (and `hero-food-mobile.webp` for mobile).
3. In `app/page.tsx`, update the `<picture>` block to reference the new food image.
4. Maintain `fetchPriority="high"` on the `<img>` tag — this is what keeps LCP under 2.5s.
5. Keep the preload `<link>` in `app/layout.tsx` lines 113-118 pointing to the new image paths.
6. Maintain the `aspect-square` container and `rounded-3xl` styling.

**Until photography arrives:**
Leave the logo image in place and add a comment. Do not ship a generic placeholder.

**Guardrail:** `fetchPriority="high"` must remain. No JS slider. CLS must stay at 0.

**Accept:** Food hero image in the right column on desktop, full-bleed on mobile if applicable,
`fetchPriority="high"` on the `<img>`, CLS 0, homepage LCP under 2.5s, build passes.

---

### A2 — Food and ambience gallery
**Status: STRUCTURE EXISTS — ImageObject schema MISSING**

**What exists now:**
- `app/gallery/page.tsx` — gallery page with hero, `<GalleryGrid />`, description text, CTA
- `components/GalleryGrid.tsx` — client component with 8 images in a `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` grid, lightbox on click
- All 8 images are local WebP files in `public/gallery/`
- First image has `priority`, the rest are lazy (correct)

**What is missing:**
`ImageObject` schema for the gallery images.

**Implementation — add ImageObject schema:**
In `app/gallery/page.tsx`, add an `ImageGallery` or `ItemList` with `ImageObject` entries.
Add a `<script type="application/ld+json">` block before the hero section:

```tsx
const gallerySchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Vindhya Bhavan Food Gallery",
  "url": "https://vindhyabhavan.ae/gallery/",
  "itemListElement": [
    {
      "@type": "ListItem", "position": 1,
      "item": {
        "@type": "ImageObject",
        "url": "https://vindhyabhavan.ae/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-01.webp",
        "name": "Family thali at Vindhya Bhavan Restaurant",
        "description": "Family thali with curries, dal, rice, roti and gulab jamun"
      }
    },
    // ... one entry per image, matching the alt text in GalleryGrid.tsx
  ]
};
```

Do NOT attach this to the Restaurant entity. It is a standalone `ItemList` of `ImageObject`.

**Accept:** Gallery renders, images lazy below the fold, `ImageObject` schema valid in Rich Results Test,
gallery page LCP under 2.5s, CLS 0, build passes.

---

### A3 — Typography
**Status: DONE — no action required**

`app/layout.tsx` lines 2-23: `Playfair_Display` (display serif, weights 500/600/700) and `Inter`
(sans-serif, weights 400/500/600/700) loaded via `next/font/google`, self-hosted, `display: "swap"`.
CSS variables `--font-playfair` and `--font-inter` applied to the `<html>` element.
`globals.css` applies these via the `font-display` and `font-sans` Tailwind token.

No action required. This task is complete and correct.

---

### A4 — Whitespace and full-width sectioning
**Status: PARTIAL — room to improve**

**What exists:** Sections use `py-14 md:py-20` throughout. Max width `max-w-6xl`. Good base.

**What the client wants:** More spacious, calmer, large-imagery feel.

**What to change (CSS and layout only — do not remove any copy):**
1. Increase hero padding: `py-12 md:py-20` → `py-16 md:py-28` in `app/page.tsx` line 61
2. Increase section gaps: `py-14 md:py-20` → `py-16 md:py-24` on the homepage about and menu teaser sections
3. Add visual breathing room to the "Best Sellers" grid: increase `gap-4` to `gap-5` or `gap-6`
4. On service landing pages, widen the hero text column: `max-w-2xl` → `max-w-3xl` on hero paragraphs
5. Break the "165 dishes" text block by adding a prominent subheading before the dish list on the menu page

**Rule:** Every word currently on the page must remain. This is presentation, not removal.

**Accept:** Visibly more spacious, no copy removed, no word count reduction, build passes.

---

### A5 — Testimonials and social proof
**Status: BLOCKED ON OWNER CONTENT**

**What exists:**
`app/page.tsx` lines 104-146: A full testimonials section is coded and ready.
It renders a star rating, review count, and up to 3 review cards.
It is hidden behind `{gbpRating > 0 && (...)}`.

The section already follows Google's self-serving review policy correctly:
- No `AggregateRating` or `Review` schema attached to the Restaurant entity
- Static render, no widget script
- Stars are display-only, not schema-marked

**What is blocking it:**
Owner must set real values in `app/page.tsx` lines 10-18:
```ts
const gbpRating = 4.6;        // replace 0 with real GBP rating
const gbpReviewCount = 128;   // replace 0 with real review count
const gbpReviews = [
  { name: "Amit", text: "Best vegetarian food in Abu Dhabi..." },
  { name: "Priya", text: "Love the thali..." },
  { name: "Suresh", text: "Feels like home food..." },
];
```

**No code change required** until BMB supplies these values with real review text.

**Accept:** Section renders with real data, no `AggregateRating` or `Review` schema on the business entity,
no third-party review script, build passes.

---

### A6 — Prominent reservation CTA
**Status: NOT DONE**

**What exists:**
`lib/site.ts` line 66: `whatsappRsvp` link exists but its message says "RSVP for the Vindhya Bhavan grand opening" — the grand opening was 14 May 2026. This message needs updating.

**What to build:**
1. Update `lib/site.ts`: change `whatsappRsvp` message to a table reservation intent, for example:
   `https://wa.me/971568580788?text=Hi%2C%20I%20would%20like%20to%20reserve%20a%20table%20at%20Vindhya%20Bhavan.%20Date%3A%20____.%20Time%3A%20____.%20Guests%3A%20____.`
   Use `whatsappReservation` as the key name to avoid confusion with the old RSVP link.

2. Add a "Reserve a table" button above the fold in `app/page.tsx`, placed alongside the existing `<CtaRow />` at line 78:
```tsx
<TrackableLink
  href={links.whatsappReservation}
  event="whatsapp_reservation_click"
  eventParams={{ cta_label: "hero" }}
  className="inline-flex items-center gap-2 rounded-2xl bg-maroon hover:opacity-90 text-white px-5 py-3 font-medium transition min-h-[44px]"
>
  <MessageCircle size={18} aria-hidden /> Reserve a table
</TrackableLink>
```

3. Add the same CTA in the footer quick links list (`components/Footer.tsx`).

4. In `lib/track.ts`, no changes needed — `trackEvent` handles any event name.

**Guardrail:** No booking iframe or widget. WhatsApp link only. Tap target minimum 44px.

**Accept:** Reservation CTA visible above fold on mobile and desktop, fires `whatsapp_reservation_click`,
tap target at least 44px, build passes.

---

### A7 — Palette restraint
**Status: DONE — no action required**

**Correction to original brief:** The brief describes "Navy, Gold and Ivory." The actual palette is
Maroon (`#6B1F1A` approx), Saffron, Lotus (coral), Cream, Charcoal.

Contrast passes WCAG AA. No new colours have been introduced. Nothing to do here.

---

## GROUP B — BUSINESS ENGINE

### B1 — Conversion event tracking
**Status: DONE — no action required**

**Correction to original brief:** The brief asks for `cta_click` with `cta_type` as the event name.
The codebase uses specific named events, which is better practice for GA4:
- `call_click` — all Call CTAs
- `whatsapp_order_click` — all Order WhatsApp CTAs
- `whatsapp_tiffin_click` — tiffin plan CTAs
- `whatsapp_catering_click` — catering CTAs
- `directions_click` — all Maps CTAs
- `menu_pdf_click` — PDF download CTAs
- `google_review_click` — Google review link

All CTAs use `TrackableLink` or direct `trackEvent()` calls. Both `gtag()` and `dataLayer.push()` fire
on each event. The `page_location` param is automatically enriched.

**No code change required.** Owner must mark these events as conversions in GA4 Admin.

---

### B2 — Blog LCP
**Status: PARTIAL — one line to add in next.config.ts**

**What exists:**
`app/blog/[slug]/page.tsx` line 228: featured image uses `fill` + `priority` + correct `sizes` value.
`app/blog/page.tsx`: first 3 blog listing images have `priority`, rest are lazy.

**What is missing:**
`next.config.ts` has no `formats` key. Modern AVIF/WebP serving is not enabled via Next.js image optimiser.

**Implementation:**
In `next.config.ts`, add `formats` to the `images` block. **ADD only — do not change or remove `remotePatterns`:**
```ts
images: {
  remotePatterns: [
    { protocol: "https", hostname: "vindhyabhavan-blog.azurewebsites.net", pathname: "/**" },
    { protocol: "https", hostname: "vindhyabhavan.ae", pathname: "/blog/wp-content/**" },
  ],
  formats: ["image/avif", "image/webp"],
},
```

**Accept:** `next.config.ts` lists avif and webp in formats, blog hero has priority, blog LCP under 2.5s, CLS 0, build passes.

---

### B3 — Total Blocking Time (target under 300ms)
**Status: TODO**

**What exists:**
`app/layout.tsx` lines 85-108: GTM and GA4 loaded via raw inline `dangerouslySetInnerHTML` scripts.

**Why the Consent Mode script must stay inline:**
The `gtag('consent','default',...)` call (line 87) MUST execute before GTM loads, synchronously.
This cannot move to `next/script` without breaking Consent Mode. Leave it inline.

**What can move to `next/script`:**
The GTM loader (lines 91-98) and GA4 loader (lines 102-107) can potentially move to
`next/script strategy="afterInteractive"`, but only if the inline consent init is confirmed to have
already run. This is a careful change — test that B1 events still fire before accepting.

**Other TBT wins:**
1. Run `@next/bundle-analyzer` (`npm install --save-dev @next/bundle-analyzer`) and identify the
   largest client-side bundles.
2. `components/GalleryGrid.tsx` is already `"use client"`. Verify it is lazily imported in
   `app/gallery/page.tsx` with `next/dynamic({ ssr: false })`.
3. Any other heavy "use client" component not needed above the fold should be wrapped in
   `next/dynamic({ ssr: false })` inside its parent Client Component.
4. Do not use `next/dynamic` in Server Components — place the dynamic import in a Client Component wrapper.

**Accept:** TBT under 300ms on home and menu, B1 events still fire after any script changes, bundle not
larger than baseline, build passes.

---

### B4 — Schema priceRange
**Status: BLOCKED ON OWNER CONFIRMATION**

**What exists:**
`app/page.tsx` line 29: `"priceRange": "AED 1 to AED 22"`

**What is wrong:**
The minimum dish in `app/menu/data.ts` is AED 7 (Upma, Idly, Vada). AED 1 is not a real price on the menu.
The ceiling of AED 22 appears to match the most expensive items (Paneer Tikka AED 20, VB Special Thali AED 21).

**Do not guess the real floor.** Owner must confirm the lowest real menu price.
If the confirmed floor is AED 7, change the value to `"AED 7 to AED 22"`.
This is the only permitted edit to existing schema.

**Accept:** priceRange reflects the confirmed floor and ceiling, schema validates, no other existing field changed.

---

### B5 — Menu PDF text layer
**Status: OWNER ACTION — not a code task**

PDF is at `public/assets/menu/vindhya-bhavan-new-menu.pdf`.
Link in code is at `lib/site.ts` line 72: `menuPdf: "/assets/menu/vindhya-bhavan-new-menu.pdf"` — link is correct.

Owner must open the PDF, check if text is selectable, and if not, regenerate it from the source file.
No code change required unless the filename changes (update `lib/site.ts` if so).

---

### B6 — Page titles over 60 characters
**Status: PARTIAL — 2 confirmed long, blog posts need audit**

**Confirmed over 60 characters:**

| File | Current title | Length | Suggested fix |
|---|---|---|---|
| `app/layout.tsx` line 28 | `Vindhya Bhavan Restaurant, Abu Dhabi's Chaat Specialist Since 2017` | 68 | `Vindhya Bhavan — Pure Vegetarian Restaurant, Abu Dhabi` (54) |
| `app/chaat-abu-dhabi/page.tsx` line 11 | `Chaat in Abu Dhabi | Mumbai Chaat Counter | Vindhya Bhavan MBZ City` | 67 | `Chaat in Abu Dhabi | Vindhya Bhavan MBZ City` (45) |

**Borderline (60 chars exactly — passes):**
- `app/menu/page.tsx`: `Menu | 165 Pure Vegetarian Dishes | Vindhya Bhavan Abu Dhabi` — 60 chars, passes

**Blog post titles:** Each blog post generates its title from WordPress. `app/blog/[slug]/page.tsx` lines 102-104:
already caps raw title at 55 chars before adding ` | Vindhya Bhavan` suffix. The template title is safe.

**Implementation:**
1. In `app/layout.tsx` line 28, update `default` title to 54 chars or fewer.
   Suggested: `"Vindhya Bhavan — Pure Vegetarian Restaurant Abu Dhabi"` (54 chars)
   Note: if em dash `—` is not permitted in copy, use `|` instead: `"Vindhya Bhavan | Pure Vegetarian Restaurant Abu Dhabi"` (54 chars)

2. In `app/chaat-abu-dhabi/page.tsx` line 11, trim the `absolute` title.
   Suggested: `"Chaat in Abu Dhabi | Vindhya Bhavan MBZ City"` (45 chars)

Do not change any H1 content. Do not change any URLs. Title only.

**Accept:** Every page title 60 characters or fewer, build passes.

---

### B7 — Small menu fonts
**Status: TODO — audit the menu page**

**What the brief asks:** Raise any text below 10pt (roughly `text-xs` = 0.75rem = ~9pt) on the menu page.

**Known instances to check:**
`app/menu/page.tsx` — read this file and search for `text-xs` and any `text-[Npx]` below 13px.
Raise each instance to `text-sm` (0.875rem = ~10.5pt) unless it is a purely decorative or
non-content element like a spacer or icon label that would never be read as body text.

**Note:** `text-xs` on the homepage (`app/page.tsx`) is out of scope — the task is specifically the menu page.

**Accept:** No label or body text below 10pt on the menu page on mobile, build passes.

---

### B8 — Email obfuscation
**Status: PARTIAL — contact page done, footer not done**

**What exists:**
- `components/ObfuscatedEmailListItem.tsx` is already used in `app/contact/page.tsx` line 96. Contact page is done.
- `components/Footer.tsx` line 44: `<a href="mailto:namaste@vindhyabhavan.ae" ...>Email us</a>`
  The link text says "Email us" (no plaintext email visible in text) but the `href` attribute still contains the raw email string, visible in static HTML to scrapers.

**Implementation:**
Replace the footer email `<a>` with the existing `ObfuscatedEmailListItem` component, or create a
`ObfuscatedEmailFooter` variant styled to match the footer's `text-cream/80` appearance.
Do not expose `namaste@vindhyabhavan.ae` as a literal string in the rendered HTML.

**Accept:** No plaintext email string in the static HTML of the footer, email is still reachable by real users clicking it, build passes.

---

## FINAL REGRESSION GATE
Do not mark the PR ready until ALL of these match or improve on baseline.

- Build and type-check pass; lint passes if configured.
- All sitemap URLs still return HTTP 200, same count as baseline.
- Canonical tags present on all pages, count unchanged.
- NAP strings byte-identical to baseline (see Safety Protocol B above).
- Existing schema `@type` values unchanged except the B4 `priceRange` value.
- New `ImageObject` schema for A2 gallery validates in the Google Rich Results Test.
- No `AggregateRating` or `Review` schema attached to the Restaurant or LocalBusiness entity.
- `sitemap.xml` and `robots.txt` unchanged.
- Lighthouse mobile: LCP under 2.5s on every template, TBT under 300ms on home and menu, CLS still 0.
- No page copy removed; homepage word count not reduced.
- No dependency versions changed; no slider, carousel, gallery, or animation library added; lockfile not regenerated.
- B1 events (`call_click`, `whatsapp_order_click`, `directions_click`, etc.) still fire after any B3 script changes.

**Report format:** List every file changed and why, grouped by task, plus a before-and-after table of LCP, CLS and TBT for home, menu, and one blog post.

---

## OPERATOR ITEMS — BMB to action (not code)
These are blocked on the client or BMB and cannot be completed by the developer.

| Item | Task | Where |
|---|---|---|
| Photography | Supply optimised food/room images for hero (A1) and any new gallery images (A2) | BMB |
| Testimonials | Supply genuine review text and GBP rating number for A5 | Client / BMB |
| priceRange floor | Confirm the real lowest menu price (currently AED 1 in schema, menu minimum is AED 7) | Client |
| Menu PDF | Check if existing PDF has selectable text; regenerate from source if not | Client |
| GA4 conversions | After deploy: mark `call_click`, `whatsapp_order_click`, `whatsapp_tiffin_click`, `whatsapp_catering_click`, `directions_click`, `whatsapp_reservation_click` as key events in GA4 Admin | BMB |
| Google Search Console | Confirm indexation after deploy | BMB |
| GBP NAP check | Confirm Google Business Profile address, hours, and phones match site NAP | Client / BMB |
| Rich Results Test | Run on home, blog post, landing page, and gallery after A2 schema is live | BMB |
| B5 PDF text layer | Open `vindhya-bhavan-new-menu.pdf`, confirm text is selectable, regenerate if needed | Client |

---

## CHANGE SUMMARY BY TASK (for the developer's commit plan)

| Task | Files to edit | Blocked? |
|---|---|---|
| A1 Hero | `app/page.tsx`, `app/layout.tsx` (preload), `public/hero-food.webp` | YES — awaiting photography |
| A2 Schema | `app/gallery/page.tsx` | No |
| A3 Typography | No files | DONE |
| A4 Whitespace | `app/page.tsx`, service pages padding values | No |
| A5 Testimonials | `app/page.tsx` (set gbpRating, gbpReviews) | YES — awaiting review content |
| A6 Reservation | `lib/site.ts` (add whatsappReservation), `app/page.tsx`, `components/Footer.tsx` | No |
| A7 Palette | No files | DONE |
| B1 Tracking | No files | DONE |
| B2 formats | `next.config.ts` | No |
| B3 TBT | `app/layout.tsx` (GTM to next/script), `app/gallery/page.tsx` (dynamic import) | Careful — test B1 events |
| B4 priceRange | `app/page.tsx` line 29 | YES — awaiting price confirmation |
| B5 PDF | No code change | OWNER ACTION |
| B6 Titles | `app/layout.tsx` line 28, `app/chaat-abu-dhabi/page.tsx` line 11 | No |
| B7 Menu fonts | `app/menu/page.tsx` (audit and raise text-xs) | No |
| B8 Email | `components/Footer.tsx` line 44 | No |

**Unblocked tasks that can start immediately: A2, A4, A6, B2, B6, B7, B8.**
**B3 can start but requires careful testing of B1 events after the script change.**

---

*Source: BMB live technical audit 29/05/2026. Codebase cross-check 29/05/2026 by Claude Code against the 06_website directory. All file paths verified against the actual repository.*
