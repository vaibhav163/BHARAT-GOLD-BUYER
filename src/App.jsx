import { useEffect } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import HomePage from './components/HomePage.jsx';
import RoutedPages from './components/RoutedPages.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteOverlays from './components/SiteOverlays.jsx';
import { initLegacySite } from './lib/initLegacySite.js';

/**
 * Bharat Gold Buyer — React shell.
 *
 * The approved single-file site's markup lives in src/markup/*.html and is
 * rendered by the components below. All interactive behaviour (hash router
 * for the 54 pages, gold calculator, AI assistant, promo popup, admin panel
 * and the SEO engine) lives in src/lib/legacy/*.js and is initialised once,
 * after React has committed the markup to the DOM. See README.md for the
 * full structure and the reasons for this approach.
 */
export default function App() {
  useEffect(() => {
    initLegacySite();
  }, []);

  return (
    <>
      <SiteHeader />
      <HomePage />
      <RoutedPages />
      <SiteFooter />
      <SiteOverlays />
    </>
  );
}
