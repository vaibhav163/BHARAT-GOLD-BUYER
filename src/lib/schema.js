import {
  DOMAIN, NAME, PHONE, EMAIL, STREET, CITY, REGION, PIN, LAT, LNG, MAPS_URL,
} from "../config.js";

// LocalBusiness @graph node — identical facts to v2 build.py localbusiness_schema().
export function localBusiness() {
  return {
    "@type": ["JewelryStore", "LocalBusiness"],
    "@id": DOMAIN + "/#localbusiness",
    name: NAME,
    url: DOMAIN + "/",
    logo: DOMAIN + "/images/logo.png",
    image: DOMAIN + "/images/store-front.webp",
    slogan: "Sona Lao, Paise Pao",
    telephone: PHONE,
    email: EMAIL,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Cheque, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      streetAddress: STREET,
      addressLocality: CITY,
      addressRegion: REGION,
      postalCode: PIN,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: LAT, longitude: LNG },
    hasMap: MAPS_URL,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    areaServed: [
      "South Extension", "South Delhi", "Lajpat Nagar", "Greater Kailash",
      "Defence Colony", "Saket", "Kotla Mubarakpur", "Hauz Khas",
      "Nehru Place", "Kalkaji", "Malviya Nagar", "Green Park", "Sarita Vihar", "Okhla", "Delhi", "Delhi NCR",
    ].map((n) => ({ "@type": "Place", name: n })),
    description: "Bharat Gold Buyer in Delhi buys old gold, silver, diamonds, jewellery, coins and bars. We provide free gold purity testing, transparent valuation, instant payment and pledged jewellery release assistance.", contactPoint: [{ "@type": "ContactPoint", telephone: "+91-9990780499", contactType: "customer service", areaServed: "IN" }, { "@type": "ContactPoint", telephone: "+91-9821598950", contactType: "customer service", areaServed: "IN" }], aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "49" }, hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: [["Cash For Gold", "sell-gold"], ["Cash For Silver", "sell-silver"], ["Cash For Diamond", "sell-diamonds"], ["Sell Gold & Silver Coins", "sell-coins"], ["Sell Scrap Gold", "scrap-gold-buyer"], ["Release Pledged Gold", "release-pledged-gold"]].map(([name, slug]) => ({ "@type": "Offer", url: DOMAIN + "/" + slug, itemOffered: { "@type": "Service", name, url: DOMAIN + "/" + slug } })) },
  };
}

export function faqLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

// items: [[name, cleanPathOrNull]] — cleanPath like "sell-gold" or "" for home.
export function breadcrumbLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([n, u], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: n,
      item: DOMAIN + "/" + (u || ""),
    })),
  };
}

export function serviceLd(name, areaServed = "South Delhi") {
  return {
    "@type": "Service",
    name,
    provider: { "@id": DOMAIN + "/#localbusiness" },
    areaServed,
    serviceType: name,
  };
}

// Wraps page schemas into the @graph document used in <head>, LB first (as v2).
export function websiteLd() { return { "@type": "WebSite", "@id": DOMAIN + "/#website", url: DOMAIN + "/", name: NAME, description: "Bharat Gold Buyer in Delhi buys old gold, silver, diamonds, jewellery, coins and bars. We provide free gold purity testing, transparent valuation, instant payment and pledged jewellery release assistance.", inLanguage: "en-IN", publisher: { "@id": DOMAIN + "/#localbusiness" } }; } export function organizationLd() { return { "@type": "Organization", "@id": DOMAIN + "/#organization", name: NAME, url: DOMAIN + "/", logo: DOMAIN + "/images/logo.png", email: EMAIL, telephone: PHONE, slogan: "Sona Lao, Paise Pao" }; } export function webpageLd() { return { "@type": "WebPage", "@id": DOMAIN + "/#webpage", url: DOMAIN + "/", name: "Sell Gold, Silver & Diamonds for Cash | Bharat Gold Buyer", description: "Sell old gold, silver, diamonds & coins in Delhi. Release pledged gold, silver & diamonds. Free valuation, instant payment. Call +91 9990780499.", inLanguage: "en-IN", isPartOf: { "@id": DOMAIN + "/#website" }, about: { "@id": DOMAIN + "/#localbusiness" }, breadcrumb: { "@id": DOMAIN + "/#breadcrumb" } }; } export function graphLd(schemas) {
  return { "@context": "https://schema.org", "@graph": [localBusiness(), ...schemas] };
}
