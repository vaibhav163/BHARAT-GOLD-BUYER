import markup from '../markup/routed-shells.html?raw';

/**
 * Empty shells (#pageRoot, #adminRoot) that the hash router and admin panel render into.
 * Markup is kept verbatim from the approved single-file site
 * (src/markup/routed-shells.html); behaviour is wired up by src/lib/legacy/*.
 * The wrapper uses display:contents so layout/CSS behave exactly as before.
 */
export default function RoutedPages() {
  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
