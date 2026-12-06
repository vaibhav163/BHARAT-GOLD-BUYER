/**
 * Legacy site initialisation.
 *
 * The approved website was a single HTML file whose five <script> blocks
 * share one global scope: the router (02) defines SERVICES / LOCATIONS /
 * POSTS / route(), the admin panel (03) builds on those and reassigns
 * helpers, the popup (04) reads admin settings, and the SEO engine (05)
 * wraps applySeo / showAdmin. Splitting them into isolated ES modules would
 * break those cross-references, so they are kept as separate, editable
 * source files under src/lib/legacy/ and executed here — once, in their
 * original order — as a single classic script, exactly as the browser ran
 * them in the single-file version. This preserves every behaviour verbatim:
 * 54 hash-routed pages, calculator, AI assistant, 5-second once-per-session
 * popup, the #/admin panel (localStorage key bgb_admin_data_v1) and the
 * per-route SEO meta/schema updates.
 */
import homeWidgets from './legacy/01-home-widgets.js?raw';
import routerPages from './legacy/02-router-pages.js?raw';
import adminPanel from './legacy/03-admin-panel.js?raw';
import promoPopup from './legacy/04-promo-popup.js?raw';
import seoEngine from './legacy/05-seo-engine.js?raw';

let initialised = false;

export function initLegacySite() {
  if (initialised || window.__bgbLegacyInitialised) return;
  initialised = true;
  window.__bgbLegacyInitialised = true;

  const source = [homeWidgets, routerPages, adminPanel, promoPopup, seoEngine].join('\n;\n');
  const script = document.createElement('script');
  script.textContent = source;
  document.body.appendChild(script);
}
