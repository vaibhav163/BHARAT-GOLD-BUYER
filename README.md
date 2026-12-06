# Bharat Gold Buyer — React + Vite

React + Vite conversion of the approved Bharat Gold Buyer website
(single South Extension, New Delhi branch; phones +91 9990780499 /
+91 9821598950). All 54 pages/views, the gold calculator, AI assistant
widget, 5-second once-per-session promo popup, the WordPress-style admin
panel and the site-wide SEO package are preserved exactly as approved.

## Run locally

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project structure

```
index.html                  Root HTML — title/meta/Open Graph/Twitter/schema
                            head content carried over from the approved site
src/
  main.jsx                  React entry point
  App.jsx                   App shell; initialises the site behaviour once
  styles.css                The site's complete CSS (extracted unchanged)
  components/
    SiteHeader.jsx          Top bar, header/nav dropdowns, mobile menu
    HomePage.jsx            Homepage <main> (hero, stats, calculator, FAQ…)
    RoutedPages.jsx         #pageRoot / #adminRoot shells for routed views
    SiteFooter.jsx          Footer (incl. the Admin link)
    SiteOverlays.jsx        Mobile bottom bar, AI assistant, promo popup
  markup/                   Approved page markup, kept verbatim per section
    header.html  home.html  routed-shells.html  footer.html  overlays.html
  lib/
    initLegacySite.js       Runs the legacy modules once, in original order
    legacy/
      01-home-widgets.js    Mobile menu, reveal-on-scroll, gold calculator,
                            AI assistant, promotional films
      02-router-pages.js    Hash router + all page data/templates
                            (21 services, 13 locations, 7 blog posts,
                            main & legal pages)
      03-admin-panel.js     Admin panel (#/admin) — 12 sections + SEO-Pro
      04-promo-popup.js     Promo popup (5s, once per session)
      05-seo-engine.js      Per-route schema / OG / Twitter / robots meta
public/
  assets/                   All images incl. the original logo.png
                            (served at assets/... exactly as before)
developer-guide.pdf         Deployment & handover guide
```

## How the conversion works (honest note)

The approved site was one HTML file whose five script blocks share a single
global scope (the router defines the page data, the admin panel builds on
it, the SEO engine wraps admin functions, and so on). Rewriting that logic
into idiomatic React state/components in one pass would risk changing
behaviour, so this conversion keeps it faithful instead:

- React renders the page structure through the components above; the markup
  itself lives verbatim in `src/markup/*.html`.
- The behaviour code lives in editable modules under `src/lib/legacy/` and
  is executed once by `initLegacySite()` as a classic script, in the same
  order the browser ran it originally. Hash routing (`#/about`,
  `#/cash-for-gold`, `#/admin`, …) therefore works exactly as before.
- A future refactor can migrate views one by one into true React
  components; the module split above is the seam for that work.

## Admin panel caveat

The admin panel (footer **Admin** link → `#/admin`) stores its data in the
browser's `localStorage` under the key `bgb_admin_data_v1` — edits,
enquiries and the owner-set password hash live in that one browser only.
For multi-device production editing, connect this data model to a
backend/database and protect it server-side (see `developer-guide.pdf`).

## Deploying (e.g. Vercel)

1. Push this project to GitHub and import it in Vercel — framework preset
   **Vite**, build command `npm run build`, output directory `dist`.
   No environment variables are required.
2. Before going live on bharatgoldbuyer.com, back up the current site and
   verify on the Vercel preview deployment first.
3. **Clean URLs / SEO:** the app routes internally with hash URLs. Map or
   redirect the 54 existing clean URLs to the corresponding views so no
   URL 404s, add production `sitemap.xml` and `robots.txt` at the domain
   root, and submit the sitemap in Google Search Console.
4. **Analytics:** carry over the existing GA4 measurement ID from the
   current production codebase and verify it fires on the new pages.
5. Keep `public/assets/logo.png` exactly as-is — it is the business's
   original logo and must not be recreated or recoloured.
