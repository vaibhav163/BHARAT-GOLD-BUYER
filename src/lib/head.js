import { DOMAIN, NAME, LAT, LNG, GTM, GVERIFY } from "../config.js";
import { graphLd } from "./schema.js";

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Builds the <head> in the v2 site's order/format, but with CLEAN canonical
// URLs (no .html). route.path is the clean path ("/" for home).
export function buildHead({ title, desc, path, ogtype = "website", schemas = [], image, imageAlt }) {
  const url = DOMAIN + path; const ogImage = image ? DOMAIN + image : DOMAIN + "/images/og-image.jpg"; const ogImageMeta = image ? ['<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta property="og:image:alt" content="' + esc(imageAlt || "Bharat Gold Buyer logo") + '">'].join(" ") : "";
  const ld = JSON.stringify(graphLd(schemas), null, 1);
  const gtmScript = GTM ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');</script>\n` : "";
  const verifyMeta = GVERIFY ? `<meta name="google-site-verification" content="${GVERIFY}">\n` : "";
  return `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{'analytics_storage':'denied','ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied'});</script>
${gtmScript}<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zy0scuwgso");
</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="geo.region" content="IN-DL">
<meta name="geo.placename" content="South Extension, New Delhi">
<meta name="geo.position" content="${LAT};${LNG}">
<meta name="ICBM" content="${LAT}, ${LNG}">
<meta property="og:type" content="${ogtype}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">${ogImageMeta}
<meta property="og:site_name" content="${NAME}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="/favicon.ico?v=20261221" sizes="any">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png?v=20261221">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=20261221">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=20261221">
<link rel="manifest" href="/site.webmanifest?v=20261221">
<meta name="theme-color" content="#2E1A0C">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
${verifyMeta}<script type="application/ld+json">
${ld}
</script>`;
}
