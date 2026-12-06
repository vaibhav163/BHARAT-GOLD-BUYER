import markup from '../markup/footer.html?raw';

/**
 * Site footer with service/location links, contact details and the Admin link.
 * Markup is kept verbatim from the approved single-file site
 * (src/markup/footer.html); behaviour is wired up by src/lib/legacy/*.
 * The wrapper uses display:contents so layout/CSS behave exactly as before.
 */
export default function SiteFooter() {
  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
