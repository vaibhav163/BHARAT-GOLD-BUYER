import markup from '../markup/overlays.html?raw';

/**
 * Mobile bottom bar, AI assistant widget and the promo popup.
 * Markup is kept verbatim from the approved single-file site
 * (src/markup/overlays.html); behaviour is wired up by src/lib/legacy/*.
 * The wrapper uses display:contents so layout/CSS behave exactly as before.
 */
export default function SiteOverlays() {
  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
