import markup from '../markup/header.html?raw';

/**
 * Top bar, site header with nav dropdowns, and the mobile menu.
 * Markup is kept verbatim from the approved single-file site
 * (src/markup/header.html); behaviour is wired up by src/lib/legacy/*.
 * The wrapper uses display:contents so layout/CSS behave exactly as before.
 */
export default function SiteHeader() {
  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
