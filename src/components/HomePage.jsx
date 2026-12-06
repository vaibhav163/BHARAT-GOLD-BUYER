import markup from '../markup/home.html?raw';

/**
 * Homepage <main> — hero, stats, services, films, calculator, gallery, FAQ, enquiry.
 * Markup is kept verbatim from the approved single-file site
 * (src/markup/home.html); behaviour is wired up by src/lib/legacy/*.
 * The wrapper uses display:contents so layout/CSS behave exactly as before.
 */
export default function HomePage() {
  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
