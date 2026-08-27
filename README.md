# Vindhya Bhavan Restaurant — Website

Production-ready static site for **vindhyabhavan.ae**. Next.js 16 with App Router, Tailwind v4, statically exported to plain HTML/CSS/JS for upload to Hostinger.

- 5 pages: Home, Menu, About, Contact, Grand Opening
- Restaurant schema.org JSON-LD embedded on every page
- Menu page lists **158 dishes across 20 sections** (OCRed from Vandana's 9 May menu draft)
- Bundled `/menu.pdf` (12-page printed menu, ~1 MB)
- ICS calendar files for the food trial (13 May, 6 PM) and grand opening (14 May, 12 Noon)
- Sitemap.xml, robots.txt, OG image, favicons all generated

Total upload size: **~3.8 MB**.

## Local commands

```bash
npm run dev      # localhost:3000 — live dev server
npm run build    # produces ./out/ (the upload target)
npm run lint
```

## Deployment — Hostinger File Manager (no DNS changes)

The site is a fully static export. No Node.js, no database, no API routes. Just drag and drop.

1. After `npm run build`, the deployable site lives in **`./out/`**.
2. Log in to Hostinger → **hPanel** → **Files** → **File Manager**.
3. Open the **`public_html`** folder for `vindhyabhavan.ae`. If anything is in there (default Hostinger placeholder index.html, `default.php`), select all and delete.
4. Back in File Manager click **Upload Files**, drag the **contents** of `out/` (not the folder itself) into `public_html`. Files at the root should land directly inside `public_html`; sub-folders (`about/`, `menu/`, `_next/`, `events/`, etc.) should sit alongside them.
5. After upload finishes, hit https://vindhyabhavan.ae — should resolve to the homepage within seconds.

**Important:** do NOT touch the **DNS Zone** or **Email** sections in Hostinger. MX records for `namaste@vindhyabhavan.ae` stay exactly as they are. We are only uploading files.

### Faster: drag the whole `out/` folder via SFTP

If you have a lot of files to push, hPanel → Files → **FTP Accounts** has SFTP credentials. Use FileZilla / Cyberduck:

```
Host:   ftp.vindhyabhavan.ae   (or the host shown in hPanel)
User:   <from hPanel>
Pass:   <from hPanel>
Port:   21 (FTP) or 22 (SFTP)
Path:   /public_html
```

Then upload the **contents** of `out/` into `/public_html`.

### .com → .ae redirect (one-time)

`vindhyabhavan.com` is still pending email verification (deadline shown in your Hostinger dashboard: 21 May 2026). Once verified:

- hPanel → Domains → vindhyabhavan.com → **Redirects** → 301 redirect → target `https://vindhyabhavan.ae`.

## Post-upload checklist

- [ ] `https://vindhyabhavan.ae` loads with HTTPS (Hostinger auto-issues Let's Encrypt within a few minutes)
- [ ] All 5 pages render: `/`, `/menu/`, `/about/`, `/contact/`, `/grand-opening/`
- [ ] `/menu.pdf` downloads
- [ ] Call / WhatsApp / Maps buttons open the right apps on phone
- [ ] Test email: send a message to `namaste@vindhyabhavan.ae` from another address — should still arrive in Hostinger webmail (DNS untouched, so this must keep working)
- [ ] Validate JSON-LD: paste `https://vindhyabhavan.ae` into https://search.google.com/test/rich-results
- [ ] Validate OG card: paste URL into https://opengraph.dev or LinkedIn Post Inspector
- [ ] Submit sitemap to Google: Search Console → Sitemaps → add `https://vindhyabhavan.ae/sitemap.xml`
- [ ] Verify GA4 (when measurement ID available, drop it into `app/layout.tsx`)
- [ ] PageSpeed Insights: https://pagespeed.web.dev/?url=vindhyabhavan.ae — should score 90+ across the board

## Known TODOs (deferred to after launch)

The site is launch-ready as-is. These items can wait:

1. **About page story** — Vandana to send a 2–3 min voice note covering the founder story (per WhatsApp thread, 11 May). Once received, replace the 6 placeholder paragraphs in `app/about/page.tsx` with the real story.
2. **Restaurant operating hours** — currently `11:00–23:00 daily`. Vandana to confirm. Update in `lib/site.ts` (`hoursRestaurant`, `hoursDisplay`) and the `OpeningHoursSpecification` in `components/JsonLd.tsx`. The chaat counter `16:00–22:30` is already confirmed from the printed menu.
3. **WiFi yes/no** — not currently shown on the site. If yes, add a tick to the Contact page amenities and to GBP.
4. **GA4 measurement ID** — add via `<GoogleAnalytics>` from `@next/third-parties/google` in `app/layout.tsx` once you have it.
5. **Food / interior / exterior photos** — site uses the brand cover image as the hero. Real food photos and an exterior shot will improve the homepage and menu page once the photographer session is done. Drop into `public/photos/` and reference from each page.
6. **Google Business Profile Place ID** — once GBP is approved, add a `/contact/` review request CTA pointing to `https://search.google.com/local/writereview?placeid=<PLACE_ID>`.

## File map

```
app/
  layout.tsx               root, fonts, metadata, JSON-LD, Header/Footer
  page.tsx                 home
  menu/
    page.tsx               menu page (renders sections from data.ts)
    data.ts                158 dishes across 20 sections
  about/page.tsx
  contact/page.tsx
  grand-opening/page.tsx
  sitemap.ts               -> /sitemap.xml
  robots.ts                -> /robots.txt
  globals.css              brand tokens (saffron/maroon/cream/lotus/charcoal), fonts

components/
  Header.tsx, Footer.tsx, CtaRow.tsx, JsonLd.tsx

lib/
  site.ts                  single source of truth: NAP, phones, links, hours, coords

public/
  logo-hero.jpg            1600x1600 brand cover (extracted from vindhya.pdf)
  og.jpg                   1200x630 OG card
  apple-touch-icon.png     180x180
  icon-64.png              source for favicon.ico (auto-generated)
  menu.pdf                 12-page printed menu, bundled
  events/
    grand-opening.ics
    food-trial.ics
```

## Updating the site after launch

The whole flow:

```bash
# edit files
git status
git add -A && git commit -m "tweak: ..."

npm run build         # regenerates out/
# re-upload out/ contents to Hostinger public_html (replacing existing files)
```

The slowest part is the upload; Hostinger File Manager bulk-replace works fine.
