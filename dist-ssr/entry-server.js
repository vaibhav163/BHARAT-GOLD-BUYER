import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import React, { useState, useRef, useEffect } from "react";
import { renderToString } from "react-dom/server";
import emailjs from "@emailjs/browser";
const DOMAIN = "https://www.bharatgoldbuyer.com";
const NAME = "Bharat Gold Buyer";
const PHONE = "+919990780499";
const PHONE_D = "+91 9990780499";
const PHONE2_D = "+91 9821598950";
const WA = "https://wa.me/919990780499";
const EMAIL = "bharatgoldbuyer@gmail.com";
const STREET = "1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur";
const CITY = "New Delhi";
const REGION = "Delhi";
const PIN = "110003";
const LAT = 28.5719;
const LNG = 77.2262;
const HOURS_D = "10:00 AM – 8:00 PM";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Bharat+Gold+Buyer+Wazir+Nagar+South+Extension+New+Delhi";
const MAP_EMBED = "https://www.google.com/maps?q=Bharat%20Gold%20Buyer%2C%20Wazir%20Nagar%2C%20South%20Extension%2C%20New%20Delhi&output=embed";
const ADDRESS_LINE = `${STREET}, ${CITY}, ${REGION} ${PIN}, India`;
const IMG = {
  hero: "/images/photo-gold.webp",
  popup: "/images/photo-gold2.webp",
  gold: "/images/photo-gold2.webp",
  silver: "/images/photo-silver.webp",
  diamond: "/images/photo-diamond.webp",
  coins: "/images/photo-coins.webp",
  chart: "/images/gold-rate-chart.webp"
};
const AREAS = [
  ["sell-gold-in-delhi", "Delhi"],
  ["sell-gold-in-south-delhi", "South Delhi"],
  ["gold-buyer-in-south-extension", "South Extension"],
  ["gold-buyer-in-south-extension-part-1", "South Extension Part I"],
  ["gold-buyer-in-lajpat-nagar", "Lajpat Nagar"],
  ["gold-buyer-in-greater-kailash", "Greater Kailash"],
  ["gold-buyer-in-defence-colony", "Defence Colony"],
  ["gold-buyer-in-saket", "Saket"],
  ["gold-buyer-in-kotla-mubarakpur", "Kotla Mubarakpur"],
  ["gold-buyer-in-hauz-khas", "Hauz Khas"],
  ["gold-buyer-in-nehru-place", "Nehru Place"],
  ["gold-buyer-in-kalkaji", "Kalkaji"],
  ["gold-buyer-in-malviya-nagar", "Malviya Nagar"],
  ["gold-buyer-in-cr-park", "CR Park"],
  ["gold-buyer-in-green-park", "Green Park"],
  ["gold-buyer-in-sarita-vihar", "Sarita Vihar"],
  ["gold-buyer-in-okhla", "Okhla"],
  ["gold-buyer-in-jasola", "Jasola"],
  ["gold-buyer-in-badarpur", "Badarpur"],
  ["gold-buyer-in-khanpur", "Khanpur"],
  ["gold-buyer-in-sangam-vihar", "Sangam Vihar"],
  ["gold-buyer-in-chirag-delhi", "Chirag Delhi"],
  ["gold-buyer-in-sheikh-sarai", "Sheikh Sarai"],
  ["gold-buyer-in-panchsheel-park", "Panchsheel Park"],
  ["gold-buyer-in-vasant-kunj", "Vasant Kunj"]
];
const SERVICES = [
  ["sell-gold", "Cash Against Gold"],
  ["sell-silver", "Cash For Silver"],
  ["sell-diamonds", "Cash For Diamond"],
  ["sell-coins", "Sell Gold & Silver Coins"],
  ["release-pledged-gold", "Release Pledged Gold"],
  ["gold-rate-today", "Gold Rate Today"]
];
function localBusiness() {
  return {
    "@type": ["JewelryStore", "LocalBusiness"],
    "@id": DOMAIN + "/#localbusiness",
    name: NAME,
    url: DOMAIN + "/",
    logo: DOMAIN + "/images/icon-512.png",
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
      addressCountry: "IN"
    },
    geo: { "@type": "GeoCoordinates", latitude: LAT, longitude: LNG },
    hasMap: MAPS_URL,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "20:00"
      }
    ],
    areaServed: [
      "South Extension",
      "South Delhi",
      "Lajpat Nagar",
      "Greater Kailash",
      "Defence Colony",
      "Saket",
      "Kotla Mubarakpur",
      "Hauz Khas",
      "Nehru Place",
      "Kalkaji",
      "Malviya Nagar",
      "Delhi",
      "Delhi NCR"
    ].map((n) => ({ "@type": "Place", name: n })),
    sameAs: []
  };
}
function faqLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  };
}
function breadcrumbLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([n, u], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: n,
      item: DOMAIN + "/" + (u || "")
    }))
  };
}
function serviceLd(name, areaServed = "South Delhi") {
  return {
    "@type": "Service",
    name,
    provider: { "@id": DOMAIN + "/#localbusiness" },
    areaServed,
    serviceType: name
  };
}
function graphLd(schemas) {
  return { "@context": "https://schema.org", "@graph": [localBusiness(), ...schemas] };
}
const HOME_FAQS = [
  [
    "Do I need to make an appointment to visit a branch?",
    `No appointment is necessary. You can walk into our branch in South Extension, New Delhi — our only branch — any day during business hours (${HOURS_D}). Calling ahead on ${PHONE_D} helps if you are bringing many items.`
  ],
  [
    "What types of gold items do you buy?",
    "We purchase all types of gold items including jewellery (rings, necklaces, bracelets, earrings, bangles and chains), gold coins, gold bars, broken or old gold jewellery, and any other gold items regardless of condition. We also buy silver items and diamond jewellery. Gold of all purities is accepted and tested in front of you."
  ],
  [
    "How do you determine the price of my gold?",
    "We use a German Karat Meter machine that determines the exact purity of your gold without damaging it. Our pricing is based on the current market rate, the weight of your items, and their tested purity. You see the entire evaluation process and receive a transparent breakdown of the pricing before you decide."
  ],
  [
    "Is there any charge for testing or evaluation?",
    "No, there are absolutely no charges for testing, evaluation, or consultation. Our expert evaluation is completely free, and you're under no obligation to sell. We believe in transparent, honest service with no hidden fees."
  ],
  [
    "How soon will I get paid?",
    "Payment is instant. Once you accept our offer, you can choose to receive payment via cash, cheque, or bank transfer immediately, at the counter, in the same visit."
  ],
  [
    "What documents do I need to sell my gold?",
    "You'll need a valid government-issued photo ID (Aadhaar Card, PAN Card, Driving License, or Passport) and address proof. For high-value transactions, additional documentation may be required as per government regulations — PAN is required for transactions of ₹2 lakh and above."
  ],
  [
    "Is it safe to sell gold at Bharat Gold Buyer?",
    "Yes. We are an established gold buyer with a fixed branch at Wazir Nagar, South Extension. All transactions are conducted transparently at the counter, with proper documentation and receipts. Our premises are secure, and we follow all government regulations for precious metal trading."
  ]
];
const CORE_FAQS = [
  ...HOME_FAQS,
  [
    "What is today's gold buying rate in Delhi?",
    `Gold rates change daily with the market. We do not publish a fixed rate on this website because any printed number would be stale within hours. Call us on ${PHONE_D} for today's live gold buying rate before you visit, and your final valuation at the counter uses that day's rate.`
  ],
  [
    "Can you help release my pledged gold?",
    "Yes. If your gold is pledged with a bank, NBFC or financier, we can help you settle the loan, release the gold and buy it from you, so you keep the difference between the gold's value and the loan dues. Bring your loan receipt or pawn ticket and we'll explain the exact steps. This is help with settling a loan you already have — we do not offer loans or financial advice."
  ],
  [
    "What are your branch timings and where exactly are you?",
    `We are open all 7 days, ${HOURS_D}, at ${STREET}, ${CITY}. We have one branch only — in South Extension — and customers travel to us from across South Delhi and Delhi NCR.`
  ]
];
const B = (slug, img, cat, date, read, title, h1, desc, paras) => ({ slug, img, cat, date, read, title, h1, desc, paras });
const BLOGS = [
  B(
    "does-old-gold-jewellery-lose-value-after-20-30-years",
    "/images/blog-10.webp",
    "Selling Guide",
    "2026-12-17",
    "8 min read",
    "Does Old Gold Jewellery Lose Value After 20–30 Years?",
    "Does Old Gold Jewellery Lose Value After 20–30 Years?",
    "Old gold jewellery does not lose value just because of age. Learn how purity, weight, market rate, condition and making charges affect resale value, with an example calculation and FAQs.",
    [
      "Gold jewellery is often passed down through generations. You may have a necklace purchased by your parents 25 years ago, bangles inherited from your grandparents, or an old gold chain that has remained unused in your locker for decades.",
      "One common question that comes to mind is: Does old gold jewellery lose value after 20–30 years?",
      "The simple answer is <strong>No. Gold does not lose its intrinsic value simply because it is old.</strong> Unlike many other products, gold does not expire or become worthless with time. Its resale value mainly depends on its purity, weight and the prevailing gold market rate.",
      "However, certain factors, such as jewellery damage, missing components, stones and changes in purity, can influence the final amount you receive when selling it.",
      "Let&#x27;s understand how the value of old gold jewellery is calculated and what you should know before selling it.",
      "<h2>Does Gold Lose Its Value Over Time?\n<h2>",
      "Gold is a precious metal that maintains its physical properties over a very long period. A 22-karat gold necklace purchased 25 years ago does not automatically become less valuable because of its age.",
      "For example, if you own a 22-karat gold bangle purchased in 1996, its gold content does not become less pure simply because it has been stored for 30 years.",
      "In fact, the market value of your jewellery may be considerably higher today than when it was originally purchased, depending on changes in gold prices.",
      "The important thing to understand is that gold jewellery resale value is not determined by its purchase year. Buyers generally consider:",
      "<ul><li>The actual weight of the gold.</li><li>The tested purity or karat value.</li><li>The current market price of gold.</li><li>The weight of non-gold components, such as stones and other materials.</li></ul>",
      "Therefore, even jewellery that is 20, 30 or 40 years old can have good resale value.",
      "##5 Factors That Affect the Resale Value of Old Gold Jewellery",
      '<img src="/images/blog-10-2.webp" alt="5 key factors that affect the resale value of old gold jewellery — purity, market price, weight, condition and making charges" style="width:100%;border-radius:14px;margin:14px 0" loading="lazy" />',
      "Although age alone does not reduce gold&#x27;s value, several other factors influence how much you receive when selling old jewellery.",
      "<h3><strong>1. Gold Purity\n</strong></h3>",
      "Gold purity is one of the most important factors in determining resale value.",
      "Gold jewellery is available in different purity levels, including:",
      "<ul><li>24 Karat: Approximately 99.9% pure gold.</li><li>22 Karat: Approximately 91.6% pure gold.</li><li>18 Karat: 75% pure gold.</li><li>14 Karat: Approximately 58.5% pure gold.</li></ul>",
      "For example, a 10-gram 22-karat gold chain contains approximately 9.16 grams of pure gold.",
      'If you are selling <a href="/sell-old-gold">old gold jewellery</a>, its actual purity should be tested rather than assumed based only on its appearance or age.',
      "<h3><strong>2. Current Gold Market Price\n</strong></h3>",
      "Gold prices fluctuate depending on international market movements, currency exchange rates, demand and other economic factors.",
      "This means the same gold jewellery can have different resale values at different times.",
      "For example, a gold necklace purchased when gold prices were relatively low may be worth considerably more today if the market price has increased.",
      "However, if gold prices fall, the resale value may also decrease.",
      "<h3><strong>3. Actual Gold Weight\n</strong></h3>",
      "The total weight of jewellery is not always equal to its gold weight.",
      "Some jewellery contains:",
      "<ul><li>Precious or semi-precious stones.</li><li>Decorative beads.</li><li>Enamel work.</li><li>Non-gold clasps and components.</li></ul>",
      "These materials need to be considered separately during valuation.",
      "The buyer should clearly explain the net gold weight used for calculating your payment.",
      "<h3><strong>4. Jewellery Condition and Physical Damage\n</strong></h3>",
      "Does damaged gold jewellery have less resale value?",
      "Not necessarily.",
      "Broken chains, bent bangles, damaged rings and old necklaces can still contain valuable gold.",
      "Even if the jewellery is no longer suitable for wearing, the gold can be recovered and reused.",
      "However, missing gold components or non-gold parts can affect the final valuation.",
      "<h3><strong>5. Jewellery Design and Making Charges\n</strong></h3>",
      "When you purchase new gold jewellery, the price generally includes making charges, design costs and other applicable charges.",
      "However, when selling old gold jewellery, these original making charges are generally not recovered.",
      "Gold buyers primarily calculate the value based on the tested gold content and prevailing market rate.",
      "This is why the original purchase price of your jewellery may be different from its current resale value.",
      "## How Is the Resale Value of Old Gold Jewellery Calculated?\n",
      "If you are planning on selling old gold jewelry, understanding the valuation formula can help you make a more informed decision.",
      "The basic calculation is:",
      "<strong>Gold Value = Net Gold Weight × Purity × Current 24K Gold Rate\n</strong>",
      "Let&#x27;s understand this with an example.",
      "Suppose you have an old gold necklace with the following details:",
      "<ul><li>Total gold jewellery weight: 20 grams.</li><li>Tested purity: 22 Karat (91.6%).</li><li>Illustrative 24K gold rate: ₹15,000 per gram.</li></ul>",
      "Calculation:",
      "20 × 0.916 × ₹15,000 = ₹2,74,800.",
      "Therefore, the estimated intrinsic gold value is ₹2,74,800 before any applicable buyer-specific adjustments or separately evaluated components.",
      "Actual payment will depend on the tested net gold weight, applicable market rate and transparent valuation terms.",
      "Before accepting an offer, always ask the buyer to explain the weight, purity and rate used in the calculation.",
      "## Should You Sell Gold Jewellery That Is 20–30 Years Old?\n",
      "If you have unused gold jewellery that has been sitting in your locker for decades, you may consider getting its current value assessed.",
      "However, selling your jewellery is a personal decision.",
      "Here are some situations where getting a valuation can be useful:",
      "<ul><li>You have jewellery that you no longer wear.</li><li>You have inherited gold that you do not intend to use.</li><li>Your old jewellery has a damaged or outdated design.</li><li>You want to understand its current market value.</li><li>You want to compare different gold-buying offers before making a decision.</li></ul>",
      "Getting your gold evaluated does not mean you have to sell it immediately. You can understand its value first and make your decision later.",
      "## How to Get the Best Value When Selling Old Gold Jewellery\n",
      "If you are considering selling your old jewellery, keep these practical points in mind:",
      "<strong>Get the purity tested:</strong> Choose a buyer who can demonstrate the purity testing process in front of you.",
      "<strong>Check the weight:</strong> Make sure your jewellery is weighed in your presence and that non-gold components are accounted for.",
      "<strong>Understand the calculation:</strong> Ask how the final amount is calculated using purity, weight and the day&#x27;s gold rate.",
      "<strong>Compare offers:</strong> Get valuations from different buyers and compare the final payable amounts.",
      "<strong>Ask for proper documentation:</strong> Make sure you receive a receipt and a clear record of the transaction.",
      "These simple precautions can help you avoid confusion and make a more informed selling decision.",
      "## Get Your Old Gold Jewellery Evaluated at Bharat Gold Buyer, Delhi\n",
      "If you have old gold jewellery that has been sitting unused for 20–30 years, its age alone should not stop you from getting its value checked.",
      "At Bharat Gold Buyer, South Extension, Delhi, we evaluate old, inherited, broken and out-of-fashion gold jewellery based on tested purity, weight and the prevailing market rate.",
      "Our evaluation process includes:",
      '<ul><li><a href="/gold-purity-testing">German Karat Meter testing</a> to assess gold purity.</li><li>Transparent weighing in front of customers.</li><li>Clear explanation of the <a href="/gold-valuation">gold valuation</a>.</li><li>Free testing and valuation with no obligation to sell.</li><li>Payment in the same visit when you accept the offer, with proper documentation.</li></ul>',
      "Whether you have an old necklace, inherited bangles, broken chains or unused gold ornaments, you can visit our South Extension branch to understand their current value.",
      "<strong>Visit Bharat Gold Buyer today and discover the value of your old gold jewellery.\n</strong>",
      '<strong>Website:</strong> <a href="/">www.bharatgoldbuyer.com</a>',
      "<strong>Call / WhatsApp:</strong> +91 99907 80499, +91 98215 98950",
      "<strong>Address:</strong> 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003.",
      "## Frequently Asked Questions\n",
      "<h3><strong>1. Does gold lose value after 20–30 years?\n</strong></h3>",
      "No. Gold does not lose its intrinsic value simply because of age. Its resale value depends primarily on its purity, net weight and the prevailing market price.",
      "<h3><strong>2. Is 30-year-old gold jewellery worth selling?\n</strong></h3>",
      "Yes. Thirty-year-old gold jewellery can still have good resale value. Even broken or outdated jewellery can be evaluated according to its actual gold content.",
      "<h3><strong>3. If I sell my gold, how much will I get?\n</strong></h3>",
      "The amount depends on the net gold weight, tested purity and current gold rate. Stones and other non-gold components are considered separately.",
      "<h3><strong>4. Does old gold jewellery have the same value as new gold jewellery?\n</strong></h3>",
      "If both items have the same net gold weight and purity, their intrinsic gold value is generally the same at the same market rate. Original making charges and design costs are generally not included in resale value.",
      "<h3><strong>5. Can I sell old gold jewellery without its original bill?\n</strong></h3>",
      "It may be possible to sell old or inherited gold without the original purchase bill, subject to the buyer&#x27;s identity verification and applicable requirements.",
      "<h3><strong>6. Does damaged or broken gold jewellery have resale value?\n</strong></h3>",
      "Yes. Broken chains, damaged bangles and bent rings can still contain valuable gold. Their value is determined by the actual gold content rather than whether they are wearable.",
      "<h3><strong>7. Where can I sell old gold jewellery in Delhi?\n</strong></h3>",
      "You can visit Bharat Gold Buyer in South Extension, Delhi, for a free gold purity test and valuation. The process allows you to understand your jewellery&#x27;s value before deciding whether to sell.",
      '<strong>Read Also:</strong> <a href="/gold-purity-tested-without-damaging-jewellery">How Is Gold Purity Tested Without Damaging Your Jewellery?</a>'
    ]
  ),
  B(
    "gold-purity-tested-without-damaging-jewellery",
    "/images/blog-9.webp",
    "Gold Testing Guide",
    "2026-12-14",
    "6 min read",
    "How Is Gold Purity Tested Without Damaging Your Jewellery?",
    "How Is Gold Purity Tested Without Damaging Your Jewellery?",
    "Learn how German Karat Meter (XRF) testing checks gold purity without scratching or cutting, plus touchstone testing, hallmarks, resale value factors and FAQs.",
    [
      "Have you ever wanted to sell your old gold jewellery but worried that the testing process might damage it? Many people have this concern, especially when selling jewellery for the first time.",
      'The good news is that modern technology, such as the <a href="/gold-purity-testing">German Karat Meter (XRF machine)</a>, can check gold purity without scratching, cutting or melting your jewellery.',
      "If you are searching for gold buyers near me or wondering where can I sell gold, understanding the testing process can help you get a fair valuation.",
      "## What Does Gold Purity Mean?",
      "Gold purity tells you how much pure gold is present in your jewellery. Common purity levels include:",
      "<table><thead><tr><th>Gold Purity</th><th>Gold Content</th></tr></thead><tbody><tr><td>24K</td><td>99.9%</td></tr><tr><td>22K</td><td>91.6%</td></tr><tr><td>18K</td><td>75%</td></tr><tr><td>14K</td><td>58.5%</td></tr></tbody></table>",
      "For example, 22K gold contains approximately 91.6% pure gold. This purity difference directly affects its resale value.",
      "## How Is Gold Purity Tested Without Damaging Jewellery?",
      "There are three common ways to check gold purity:",
      "<h3>1. German Karat Meter (XRF) Testing</h3>",
      "A German Karat Meter uses X-ray fluorescence (XRF) technology to check the metal composition of jewellery.",
      "The process is simple:",
      "<ul><li>Jewellery is placed in the testing area.</li><li>The machine analyses the tested surface.</li><li>A digital purity reading appears on the screen.</li></ul>",
      "This method does not require scratching or cutting your jewellery. However, plating and differences in internal composition can affect the reading, so checking multiple areas may help.",
      "<h3>2. Traditional Touchstone and Acid Testing</h3>",
      "In this method, jewellery is rubbed against a special stone, and testing acid is used to estimate its purity.",
      "Although useful, it may leave small marks and depends on the experience of the person performing the test.",
      "<h3>3. Checking the Gold Hallmark</h3>",
      "Hallmark markings help identify the declared gold purity.",
      "<ul><li><strong>916</strong> – 22K gold</li><li><strong>750</strong> – 18K gold</li><li><strong>585</strong> – 14K gold</li><li><strong>999</strong> – 24K gold</li></ul>",
      "In India, BIS hallmarking helps customers identify the declared purity of gold jewellery. Even unhallmarked jewellery can be tested professionally.",
      '<strong>Read Also:</strong> <a href="/blog-how-to-check-gold-purity-at-home">How to Check Gold Purity at Home</a>',
      "## What Factors Affect Gold Resale Value?",
      "Three main factors determine the value of your old gold jewellery:",
      "<ol><li><strong>Gold Purity:</strong> Higher purity generally means more gold content.</li><li><strong>Net Gold Weight:</strong> Stones, beads and other non-gold materials may be excluded from the gold weight.</li><li><strong>Current Gold Buying Rate:</strong> The applicable gold rate on the day of selling affects the final amount.</li></ol>",
      'Understanding these factors helps you compare offers before selling. You can also read how a <a href="/gold-valuation">gold valuation</a> is worked out before you visit.',
      "## Where Can I Sell Gold for a Fair Price?",
      "If you are wondering where can I sell gold, choose a buyer who follows a transparent process.",
      "Before selling, remember to:",
      "<ul><li>Get your jewellery tested in front of you.</li><li>Check the weight properly.</li><li>Ask about the current gold buying rate.</li><li>Understand any deductions.</li><li>Compare offers from different gold buyers near me.</li></ul>",
      "These simple steps can help you make a confident selling decision.",
      "## How Can You Turn Old Gold into Cash?",
      "Old, broken or outdated jewellery can still have value because of its gold content.",
      "To turn your gold into cash, collect your jewellery, get its purity and weight checked, ask about the current buying rate and review the final valuation before accepting an offer.",
      "You can also get broken chains, damaged rings and old earrings tested.",
      "## Understanding Silver Resale Value",
      "If you are searching for silver buyers near me, remember that the silver resale value depends mainly on purity, weight and the current silver buying rate.",
      "Before selling silver jewellery, coins or utensils, check their purity, understand their weight and compare offers from different buyers.",
      "## Get Your Gold Purity Tested at Bharat Gold Buyer, Delhi",
      "At Bharat Gold Buyer, South Extension, Delhi, customers can get their gold jewellery checked using a German Karat Meter (XRF) machine.",
      "What you can expect:",
      "<ul><li><strong>Free Gold Purity Testing:</strong> No testing charges.</li><li><strong>Modern Technology:</strong> XRF testing without scratching or cutting.</li><li><strong>Transparent Valuation:</strong> Understand how your jewellery's value is calculated.</li><li><strong>No Pressure to Sell:</strong> Decide whether you want to accept the offer.</li><li><strong>Convenient Payment:</strong> Cash, cheque or bank transfer, subject to applicable rules and transaction requirements.</li></ul>",
      "If you are looking for trusted gold buyers near me in Delhi, visit Bharat Gold Buyer.",
      '<img src="/images/blog-9-2.webp" alt="German Karat Meter (XRF) gold purity testing without damaging jewellery at Bharat Gold Buyer, South Extension, Delhi" style="width:100%;border-radius:14px;margin:14px 0" loading="lazy" />',
      "<strong>Address:</strong> 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003",
      "<strong>Nearest Metro:</strong> South Extension, Pink Line",
      "<strong>Call / WhatsApp:</strong> +91 99907 80499, +91 98215 98950",
      "<strong>Opening Hours:</strong> Monday to Sunday, 10:00 AM to 8:00 PM",
      '<strong>Read Also:</strong> <a href="/things-to-know-before-selling-old-gold-jewellery-delhi">7 Things to Know Before Selling Old Gold Jewellery in Delhi</a>',
      "## Final Thoughts",
      "Selling old gold becomes easier when you understand its purity and value. Modern XRF technology helps check gold without damaging your jewellery.",
      "If you are searching for gold buyers near me or want to turn your unused jewellery into cash, visit Bharat Gold Buyer, South Extension, Delhi.",
      "Get your gold purity tested for free and understand its value before selling!",
      "## Frequently Asked Questions (FAQs)",
      "<h3>1. Can gold purity be checked without damaging jewellery?</h3>",
      "Yes. XRF technology checks the metal composition on the tested surface without scratching, cutting or melting jewellery.",
      "<h3>2. Is German Karat Meter testing accurate?</h3>",
      "It provides a digital reading of surface composition. Plating and internal differences can affect the result.",
      "<h3>3. Where can I sell gold jewellery in Delhi?</h3>",
      "You can visit Bharat Gold Buyer in South Extension, Delhi, for free gold purity testing and valuation.",
      "<h3>4. Can I sell gold jewellery without a hallmark?</h3>",
      "Yes. Unhallmarked jewellery can also be checked using professional testing equipment.",
      "<h3>5. Does broken gold jewellery have resale value?</h3>",
      "Yes. Its value depends on gold purity, net weight and the current buying rate.",
      "<h3>6. How can I turn old gold into cash?</h3>",
      "Get your jewellery tested, understand its weight and purity, and review the buyer's final offer.",
      "<h3>7. What affects silver resale value?</h3>",
      "Silver purity, weight and the current silver buying rate affect its resale value."
    ]
  ),
  B(
    "things-to-know-before-selling-old-gold-jewellery-delhi",
    "/images/blog-8.webp",
    "Selling Guide",
    "2026-12-12",
    "11 min read",
    "7 Things to Know Before Selling Old Gold Jewellery in Delhi",
    "7 Things to Know Before Selling Old Gold Jewellery in Delhi",
    "Planning to sell old gold jewellery in Delhi? Learn 7 essential tips on gold rates, purity, weight, deductions, documents and safe payment options.",
    [
      "Have you ever wondered how much your old gold bangles, broken chains or unused jewellery are actually worth? You might have a few pieces sitting in your locker for years, but when it comes to selling them, knowing whether you are getting a fair price can be difficult.",
      'If you are planning to <a href="/sell-old-gold">sell old gold jewellery in Delhi</a>, the amount you receive will depend on the current gold rate, the purity of your jewellery, its actual gold weight and the deductions applied by the buyer.',
      "Two gold buyers may offer different prices for the same piece of jewellery. That is why spending a little time understanding the selling process can make a real difference to the amount you receive. Here are seven important things you should know before visiting a gold buyer.",
      "## 1. Check Today’s Gold Rate Before You Visit a Gold Buyer",
      "Gold prices change regularly due to international market movements, currency fluctuations and demand. A price you checked a few days ago may no longer be applicable when you decide to sell.",
      'Before visiting a gold buyer, check the latest 22K and 24K benchmark rates per gram on <a href="https://www.ibjarates.com/" target="_blank" rel="noopener">IBJA gold rates</a>. Our <a href="/gold-rate-today">gold rate today in Delhi</a> page explains how the payout is calculated. Call the buyer for the current buying rate rather than assuming the benchmark is the amount you will receive.',
      "<h3>Is the gold selling rate different from the buying rate?</h3>",
      "Yes. The retail price of new gold jewellery and the price offered for old gold are not necessarily the same. Gold buyers may apply different buying rates depending on their pricing policy, costs and margins. Always ask which rate is being applied to your jewellery before agreeing to a sale.",
      '<strong>Read Also:</strong> <a href="/blog-why-gold-prices-are-high">Why Gold Prices Are at an All-Time High</a>',
      "## 2. Know the Purity of Your Gold Jewellery",
      "Not all gold jewellery contains the same amount of pure gold. A traditional gold bangle may be made of 22K gold, while a diamond ring or designer necklace may contain 18K gold. Even if two pieces weigh exactly the same, their resale value can be different.",
      "<table><thead><tr><th>Gold purity</th><th>Gold content</th><th>Common fineness mark</th></tr></thead><tbody><tr><td>24K (999 gold)</td><td>99.9%</td><td>999</td></tr><tr><td>22K</td><td>91.6%</td><td>916</td></tr><tr><td>18K</td><td>75%</td><td>750</td></tr><tr><td>14K</td><td>58.5%</td><td>585</td></tr></tbody></table>",
      "<h3>How can you check the hallmark on gold jewellery?</h3>",
      'Look for a small stamp inside your ring, near the clasp of a chain or on the back of a pendant. Under the newer hallmarking system, gold jewellery carries the BIS mark, purity marking and a six-character alphanumeric Hallmark Unique Identification (HUID) code. The <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en" target="_blank" rel="noopener">BIS gold hallmarking guidelines</a> explain how to verify it using the BIS Care app.',
      "Older jewellery may not carry a hallmark or HUID. This does not automatically mean your gold is fake or cannot be sold. A professional purity test can help determine its gold content.",
      '<strong>Read Also:</strong> <a href="/blog-how-to-check-gold-purity-at-home">How to Check Gold Purity at Home</a>',
      "## 3. Understand the Difference Between Gross Weight and Net Gold Weight",
      "One of the most common misunderstandings when selling old jewellery is expecting payment for its entire weight. Gold jewellery often contains diamonds, gemstones, beads, lac, enamel or other materials. These components are generally excluded when calculating the gold content.",
      "For example, suppose you have a necklace weighing 20 grams:",
      "<table><thead><tr><th>Jewellery weight details</th><th>Weight</th></tr></thead><tbody><tr><td>Total jewellery weight</td><td>20 grams</td></tr><tr><td>Stones and other non-gold materials</td><td>1.5 grams</td></tr><tr><td>Net gold alloy weight</td><td>18.5 grams</td></tr></tbody></table>",
      "The valuation will be based on the remaining 18.5 grams and its tested purity, rather than the full 20 grams. If your jewellery contains valuable diamonds or gemstones, ask whether the buyer can provide a separate valuation for them.",
      'When visiting an <a href="/old-gold-buyer-in-delhi">old gold buyer in Delhi</a>, make sure the jewellery is weighed on a digital scale in front of you. Ask the buyer to explain any weight deductions before calculating the final price.',
      "## 4. Understand How Gold Buyers Calculate the Selling Price",
      "You do not need to be a jewellery expert to understand how much your old gold is worth. Once you know its net weight, purity and the applicable gold rate, estimating its value becomes much easier.",
      "<h3>Gold resale value calculation formula</h3>",
      "**Estimated gold value = Net gold alloy weight × Gold purity (as a decimal) × Pure-gold reference rate per gram**",
      "Any applicable, separately disclosed charges are then subtracted to calculate the final payable amount.",
      "<h3>Example of old gold price calculation</h3>",
      "Suppose you want to sell a 10-gram gold chain with a purity of 22K and no stones. For illustration, assume the pure-gold reference rate is ₹10,000 per gram.",
      "<table><thead><tr><th>Calculation details</th><th>Value</th></tr></thead><tbody><tr><td>Net gold alloy weight</td><td>10 grams</td></tr><tr><td>Gold purity</td><td>91.6%</td></tr><tr><td>Pure gold equivalent</td><td>9.16 grams</td></tr><tr><td>Illustrative pure-gold rate</td><td>₹10,000 per gram</td></tr><tr><td>Estimated gold value</td><td>₹91,600</td></tr></tbody></table>",
      "Your estimated gold value would be ₹91,600 before any applicable deductions. This example uses an assumed gold rate, not today’s market price. If the buyer uses a rate already adjusted for 22K purity, the purity percentage should not be applied again.",
      "<h3>What deductions do gold buyers make?</h3>",
      "Depending on the buyer and the jewellery, deductions may include disclosed refining or processing charges and buyer margins if these are not already included in the quoted rate. Non-gold components should be excluded at the weighing stage, not deducted twice.",
      'Making charges and GST paid when purchasing jewellery are also generally not recovered when selling it. Ask for a clear breakdown of the calculation so you know exactly how much you will receive. If you are unsure, request a free <a href="/gold-valuation">gold valuation in Delhi</a>.',
      '<strong>Read Also:</strong> <a href="/blog-how-gold-price-is-calculated">How Is the Price of Your Gold Calculated?</a>',
      "## 5. Get Your Gold Purity Tested in Front of You",
      "Imagine handing over a gold chain that you have owned for several years, only to be told that its purity is lower than expected. Without seeing the testing process, it can be difficult to understand how the buyer reached that conclusion.",
      "This is why transparent gold purity testing matters. Modern gold buyers often use an XRF machine, also known as a karat meter, to measure the composition of gold jewellery. This allows an initial purity assessment without melting or scratching the jewellery.",
      'XRF testing is useful for routine valuation, although plated jewellery or pieces containing different metal compositions may require additional checks. Research from the <a href="https://www.gia.edu/gems-gemology/summer-2025-lab-notes-gold-plated-gold" target="_blank" rel="noopener">Gemological Institute of America (GIA)</a> explains how gold plating can affect XRF readings.',
      '<img src="/images/blog-8-2.webp" alt="Gold purity testing at Bharat Gold Buyer, South Extension, Delhi" style="width:100%;border-radius:14px;margin:14px 0" loading="lazy" />',
      "<strong>Illustration: Gold purity testing before selling old gold jewellery.</strong>",
      "<h3>What should you check during gold purity testing?</h3>",
      "<ul><li>Make sure the testing takes place in front of you.</li><li>Ask the buyer to show the purity reading on the machine.</li><li>Request an explanation if the reading differs significantly from the hallmark.</li><li>Do not agree to destructive testing or melting without understanding the reason and giving your consent.</li></ul>",
      'At Bharat Gold Buyer, we offer <a href="/gold-purity-testing">free gold purity testing</a> using German Karat Meter technology in South Extension, Delhi. You can understand the valuation before deciding whether you want to sell.',
      '<strong>Read Also:</strong> <a href="/blog-german-karat-meter-vs-old-purity-test">German Karat Meter vs the Old Touchstone Test</a>',
      "## 6. Keep the Required Documents Ready",
      "Carrying the right documents can make the gold-selling process smoother and help avoid unnecessary delays.",
      "<h3>What documents are required to sell gold in Delhi?</h3>",
      "<ul><li>A valid government-issued photo ID, such as an Aadhaar card.</li><li>PAN card, where applicable.</li><li>Original jewellery purchase bill, if available.</li><li>Bank account details for electronic payment.</li></ul>",
      'Under the Income-tax Rules, 2026, PAN requirements apply to specified transactions, including sales or purchases of goods exceeding ₹2 lakh per transaction. Eligible individuals without PAN may furnish Form 97 instead, subject to the applicable rules. See the official <a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-forms?mobile-app=1" target="_blank" rel="noopener">Income Tax Department guidance on Form 97</a>. The buyer may have additional verification requirements.',
      "<h3>Can you sell old gold jewellery without a purchase bill?</h3>",
      "Yes, it may be possible to sell old or inherited gold without the original purchase bill. Many people no longer have receipts for jewellery purchased years ago. However, the buyer may request identification, ownership information or additional documents before completing the transaction. Confirm the document requirements before visiting.",
      '<strong>Read Also:</strong> <a href="/blog-documents-needed-to-sell-gold">Documents Needed to Sell Gold in India</a>',
      "## 7. Compare Gold Buyers and Choose a Safe Payment Method",
      "Delhi has numerous jewellery shops and dedicated gold-buying businesses. However, choosing a buyer based only on the highest advertised gold rate may not always give you the best final value. A buyer offering a higher rate may apply larger deductions, while another may offer a better final amount with fewer charges.",
      "<h3>What should you compare before selling gold?</h3>",
      "<table><thead><tr><th>Comparison factor</th><th>What to check</th></tr></thead><tbody><tr><td>Gold buying rate</td><td>Applicable rate per gram</td></tr><tr><td>Purity testing</td><td>Whether testing is transparent</td></tr><tr><td>Weight calculation</td><td>Gross and net gold weight</td></tr><tr><td>Deductions</td><td>Clearly disclosed charges</td></tr><tr><td>Final payment</td><td>Actual amount you will receive</td></tr><tr><td>Customer reviews</td><td>Reputation and service experience</td></tr><tr><td>Transaction receipt</td><td>Proper documentation of the sale</td></tr></tbody></table>",
      "Compare the final payable amount rather than relying only on the advertised rate.",
      "<h3>Should you choose cash or bank transfer?</h3>",
      "Cash may be convenient for smaller transactions, while bank transfers provide a clear payment record and are generally preferable for larger amounts.",
      'Under <a href="https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf#page=248" target="_blank" rel="noopener">Section 186 of the Income-tax Act, 2025</a>, receiving ₹2 lakh or more in cash is generally prohibited in a single transaction, from the same person in a day, or for transactions relating to one event or occasion from a person. For larger gold sales, use a permitted banking or electronic payment method. Always request a proper transaction receipt.',
      '<strong>Read Also:</strong> <a href="/blog-best-time-to-sell-old-gold">When Is the Best Time to Sell Old Gold?</a>',
      "## Where Can You Sell Old Gold Jewellery in South Delhi?",
      'If you live in South Delhi and are looking for a place to sell unused jewellery, broken gold, old bangles or gold coins, visit Bharat Gold Buyer for <a href="/cash-for-gold-in-south-delhi">cash for gold in South Delhi</a>. We are a dedicated <a href="/gold-buyer-in-south-extension">gold buyer in South Extension</a>, not a jewellery retailer. Our gold-buying process helps customers understand the value of their jewellery before making a decision.',
      "<h3>Why choose Bharat Gold Buyer?</h3>",
      "<ul><li>Free German Karat Meter purity testing</li><li>Gold valuation based on tested purity and applicable buying rates</li><li>Transparent weighing and price calculation</li><li>Clearly explained deductions</li><li>No obligation to sell after valuation</li><li>Same-visit payment, subject to verification and transaction requirements</li><li>Convenient location near South Extension Metro Station</li></ul>",
      "<strong>Address:</strong> 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003",
      "<strong>Nearest Metro:</strong> South Extension, Pink Line",
      "<strong>Call / WhatsApp:</strong> +91 99907 80499, +91 98215 98950",
      "<strong>Opening hours:</strong> Monday to Sunday, 10:00 AM to 8:00 PM",
      '<strong>Read Also:</strong> <a href="/blog-questions-before-selling-gold">Top Questions to Ask Before Selling Your Gold Jewellery</a>',
      "## Conclusion",
      "Selling old gold jewellery is not something most people do every day. Taking a little time to check the gold rate, understand purity and compare offers can help you make a more informed decision.",
      "Do not rush into accepting the first offer you receive. Ask questions, watch the testing process and make sure you understand the final calculation before handing over your jewellery.",
      'If you are planning to sell old gold jewellery in Delhi, <a href="/contact">contact Bharat Gold Buyer</a> in South Extension for a free, no-obligation gold valuation. Call or WhatsApp us at <strong>+91 99907 80499</strong> to enquire about the current gold buying rate before visiting.',
      "<strong>Bharat Gold Buyer – Sona Lao, Paise Pao.</strong>",
      "## Frequently Asked Questions",
      "<h3>How can I get the best price for old gold jewellery in Delhi?</h3>",
      "Check the current gold rate, understand your jewellery’s purity and net gold weight, and compare final offers from multiple gold buyers. Choose a buyer who clearly explains the valuation and deductions.",
      "<h3>Why do different gold buyers offer different prices for the same jewellery?</h3>",
      "Gold buyers may use different buying rates, refining charges, margins and valuation methods. Comparing the final payable amount is more useful than comparing advertised gold rates alone.",
      "<h3>How can I calculate my old gold resale value at home?</h3>",
      "Multiply the net gold alloy weight by its purity as a decimal and the applicable pure-gold reference rate. This gives you an approximate value before deductions. A professional valuation can help determine the final selling price.",
      "<h3>Can I sell gold jewellery without a hallmark?</h3>",
      "Yes. Old jewellery without a hallmark can generally be considered for purchase after purity testing and ownership verification. The absence of a hallmark does not automatically make the jewellery worthless.",
      "<h3>Can I sell gold without the original purchase bill?</h3>",
      "Yes, it may be possible to sell old or inherited gold without a purchase bill. Carry valid identification and check whether the buyer requires any additional ownership documents.",
      "<h3>Is it better to sell gold to a jeweller or a dedicated gold buyer?</h3>",
      "A jeweller may offer an exchange against new jewellery, while a dedicated gold buyer typically offers direct payment. Compare the valuation, deductions and payment terms before choosing either option.",
      "<h3>Where can I get cash for gold near me in South Delhi?</h3>",
      "You can visit Bharat Gold Buyer in South Extension, near the South Extension Metro Station, for gold purity testing and valuation. Cash or electronic payment options are subject to applicable legal limits and transaction requirements.",
      "<h3>How do I find a trustworthy gold buyer in Delhi?</h3>",
      "Look for a buyer with transparent purity testing, accurate weighing, clearly explained pricing, positive customer reviews and proper transaction documentation.",
      "<h3>Does Bharat Gold Buyer offer doorstep gold collection?</h3>",
      "For customer safety and transparent valuation, we recommend visiting our South Extension shop, where you can observe the weighing, purity testing and price calculation in person."
    ]
  ),
  B(
    "blog-how-gold-price-is-calculated",
    "/images/blog-4.webp",
    "Selling Guide",
    "2026-11-04",
    "6 min read",
    "How Is the Price of Your Gold Calculated? | Bharat Gold Buyer Blog, Delhi",
    "How Is the Price of Your Gold Calculated?",
    "Weight × purity × today's rate — the full gold price formula explained with the BIS purity table and a worked example, so you can verify any buyer's maths yourself in Delhi.",
    [
      "Every honest gold purchase in India rests on one simple formula, and once you know it, no buyer can hide behind a single unexplained number again. Whether you sell in South Delhi, Karol Bagh or anywhere else in the country, the arithmetic is the same: the weight of your item, the purity of its gold, and the market rate of pure gold on that day. Everything else — stories, pressure, vague deductions — is noise around those three numbers.",
      "## The formula",
      "**Payout = net weight of pure gold × today's rate per gram of pure gold.** Your item's total weight is first converted into pure-gold weight using its tested purity. A 22-karat piece is 91.6% pure gold, so a 10 gram 22K chain contains 9.16 grams of pure gold. That 9.16 grams — not the full 10 grams — is what is multiplied by the day's pure-gold rate to arrive at your payout.",
      "## The purity table (BIS)",
      "The Bureau of Indian Standards purity grades you will meet most often are: 24K at 99.9% pure (coins and bars), 22K at 91.6% (the classic Indian jewellery standard, hallmarked 916), 18K at 75% (common for diamond jewellery, hallmarked 750), and 14K at 58.5% (lighter everyday jewellery). Older, unhallmarked jewellery can test anywhere on this scale, which is exactly why a machine test matters more than a guess or a stamp alone.",
      "## A worked example (illustrative numbers only)",
      "Suppose — purely as an illustration, not a quote — the day's pure-gold rate is ₹7,500 per gram, and you bring a 22K bangle weighing 12 grams. Pure-gold weight = 12 × 0.916 = 10.992 grams. Payout = 10.992 × ₹7,500 = ₹82,440. If the same bangle tested at 20K (83.3%) instead, the pure weight would be about 10 grams and the payout about ₹75,000. Same bangle, same scale — the purity reading alone changed the value by thousands of rupees. This is why you should always see the purity figure before you discuss price.",
      "## Where the daily rate comes from",
      "The rate follows the international gold price, converted into rupees at the day's exchange rate, plus local market factors and duties. It changes every day and sometimes within the day. That is why Bharat Gold Buyer does not print a fixed rate on this website — any number printed here would be stale by tomorrow. Call us on the day you plan to visit and we will tell you the live rate we are buying at.",
      "## What can legitimately reduce the figure",
      "Stones, enamel and non-gold parts are not gold, so their weight is not paid as gold — though set diamonds are valued separately and added. Springs inside bangles and clasps are likewise not gold. What should never appear is an unexplained percentage cut labelled simply 'wastage' or 'melting' on an XRF-tested purchase. If a buyer cannot show you weight, purity and rate as three separate numbers, the final figure cannot be verified — and unverifiable numbers are where sellers lose money.",
      "## How to verify any buyer's maths",
      "Ask three questions: What is the net weight? What purity did the test show? Which rate are you applying? Then multiply them yourself on your phone. At our South Extension branch the German Karat Meter shows the purity on screen, the scale sits in front of you, and we state the day's rate before calculating — so the verification takes you less than a minute.",
      'Read our <a href="/gold-rate-today">gold rate today page</a> for the same formula in short form, or walk into our Wazir Nagar, South Extension branch for a free on-screen valuation. Testing costs nothing and there is no obligation to sell.'
    ]
  ),
  B(
    "blog-documents-needed-to-sell-gold",
    "/images/blog-5.webp",
    "Selling Guide",
    "2026-11-08",
    "6 min read",
    "Documents Needed to Sell Gold in India | Bharat Gold Buyer Blog, Delhi",
    "Documents Needed to Sell Gold in India",
    "Aadhaar, the PAN limit of ₹2 lakh, address proof and the purchase bill — exactly which documents you need to sell gold, silver or diamonds in Delhi, and what happens without a bill.",
    [
      "Selling gold is a regulated transaction in India, and the paperwork exists to protect you as much as the buyer. A documented sale proves the jewellery was yours, that you sold it voluntarily, and exactly what you were paid — your safeguard if a question ever arises later. The good news is that the document list is short. Most customers who walk into our South Extension branch complete everything with a single photo ID.",
      "## Always required: one government photo ID",
      "Any one valid government-issued photo ID is accepted: Aadhaar Card, PAN Card, Driving License or Passport. The ID is used for the KYC record attached to your invoice. The name on the ID should be the seller's own name — you must be the rightful owner of the items you sell, and an adult. If you are selling on behalf of a family member, it is cleaner for that person to be present with their ID.",
      "## Address proof",
      "Carry an address proof as well — for most people the Aadhaar Card covers both identity and address in a single document. A passport or driving licence with a current address also works. Keeping the address on the invoice current matters because the invoice is your permanent record of the transaction.",
      "## For transactions of ₹2 lakh and above: PAN card",
      "Once a transaction crosses the regulatory threshold of ₹2 lakh, a PAN card becomes mandatory. This is a legal requirement that applies to every genuine buyer in India, not a rule of our shop. If your sale is likely to cross that figure and you do not carry your PAN, the buyer legally cannot complete the purchase — so check before you travel, especially if you are bringing a full jewellery set.",
      "## Helpful but optional: the purchase bill",
      "Many customers worry that old or inherited gold cannot be sold without its original bill. It can. The bill helps establish where an item came from, but it is not compulsory, and it does not decide the price — tested purity and weight do. Most family gold in India has changed hands across generations without paperwork; a genuine buyer tests the metal, not the file. Bring the bill if you have it, and do not let its absence stop you.",
      "## Extra documents for pledged gold",
      'If your gold is pledged against a loan, bring the loan receipt or pawn ticket and the lender details along with your ID. Those papers let us calculate exactly what is owed, help you settle and release the gold, and buy it from you in the same process. See our <a href="/release-pledged-gold">release pledged gold page</a> for how that works step by step.',
      "## What you receive: the invoice",
      "Documentation runs both ways. For every purchase we complete, you receive a proper invoice recording what was sold, its tested purity and weight, and the amount paid. Keep it with your records. A buyer who offers cash with no ID check and no invoice is asking you to carry all the risk of the transaction — that is a strong reason to walk to a different counter.",
      "That is the complete list. One photo ID, address proof, PAN if the sale is ₹2 lakh or above, and the pawn ticket only if the gold is pledged. Bring those to our branch at Wazir Nagar, South Extension, and the rest — free German Karat Meter testing, valuation and payment — takes a single visit."
    ]
  ),
  B(
    "blog-questions-before-selling-gold",
    "/images/blog-2.webp",
    "Selling Guide",
    "2026-10-20",
    "6 min read",
    "Top Questions to Ask Before Selling Your Gold | Bharat Gold Buyer Blog, Delhi",
    "Top Questions to Ask Before Selling Your Gold Jewellery",
    "Testing method, deductions, which rate, ID and invoice, payment timing — the exact questions to ask any gold buyer in Delhi before you hand over your jewellery.",
    [
      "Selling gold is a once-in-a-decade decision for most families, and the difference between a careful sale and a careless one can run into thousands of rupees on a single set. The protection is not haggling — it is asking the right questions before your jewellery leaves your hands. Ask every buyer these questions, including us. A transparent buyer will welcome them; a buyer who gets irritated by them has told you something important.",
      "## 1. How will you test the purity?",
      "The answer you want is a German Karat Meter (XRF) test, done in front of you, with the purity shown on a screen and your jewellery completely undamaged. The old touchstone-and-acid method scratches the piece and only estimates purity — and an estimate always seems to land in the buyer's favour. If a buyer wants to take your gold 'inside' for testing, decline. Testing you cannot watch is testing you cannot trust.",
      "## 2. What deductions will you make — all of them?",
      "Ask for every deduction by name and amount before you agree: stones, wastage, melting, service charges. Then compare buyers on the final payable amount, not the headline rate. A buyer quoting a slightly higher rate with heavy hidden deductions can pay you less than a buyer quoting the standard rate with none. At Bharat Gold Buyer, the calculation is weight × tested purity × the day's rate, shown to you line by line.",
      "## 3. Which rate are you using, and whose rate is it?",
      "It should be today's live market rate, stated openly at the counter. Gold rates change daily, so a buyer quietly using an older, lower rate keeps the difference. Ask the question directly: 'What is the per-gram rate you are applying to my purity?' Write it down and compare it the same day at a second buyer — rates are only comparable within the same day.",
      "## 4. What ID do you need, and will I get an invoice?",
      "A genuine buyer asks for a photo ID — and PAN for transactions of ₹2 lakh and above — and issues a proper invoice recording the items, purity, weight and amount paid. This documentation protects you: it is your proof of a legitimate sale. No-ID, no-invoice offers may sound convenient, but they leave you with no record and usually a lower price as well.",
      "## 5. How and when will I be paid?",
      "The right answer is: in this visit, as soon as you accept, by a mode you choose — cash, cheque or bank transfer. Payment 'tomorrow', or after the gold is 'sent for melting', means your gold is gone while your money is still a promise. At our South Extension branch, payment is completed at the counter before you leave, whichever mode you pick.",
      "## 6. What if I don't like the offer?",
      "Testing and valuation should be free, with no obligation. You are entitled to hear the number, think about it, compare it, and walk out with your jewellery if it does not suit you — at no charge. Any buyer who makes you feel that a free test has created a debt of gratitude is using pressure, not service. Ask this question on the phone before you even visit.",
      "Keep these six questions in your pocket and the process becomes simple arithmetic instead of a negotiation you have to win. At Bharat Gold Buyer in South Extension, every one of them is answered before you decide — German Karat Meter testing on screen, the day's rate stated, the calculation shown, and instant payment with an invoice when you accept."
    ]
  ),
  B(
    "blog-german-karat-meter-vs-old-purity-test",
    "/images/blog-3.webp",
    "Gold Testing Guide",
    "2026-10-28",
    "6 min read",
    "German Karat Meter vs Old Touchstone Purity Test | Bharat Gold Buyer Blog",
    "German Karat Meter vs the Old Touchstone Test: Which Purity Test Protects You?",
    "How the traditional touchstone-and-acid test compares with German Karat Meter (XRF) testing — accuracy, damage, and why the method decides what you get paid for your gold in Delhi.",
    [
      "Before a single rupee is discussed, every gold sale turns on one number: purity. A two-karat error on a heavy set can quietly move thousands of rupees from your side of the counter to the buyer's. Yet most sellers never ask how that number was produced. There are two methods you will meet in Delhi — the centuries-old touchstone test still used by many buyers, and the German Karat Meter we use at Bharat Gold Buyer. They are not equal, and the difference lands directly in your payout.",
      "## How the old touchstone test works",
      "In the traditional method, the jeweller rubs your item against a black touchstone to leave a metal streak, then applies acids of known strength and judges the reaction by eye. It is cheap, portable and fast — which is why it survives. But it has three serious weaknesses: it physically scratches your jewellery, it reads only the surface of the metal, and its result is an experienced guess rather than a measurement. Two testers can honestly read the same streak differently.",
      "## Why an estimate costs you money",
      "When purity is estimated, the estimate protects the person making it. A buyer who is unsure whether a piece is 22K or a shade under will price it at the lower figure — the risk of being wrong is priced into your payout. Surface reading creates a second problem: plated or surface-enriched pieces can read better than their core, while honest old jewellery with surface wear can read worse. Either way, you are negotiating against an opinion, not a fact.",
      "## How the German Karat Meter works",
      "A Karat Meter uses X-ray fluorescence (XRF): the machine directs X-rays at the item and analyses the reflected signal to measure its exact metal composition. The result appears on a screen as a precise figure — for example 22K, 91.6% — in front of you. Nothing is rubbed, scratched, cut, heated or dissolved. Your jewellery comes off the machine exactly as it went on, and the reading is a measurement you can see, photograph and compare at another counter.",
      "## Side by side",
      "**Accuracy:** touchstone gives an approximate karat by eye; the Karat Meter gives a measured percentage. **Damage:** touchstone scratches the piece and uses acid; XRF is completely non-destructive. **Transparency:** a touchstone verdict happens in the tester's head; the Karat Meter shows its result on a screen. **Speed:** both are quick, so speed is no reason to accept the older method. On every point that affects your money or your jewellery, the machine wins.",
      "## What this means at the counter",
      "Because the purity is measured and displayed, the rest of the calculation becomes simple and checkable: pure-gold weight = item weight × measured purity, and payout = pure-gold weight × the day's rate. There is no step where you must simply trust. If you later visit another buyer, you already know your exact purity and weight, so you can compare final offers on equal terms — the strongest position a seller can be in.",
      "## Our advice before you sell anywhere",
      "Insist on a machine test, in front of you, before discussing price — and treat any refusal as your answer about that buyer. At Bharat Gold Buyer, South Extension, every item is tested on the German Karat Meter free of charge, with the result on screen and no obligation to sell. If our offer does not suit you, you take your jewellery home undamaged, knowing exactly what it is — and that knowledge alone is worth the visit."
    ]
  ),
  B(
    "blog-why-gold-prices-are-high",
    "/images/blog-1.webp",
    "Gold Market Guide",
    "2026-10-12",
    "6 min read",
    "Why Gold Prices Are at an All-Time High | Bharat Gold Buyer Blog, Delhi",
    "Why Gold Prices Are at an All-Time High",
    "Central-bank buying, currency moves and safe-haven demand — what is driving gold rates to record levels, and what it means if you are holding old jewellery in Delhi.",
    [
      "Gold has been trading near record levels, and customers at our South Extension counter ask the same question almost every day: why is gold so high, and should I sell now? We cannot predict prices — nobody honestly can — but we can explain what has pushed the rate to where it is, and how to think clearly about jewellery you already own. Understanding the drivers helps you decide with facts instead of headlines.",
      "## Central banks are buying — a lot",
      "The single biggest structural driver is demand from the world's central banks, which have been adding gold to their reserves at a pace not seen in decades. Central banks buy for the very long term and are not sensitive to price the way retail buyers are, so their steady demand puts a firm floor under the market. When the largest buyers in the world treat gold as essential insurance, the price reflects it.",
      "## Safe-haven demand in uncertain times",
      "Gold has been a refuge asset for centuries, and periods of geopolitical tension, trade disputes and financial uncertainty reliably push investors towards it. Each new wave of uncertainty adds buyers who are not looking for quick profit but for safety — and safety demand does not disappear when a headline fades; it tends to stay in the metal. This is a major reason rallies in recent years have held instead of collapsing back.",
      "## The rupee makes Indian prices higher still",
      "Gold is priced globally in dollars, so the Indian rate depends on two things: the dollar price of gold and the rupee's exchange rate. When the rupee weakens, the same ounce of gold costs more rupees even if the dollar price stands still. Indian sellers therefore often see record domestic rates driven by both engines at once — a strong global price and a softer rupee — which is why rates here can hit new highs even in weeks when international news seems quiet.",
      "## What this means if you hold old gold",
      "Jewellery bought five, ten or twenty years ago was purchased at a fraction of today's rate. A 22K set sitting unworn in a locker may now be worth several times its purchase price in metal value alone. That does not automatically mean you should sell — sentimental pieces and family heirlooms carry value no rate can measure — but it does mean the 'small amount' you imagine your old gold to be may be a serious sum, and guessing is a poor way to find out.",
      "## How to check your position — free",
      "The useful step is not a decision; it is a number. Bring the pieces in for a free German Karat Meter test, see the exact purity and weight, and hear today's valuation calculated in front of you. Then decide at home, with the real figure in hand, whether selling serves your plans — a loan to settle, an expense to meet, or simply converting unworn jewellery into money that works harder.",
      "## A final thought on timing",
      "People often ask whether they should wait for prices to rise further. That is a prediction nobody can make honestly — rates can move either way, and they move daily. What you can control is the quality of your sale whenever you choose to make it: machine-tested purity, a stated rate, a verified calculation and documented instant payment. A fair sale at today's rate is worth more than a careless sale at any rate.",
      "One honest caution: high prices also attract careless selling. At record rates, the gap between a transparent valuation and a sloppy one is worth more than ever, so compare final payable amounts, insist on machine testing, and never accept a price you cannot verify. At Bharat Gold Buyer in South Extension, testing and valuation are free and carry no obligation — the numbers first, the decision yours."
    ]
  ),
  B(
    "blog-how-to-check-gold-purity-at-home",
    "/images/blog-3.webp",
    "Gold Testing Guide",
    "2026-12-02",
    "6 min read",
    "How to Check Gold Purity at Home — and Its Limits | Bharat Gold Buyer Blog",
    "How to Check Gold Purity at Home — and When You Need a Machine Test",
    "Magnet, density and hallmark checks you can try at home, what each one can and cannot tell you, and why a free German Karat Meter (XRF) test is the only reading a price should rest on.",
    [
      "Before visiting a buyer, many people try to check their gold's purity at home. That instinct is good — an informed seller is a protected seller — but home checks have hard limits, and knowing those limits matters as much as the checks themselves. Here is what each common home method can genuinely tell you, what it cannot, and the one test that settles the question before money is discussed.",
      "## Start with the hallmark",
      "The most useful home check is free: look for the BIS hallmark. On modern Indian jewellery it shows the BIS logo, a purity mark such as 22K916 or 18K750, and the jeweller's identification mark. A genuine hallmark is a strong indicator of purity. Its limits: older and inherited jewellery often predates hallmarking or carries worn, unreadable stamps, and a stamp alone can be copied. Treat the hallmark as a good first clue, not proof — and remember that its absence proves nothing either.",
      "## The magnet test",
      "Gold is not magnetic. Hold a strong magnet near the piece: if it is pulled firmly towards the magnet, the item is not solid gold — it may be plated or made of another metal. If nothing happens, the piece has passed only the weakest of tests, because several non-gold metals are also non-magnetic. The magnet test can expose an obvious fake; it can never confirm real gold or measure its karat.",
      "## Weight, density and the water test",
      "Gold is unusually dense, so a piece that feels light for its size deserves suspicion, and home density tests (weighing the item in air and in water) circulate widely online. In practice, jewellery is hollow, stone-set, spring-fitted and alloyed in ways that make home density readings unreliable — the same method can condemn genuine 18K jewellery and pass a well-made imitation. Use heft as a rough sense check only, never as a purity figure.",
      "## Tests to avoid completely",
      "Acid kits and scratch tests sold for home use damage the piece — they file or streak the surface and burn it with acid — and still produce only an estimate read by an untrained eye. Filing, biting and rubbing on ceramic are worse: real cost to your jewellery, no reliable information in return. If a method can harm the item, skip it; a professional machine test harms nothing.",
      "## What home checks can never tell you",
      "No home method can give you the number your price depends on: the exact purity percentage. The difference between 22K (91.6%) and 20K (83.3%) is invisible to magnets, water and eyes, yet on a heavy set it is worth a great deal of money. Home checks sort the obviously fake from the plausibly real. Pricing needs a measurement, and that is a different thing entirely.",
      "## The test that settles it: German Karat Meter (XRF)",
      'A Karat Meter uses X-ray fluorescence to measure the exact metal composition and displays it on a screen — for example 22K, 91.6% — in seconds, without scratching, cutting or dissolving anything. Read our comparison of the <a href="/blog-german-karat-meter-vs-old-purity-test">German Karat Meter vs the old touchstone test</a> for the full picture, and our <a href="/gold-purity-testing">gold purity testing page</a> for how the free test works.',
      "Do the home checks if you like — they cost nothing and teach you about your jewellery. But before you accept any price, get the free machine test at our South Extension branch: the reading on screen, your jewellery undamaged, and no obligation to sell. That one number is the difference between guessing and knowing."
    ]
  ),
  B(
    "blog-best-time-to-sell-old-gold",
    "/images/blog-6.webp",
    "Gold Market Guide",
    "2026-12-04",
    "6 min read",
    "When Is the Best Time to Sell Old Gold? | Bharat Gold Buyer Blog, Delhi",
    "When Is the Best Time to Sell Old Gold? The Factors That Actually Matter",
    "Price cycles, your own need, and the purity you actually hold — an honest look at gold selling timing, with no price predictions and no pressure, from Bharat Gold Buyer, Delhi.",
    [
      "'Should I sell now, or wait?' is the most common question at our South Extension counter — and the honest answer begins with a refusal: nobody can predict gold prices, and anyone who claims otherwise is selling something. What we can do is lay out the factors that genuinely affect the decision, so your timing rests on your circumstances and on facts you can verify, rather than on a forecast nobody can guarantee.",
      "## Factor one: the price cycle — real, but unknowable in advance",
      "Gold moves in cycles driven by central-bank buying, interest rates, currency movements and global uncertainty. Rates rise for months, correct, and rise again. The uncomfortable truth is that the top of a cycle is only visible afterwards. Sellers who wait for 'the peak' are making a market prediction, and predictions cut both ways: for every seller who gained by waiting, another watched a correction take the gain away. Treat the cycle as background, not as a plan.",
      "## Factor two: your need — the one you control",
      "The strongest reason to sell is a purpose: settling a loan that charges interest every month, meeting an expense, releasing money locked in jewellery nobody wears, or simplifying an estate. A loan's interest is a certain, compounding cost; a hoped-for price rise is an uncertain gain. When gold sits against a real need, the arithmetic of your own finances usually answers the timing question better than any market view.",
      "## Factor three: what you actually hold",
      "Old gold's value today is tested purity × weight × today's rate — and the first two numbers surprise many owners. Jewellery bought decades ago was purchased at a fraction of today's rate, and unworn sets are often heavier and purer than the family assumes. Before timing anything, get the free German Karat Meter test and a valuation: deciding with your real figure in hand is entirely different from deciding with a guess.",
      "## Factor four: the quality of the sale itself",
      "Whenever you sell, the spread between a careful sale and a careless one is worth more than a few days of price movement. Machine-tested purity shown on screen, the day's rate stated openly, every deduction named, payment in the same visit with an invoice — those are worth real money on any day of the cycle. A fair sale at today's rate beats a sloppy sale at a slightly better rate, almost every time.",
      "## A practical way to decide",
      "Ask three questions. Is there a purpose the money serves now? Do I know my exact purity, weight and today's valuation — from a free test, not an estimate? Am I comfortable that I cannot know next month's rate, whichever way it moves? If the answers are yes, yes, and yes, the timing question has answered itself. If the gold is a sentimental heirloom, that too is a complete answer — keep it, and let no rate talk you out of it.",
      "This article is general information, not financial advice — your decision should rest on your own circumstances. When you want the facts your decision needs, walk into Bharat Gold Buyer in South Extension for a free on-screen valuation: the numbers first, the decision entirely yours, whenever you choose to make it."
    ]
  ),
  B(
    "blog-sell-inherited-gold-jewellery",
    "/images/blog-7.webp",
    "Selling Guide",
    "2026-12-06",
    "7 min read",
    "How to Sell Inherited Gold Jewellery — Steps & Documents | Bharat Gold Buyer Blog",
    "Selling Inherited Gold Jewellery: Steps, Documents and Family Considerations",
    "Inherited sets, missing bills, several heirs — a step-by-step guide to selling inherited gold jewellery in Delhi: valuation first, family agreement, documents, and keeping what matters.",
    [
      "Inherited gold arrives with two kinds of weight: the metal, and the memories. A mother's bridal set or a grandmother's bangles are rarely just an asset, which is why selling them deserves a calm, ordered process rather than a hurried trip to the nearest counter. This guide walks through the steps in the order that protects both the value and the family's peace of mind.",
      "## Step 1: Decide together, before anyone visits a buyer",
      "Inherited jewellery often belongs, in fairness and sometimes in law, to more than one person. Agree as a family first: which pieces are to be sold, which are to be kept, and who will handle the sale. If the estate is still under legal process, or ownership of any piece is disputed, settle that before selling — a buyer can only purchase from the rightful owner or someone the other heirs have authorised. This is general information, not legal advice; for a disputed estate, consult a lawyer.",
      "## Step 2: Separate the keepers from the sellers",
      "Go through the collection slowly and divide it into three groups: pieces with real sentimental value that the family wants to keep, pieces that will be worn again, and pieces that are broken, duplicated or simply unused. Only the third group needs a price. There is no rule that an inheritance must be sold whole — most families keep a few meaningful pieces and sell the rest, and that is usually the decision nobody regrets.",
      "## Step 3: Get a piece-by-piece valuation — free",
      "Inherited gold is typically old, often unhallmarked, and its purity varies piece by piece, so a single lump-sum quote hides everything that matters. At our South Extension branch, each piece is tested on the German Karat Meter in front of you and weighed separately, set diamonds are evaluated and added, and you receive the figures item by item. Take those figures home and discuss them as a family — the valuation is free and there is no obligation to sell.",
      "## Step 4: The documents you will need",
      'The seller needs one valid government photo ID — Aadhaar, PAN, driving licence or passport — and a PAN card if the transaction is ₹2 lakh or above. The original purchase bills are helpful if they survive, but most inherited gold has none, and that is normal: the machine test, not the paperwork, decides purity and value. Our full guide to <a href="/blog-documents-needed-to-sell-gold">documents needed to sell gold</a> covers the list in detail.',
      "## Step 5: Complete the sale with a proper record",
      "When the family is ready, the sale itself is one visit: the agreed pieces are re-confirmed, payment is made to the seller by cash, cheque or bank transfer, and a proper invoice records what was sold, its tested purity and weight, and the amount paid. Keep that invoice with the family's records — it is the clean proof of a legitimate, documented sale that any heir can refer to later.",
      "## A note on the sentimental side",
      'Selling inherited jewellery is not a betrayal of the person who left it. For most families, converting unworn gold into something useful — a loan closed, an education funded, a home deposit — is exactly what the previous generation would have wanted their savings to do. Keep the pieces that carry the memories; let the rest do its work. Our <a href="/sell-inherited-gold">sell inherited gold page</a> summarises how we handle estate pieces at the counter, and the door is open all 7 days when the family is ready — and not a day before.'
    ]
  )
];
function showToast(message, type = "success", ms = 4200) {
  if (typeof document === "undefined") return;
  let wrap = document.getElementById("toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "toast-wrap";
    wrap.className = "toast-wrap";
    wrap.setAttribute("aria-live", "polite");
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = "toast toast-" + (type === "error" ? "error" : "success");
  el.setAttribute("role", "status");
  el.innerHTML = '<span class="toast-icon">' + (type === "error" ? "⚠️" : "✓") + '</span><span class="toast-msg"></span>';
  el.querySelector(".toast-msg").textContent = message;
  const dismiss = () => {
    el.classList.add("toast-out");
    setTimeout(() => el.remove(), 250);
  };
  el.addEventListener("click", dismiss);
  wrap.appendChild(el);
  while (wrap.children.length > 3) wrap.firstChild.remove();
  setTimeout(dismiss, ms);
}
const EMAILJS_PUBLIC_KEY = "SiYNK32BUcvCsfqXz";
const EMAILJS_SERVICE_ID = "service_k4bgdoq";
const EMAILJS_TEMPLATE_ID = "template_1rxzq8m";
const WHATSAPP_NUMBER = "919990780499";
let inited = false;
function ensureInit() {
  if (!inited) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    inited = true;
  }
}
function sourcePage() {
  if (typeof window === "undefined") return "";
  return window.location.pathname.replace(/\//g, "") || "index.html";
}
function track(event, label) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, label: label || "" });
  if (typeof window.gtag === "function") window.gtag("event", event, { event_label: label || "" });
}
function showThankYou(msg) {
  if (typeof document === "undefined") return;
  let ty = document.getElementById("thankyou-overlay");
  if (!ty) {
    ty = document.createElement("div");
    ty.id = "thankyou-overlay";
    ty.className = "thankyou-overlay";
    ty.innerHTML = '<div class="thankyou-card"><div class="ty-check">✓</div><h3>Thank You!</h3><p class="ty-msg"></p></div>';
    document.body.appendChild(ty);
  }
  ty.querySelector(".ty-msg").textContent = msg;
  ty.classList.add("show");
  setTimeout(() => ty.classList.remove("show"), 2600);
}
function whatsappFallbackUrl(name, phone, item) {
  const text = "Hi! I am " + name + " (" + phone + "). I want to sell: " + item + ". (via " + (typeof window !== "undefined" ? window.location.pathname : "") + ")";
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}
async function sendEnquiry({ name, phone, item }) {
  ensureInit();
  const page = sourcePage();
  const params = {
    name,
    mobile: phone,
    email: "Not Provided",
    message: "Website enquiry (" + page + ") — wants to sell: " + item,
    from_name: name,
    phone,
    item_to_sell: item,
    source_page: page
  };
  const res = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params);
  track("enquiry_submit", page);
  return res;
}
function makeSubmitHandler(getItem, setStatus, afterSuccess) {
  return async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = (form.name.value || "").trim();
    const phone = (form.phone.value || "").trim();
    const item = getItem(form);
    setStatus({ state: "sending" });
    try {
      await sendEnquiry({ name, phone, item });
      setStatus({ state: "ok" });
      showThankYou("We've got your details — our team will call you shortly.");
      showToast("Enquiry sent! Our team will call you shortly.", "success");
      form.reset();
      if (afterSuccess) afterSuccess();
    } catch (err) {
      setStatus({ state: "fail", name, phone, item });
      showToast("Could not send online — tap the WhatsApp link below the form instead.", "error");
    }
  };
}
function EnquiryStatus({ status, defaultText }) {
  if (!status) return /* @__PURE__ */ jsx(Fragment, { children: defaultText });
  if (status.state === "sending") return /* @__PURE__ */ jsx(Fragment, { children: "Sending…" });
  if (status.state === "ok") return /* @__PURE__ */ jsx(Fragment, { children: "✅ Sent! Our team will call you shortly." });
  if (status.state === "fail")
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      "Could not send online.",
      " ",
      /* @__PURE__ */ jsx("a", { href: whatsappFallbackUrl(status.name, status.phone, status.item), target: "_blank", rel: "noreferrer", children: "Tap here to WhatsApp us instead →" })
    ] });
  return /* @__PURE__ */ jsx(Fragment, { children: defaultText });
}
function SkeletonImg({ src, alt, className = "", style, eager = false, width, height }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const im = ref.current;
    if (im && im.complete && im.naturalWidth > 0) setLoaded(true);
  }, []);
  return /* @__PURE__ */ jsx("div", { className: `skel-img${loaded ? " loaded" : ""} ${className}`, style, "aria-busy": !loaded, children: /* @__PURE__ */ jsx(
    "img",
    {
      ref,
      src,
      alt,
      width,
      height,
      loading: eager ? "eager" : "lazy",
      decoding: "async",
      ...eager ? { fetchpriority: "high" } : {},
      onLoad: () => setLoaded(true)
    }
  ) });
}
function EmptyState({ icon = "🔍", title = "Nothing here yet", text = "" }) {
  return /* @__PURE__ */ jsxs("div", { className: "empty-state", role: "status", children: [
    /* @__PURE__ */ jsx("div", { className: "empty-icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ jsx("h3", { children: title }),
    text ? /* @__PURE__ */ jsx("p", { children: text }) : null
  ] });
}
function HeroForm({ options } = {}) {
  const opts = options || [
    "Gold Jewellery",
    "Silver Items",
    "Diamond Jewellery",
    "Gold / Silver Coins",
    "Pledged Gold Release",
    "Other"
  ];
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => f.item.value, setStatus);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "hero-form-card bgb-premium-quote",
      id: "hero-form-card",
      children: [
        /* @__PURE__ */ jsx("style", { children: `
        .hero-form-card.bgb-premium-quote {
          background: linear-gradient(145deg,#fff5e5,#f8ebd6);
          border: 3px solid #e8aa23;
          border-radius: 24px;
          padding: 28px 26px;
          width: 100%;
          max-width: 460px;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(45,12,5,.18);
          color: #35100d;
        }

        .bgb-sg-form {
          background: transparent !important;
          border: 0 !important;
          padding: 0 !important;
          box-shadow: none !important;
        }

        .bgb-premium-quote .hf-head {
          background: transparent;
          padding: 0;
          border: 0;
          margin-bottom: 24px;
          text-align: center;
        }

        .bgb-premium-quote .hf-head h2 {
          font-family: Georgia,serif;
          font-size: clamp(28px,2.5vw,37px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -.8px;
          color: #390709;
          margin: 0 0 14px;
        }

        .bgb-premium-quote .hf-head p {
          font-size: 15px;
          line-height: 1.6;
          color: #49382e;
          margin: 0;
        }

        .bgb-premium-quote .hero-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 0;
          margin: 0;
          background: transparent;
        }

        .bgb-quote-field {
          position: relative;
          display: block;
          width: 100%;
          margin: 0;
        }

        .bgb-quote-field > svg {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          width: 24px;
          height: 24px;
          color: #451316;
          pointer-events: none;
          z-index: 1;
        }

        .bgb-premium-quote .bgb-quote-field input,
        .bgb-premium-quote .bgb-quote-field select {
          display: block;
          width: 100%;
          min-width: 0;
          height: 57px;
          padding: 0 15px 0 53px;
          border: 1px solid #d5c4aa;
          background: rgba(255,255,255,.42);
          border-radius: 10px;
          font-family: inherit;
          font-size: 15px;
          font-weight: 400;
          color: #392b24;
          outline: none;
          box-sizing: border-box;
          margin: 0;
          transition: border-color .2s,box-shadow .2s;
        }

        .bgb-premium-quote input::placeholder {
          color: #594c42;
          opacity: 1;
        }

        .bgb-premium-quote .bgb-quote-field input:focus,
        .bgb-premium-quote .bgb-quote-field select:focus {
          border-color: #cc900d;
          box-shadow: 0 0 0 3px rgba(204,144,13,.12);
        }

        .bgb-premium-quote .bgb-quote-field select {
          appearance: none;
          -webkit-appearance: none;
          padding-right: 36px;
          cursor: pointer;
        }

        .bgb-quote-field .bgb-select-arrow {
          left: auto;
          right: 14px;
          width: 19px;
          height: 19px;
        }

        .bgb-premium-quote .hero-form button[type="submit"] {
          width: 100%;
          min-height: 60px;
          margin: 8px 0 0;
          padding: 14px 12px;
          border: 1px solid #e4a018;
          border-radius: 16px;
          background: linear-gradient(180deg,#f5b626,#d38d08);
          color: #241004;
          font-size: 21px;
          font-weight: 700;
          line-height: 1.3;
          cursor: pointer;
          box-shadow: none;
          transition: background .2s;
        }

        .bgb-premium-quote .hero-form button[type="submit"]:hover {
          background: linear-gradient(180deg,#ffc94c,#c78305);
        }

        .bgb-premium-quote .form-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin: 8px 0 0;
          padding: 0;
          color: #59483b;
          font-size: 13px;
          line-height: 1.5;
          text-align: center;
        }

        .bgb-premium-quote .form-note svg {
          color: #a67223;
          flex-shrink: 0;
        }

        @media(max-width:767px) {
          .hero-form-card.bgb-premium-quote {
            max-width: 100%;
            padding: 24px 18px;
            border-radius: 20px;
          }

          .bgb-premium-quote .hf-head h2 {
            font-size: 30px;
          }

          .bgb-premium-quote .hf-head p {
            font-size: 14px;
          }

          .bgb-premium-quote .bgb-quote-field input,
          .bgb-premium-quote .bgb-quote-field select {
            font-size: 16px;
            height: 54px;
          }

          .bgb-premium-quote .hero-form button[type="submit"] {
            font-size: 19px;
            min-height: 54px;
          }
        }
      ` }),
        /* @__PURE__ */ jsxs("div", { className: "hf-head", children: [
          /* @__PURE__ */ jsx("h2", { children: "Get a Free Quote" }),
          /* @__PURE__ */ jsx("p", { children: "Tell us what you're selling — we'll call you back with today's rate." })
        ] }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            className: "hero-form",
            id: "hero-form",
            onSubmit,
            children: [
              /* @__PURE__ */ jsxs("label", { className: "bgb-quote-field", children: [
                /* @__PURE__ */ jsxs(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.7",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsx("circle", { cx: "12", cy: "7", r: "4" }),
                      /* @__PURE__ */ jsx("path", { d: "M3 22v-2a9 9 0 0 1 18 0v2" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "text",
                    name: "name",
                    placeholder: "Your Full Name",
                    "aria-label": "Your Full Name",
                    autoComplete: "name",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { className: "bgb-quote-field", children: [
                /* @__PURE__ */ jsx(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.7",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsx("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72l.5 3a2 2 0 0 1-.57 1.76L8.7 10.8a16 16 0 0 0 5.5 5.5l1.32-1.3a2 2 0 0 1 1.76-.57l3 .5A2 2 0 0 1 22 16.92Z" })
                  }
                ),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "tel",
                    name: "phone",
                    placeholder: "Mobile Number",
                    "aria-label": "Mobile Number",
                    autoComplete: "tel-national",
                    inputMode: "numeric",
                    required: true,
                    pattern: "[0-9]{10}",
                    maxLength: "10"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { className: "bgb-quote-field", children: [
                /* @__PURE__ */ jsxs(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.7",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsx("path", { d: "M3 8l4-5h10l4 5-9 13z" }),
                      /* @__PURE__ */ jsx("path", { d: "M3 8h18M7 3l5 18 5-18" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "select",
                  {
                    name: "item",
                    "aria-label": "What do you want to sell?",
                    required: true,
                    defaultValue: "",
                    children: [
                      /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "What do you want to sell?" }),
                      opts.map((o) => /* @__PURE__ */ jsx("option", { value: o, children: o }, o))
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "svg",
                  {
                    className: "bgb-select-arrow",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  className: "btn-gold",
                  children: "Get Free Quote"
                }
              ),
              /* @__PURE__ */ jsxs("p", { className: "form-note", id: "hero-form-status", children: [
                !status && /* @__PURE__ */ jsxs(
                  "svg",
                  {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsx("rect", { x: "5", y: "10", width: "14", height: "11", rx: "2" }),
                      /* @__PURE__ */ jsx("path", { d: "M8 10V7a4 4 0 0 1 8 0v3" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  EnquiryStatus,
                  {
                    status,
                    defaultText: "No spam — we'll only call about your enquiry."
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Crumbs({ items }) {
  return /* @__PURE__ */ jsx("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: items.map(([n, u], i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
    i > 0 ? " › " : "",
    u !== null && u !== void 0 && i < items.length - 1 ? /* @__PURE__ */ jsx("a", { href: "/" + u, children: n }) : /* @__PURE__ */ jsx("span", { children: n })
  ] }, i)) });
}
function FaqBlock({ faqs, prefix = "fa" }) {
  return /* @__PURE__ */ jsx("div", { className: "faq-grid", children: faqs.map(([q, a], i) => {
    const id = `${prefix}-${i}`;
    return /* @__PURE__ */ jsxs("div", { className: "faq-item", children: [
      /* @__PURE__ */ jsxs("button", { className: "faq-q", "aria-expanded": "false", "aria-controls": id, children: [
        q,
        /* @__PURE__ */ jsx("span", { children: "⌄" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "faq-a", id, children: /* @__PURE__ */ jsx("p", { dangerouslySetInnerHTML: { __html: a } }) })
    ] }, i);
  }) });
}
function TrustStrip() {
  const items = [
    ["German", "Karat Meter Testing"],
    ["100%", "Transparent Process"],
    ["Instant", "Cash / Cheque / Transfer"],
    ["Free", "Testing & Valuation"],
    ["7 Days", "Open All Week"],
    ["Zero", "Damage Testing"],
    ["1 Branch", "South Extension, Delhi"],
    ["No", "Obligation to Sell"]
  ];
  const doubled = [...items, ...items];
  return /* @__PURE__ */ jsx("div", { className: "trust-strip", "aria-hidden": "true", children: /* @__PURE__ */ jsx("div", { className: "trust-track", "data-doubled": "true", children: doubled.map(([a, b], i) => /* @__PURE__ */ jsx("div", { className: "trust-item", children: /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("div", { className: "ti-num", children: a }),
    /* @__PURE__ */ jsx("div", { className: "ti-lbl", children: b })
  ] }) }, i)) }) });
}
function TrustChips() {
  const items = [
    ["👨‍💼", "Certified & Trained Staff", "Evaluations by experienced, trained professionals."],
    ["🔬", "Advanced Testing Technology", "German Karat Meter — non-destructive, accurate purity testing."],
    ["🛡️", "Transparent Process", "Testing to pricing, explained clearly before you decide."],
    ["⚡", "Instant Payments", "Cash, cheque or bank transfer — paid once you accept our offer."]
  ];
  return /* @__PURE__ */ jsx("div", { className: "features-scroll", children: /* @__PURE__ */ jsx("div", { className: "features-grid", children: items.map(([icon, t, s], i) => /* @__PURE__ */ jsxs("div", { className: "feat-card", style: { width: "230px", textAlign: "left" }, children: [
    /* @__PURE__ */ jsx("div", { className: "feat-icon", children: icon }),
    /* @__PURE__ */ jsx("div", { className: "feat-title", children: t }),
    /* @__PURE__ */ jsx("div", { className: "feat-sub", children: s })
  ] }, i)) }) });
}
function WhyUs() {
  const feats = [
    ["🏆", "Trusted Delhi Buyer", "Fixed branch in South Extension"],
    ["🔬", "German Karat Meter", "Purity shown live on screen"],
    ["🛡️", "Zero Damage", "No acid, no scratching, no melting"],
    ["💳", "Instant Payment", "Cash / Cheque / Bank Transfer"],
    ["🧾", "Proper Invoice", "Every sale documented"],
    ["⚖️", "Weighed in Front of You", "Certified scale at the counter"],
    ["👨‍💼", "Trained Staff", "Experienced evaluators"],
    ["🆓", "Free Valuation", "No obligation to sell"],
    ["📅", "7 Days Open", HOURS_D],
    ["🔒", "Safe & Secure", "Established high-street branch"]
  ];
  return /* @__PURE__ */ jsx("div", { className: "features-scroll", children: /* @__PURE__ */ jsx("div", { className: "features-grid", children: feats.map(([icon, t, s], i) => /* @__PURE__ */ jsxs("div", { className: "feat-card", children: [
    /* @__PURE__ */ jsx("div", { className: "feat-icon", children: icon }),
    /* @__PURE__ */ jsx("div", { className: "feat-title", children: t }),
    /* @__PURE__ */ jsx("div", { className: "feat-sub", children: s })
  ] }, i)) }) });
}
function ProcessSteps() {
  const steps = [
    ["Visit Our Branch", "Bring your gold, silver or diamond items and one valid photo ID to our South Extension branch — 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. No appointment needed."],
    ["Get Your Gold Evaluated", "We test purity on the German Karat Meter in front of you, weigh the item at the counter, and give you a fair, transparent price at the day's market rate — the full calculation explained."],
    ["Receive Instant Payment", "Accept our offer and get paid in the same visit via cash, cheque or bank transfer, with a proper receipt. If you don't accept, you take your items back — free, no obligation."]
  ];
  return /* @__PURE__ */ jsx("div", { className: "process-steps", children: steps.map(([t, d], i) => /* @__PURE__ */ jsxs("div", { className: "p-step", children: [
    /* @__PURE__ */ jsx("div", { className: "p-num", children: i + 1 }),
    /* @__PURE__ */ jsx("h3", { children: t }),
    /* @__PURE__ */ jsx("p", { children: d })
  ] }, i)) });
}
function AreasSection({ title = "Areas We Serve — One Branch in South Extension", desc = null } = {}) {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Areas We Serve" }),
    /* @__PURE__ */ jsx("h2", { className: "sec-title", children: title }),
    /* @__PURE__ */ jsx("p", { className: "sec-desc", children: desc || /* @__PURE__ */ jsxs(Fragment, { children: [
      "We have ",
      /* @__PURE__ */ jsx("strong", { children: "one branch" }),
      " — in South Extension. Customers travel to us from these areas for German Karat Meter testing, a transparent valuation and instant payment."
    ] }) }),
    AREAS.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { icon: "📍", title: "Areas coming soon", text: "Call us to check how to reach our South Extension branch." }) : /* @__PURE__ */ jsx("div", { className: "buy-cards", children: AREAS.map(([u, n]) => /* @__PURE__ */ jsxs("div", { className: "buy-card", children: [
      /* @__PURE__ */ jsx("div", { className: "buy-card-icon", children: "📍" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h3", { children: [
          "Gold Buyer for ",
          n
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Customers from ",
          n,
          " visit our single South Extension branch — free purity testing and instant payment."
        ] }),
        /* @__PURE__ */ jsx("a", { href: "/" + u, children: "View details →" })
      ] })
    ] }, u)) })
  ] }) });
}
const SERVICE_CARDS = [
  ["sell-gold", "🥇", "Cash Against Gold", "Sell gold jewellery — with or without hallmark or bill, old, new or broken — valued at the day's market rate."],
  ["sell-silver", "🥈", "Cash For Silver", "Silver jewellery, utensils, articles and coins weighed in front of you and valued transparently."],
  ["sell-diamonds", "💎", "Cash For Diamond", "Diamond rings, solitaires and set jewellery evaluated carefully by trained staff."],
  ["sell-coins", "🪙", "Gold & Silver Coins", "Gold and silver coins — investment, temple and commemorative — valued by weight, purity and the day's rate."],
  ["release-pledged-gold", "🔓", "Release Pledged Gold", "Gold pledged against a loan? We help you settle, release it and keep the difference."],
  ["gold-rate-today", "📈", "Gold Rate Today", "How today's rate is set — and how your payout is calculated from it. Call for today's live rate."]
];
function ServicesSection() {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "What We Buy" }),
    /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Sell Gold, Silver, Diamonds & Coins" }),
    /* @__PURE__ */ jsx("div", { className: "buy-cards", children: SERVICE_CARDS.map(([u, icon, t, d]) => /* @__PURE__ */ jsxs("div", { className: "buy-card", children: [
      /* @__PURE__ */ jsx("div", { className: "buy-card-icon", children: icon }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { children: t }),
        /* @__PURE__ */ jsx("p", { children: d }),
        /* @__PURE__ */ jsx("a", { href: "/" + u, children: "View details →" })
      ] })
    ] }, u)) })
  ] }) });
}
function ServiceHero({ h1, intro, bullets, formOptions, sellGold = false }) {
  if (sellGold) {
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("style", { children: `
          .bgb-sg-hero {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            background: #390709;
            color: #fff9ef;
          }

          .bgb-sg-hero::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background-image:
              linear-gradient(90deg,
                #390709 0%,
                rgba(57,7,9,.97) 24%,
                rgba(57,7,9,.65) 40%,
                rgba(57,7,9,.06) 64%,
                rgba(57,7,9,.35) 100%),
              none;
            background-size: cover, auto 115%;
            background-position: center, right center;
            background-repeat: no-repeat;
          }

          .bgb-sg-inner {
            max-width: 1600px;
            margin: auto;
            padding: 65px 4%;
            min-height: 650px;
            display: grid;
            grid-template-columns: minmax(0,1.3fr) minmax(0,.85fr);
            gap: clamp(35px,19vw,290px);
            align-items: center;
            box-sizing: border-box;
          }

          .bgb-sg-location {
            color: #fff1dd;
            font-size: 15px;
            letter-spacing: 2px;
            text-transform: uppercase;
            padding-bottom: 12px;
            border-bottom: 1px solid #b78337;
            margin-bottom: 25px;
          }

          .bgb-sg-tag {
            color: #ffd36a;
            font-size: clamp(15px,1.5vw,23px);
            font-weight: 700;
            margin-bottom: 16px;
          }

          .bgb-sg-hero h1 {
            color: #fffaf1;
            font-family: Georgia, serif;
            font-size: clamp(40px,4.5vw,74px);
            line-height: 1.05;
            font-weight: 700;
            margin: 0 0 20px;
          }

          .bgb-sg-gold {
            color: #ffca53;
          }

          .bgb-sg-slogan {
            font-size: clamp(22px,2.5vw,38px);
            font-weight: 700;
            font-style: italic;
            color: #ffce61;
            margin-bottom: 18px;
          }

          .bgb-sg-description {
            color: #fff8ee;
            font-size: clamp(16px,1.3vw,20px);
            line-height: 1.6;
            margin: 0 0 28px;
          }

          .bgb-sg-features {
            display: grid;
            grid-template-columns: repeat(3,1fr);
            margin: 25px 0 34px;
          }

          .bgb-sg-feature {
            text-align: center;
            padding: 5px 12px;
            border-right: 1px solid #94622f;
            color: #fff;
            font-size: 15px;
            line-height: 1.4;
            font-weight: 600;
          }

          .bgb-sg-feature:last-child {
            border-right: 0;
          }

          .bgb-sg-feature svg {
            display: block;
            margin: 0 auto 10px;
            color: #ffd05a;
          }

          .bgb-sg-buttons {
            display: flex;
            gap: 14px;
            flex-wrap: wrap;
          }

          .bgb-sg-buttons a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 16px 22px;
            border-radius: 12px;
            font-size: 15px;
            font-weight: 700;
            text-decoration: none;
            transition: transform .2s ease;
          }

          .bgb-sg-buttons a:hover {
            transform: translateY(-2px);
          }

          .bgb-sg-call {
            background: linear-gradient(135deg,#ffd36c,#dfa01a);
            color: #260b05;
            border: 1px solid #ffcf60;
          }

          .bgb-sg-whatsapp {
            background: #123918;
            color: #ffffff;
            border: 2px solid #76d84c;
          }

          .bgb-sg-form {
            width: 100%;
            max-width: none;
            min-width: 0;
            display: block;
            box-sizing: border-box;
            background: #fff3df;
            border: 3px solid #eeb435;
            border-radius: 22px;
            padding: 4px;
            color: #36100b;
            box-shadow: 0 15px 45px rgba(0,0,0,.3);
          }

          .bgb-sg-form > * {
            width: 100%;
            max-width: none;
            margin: 0;
            box-sizing: border-box;
          }

          .bgb-sg-trust {
            background: #fbefdc;
            padding: 30px 4%;
          }

          .bgb-sg-trust-grid {
            display: grid;
            grid-template-columns: repeat(4,1fr);
            max-width: 1550px;
            margin: auto;
          }

          .bgb-sg-trust-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 10px 20px;
            border-right: 1px solid #ddc6a0;
            color: #37160c;
          }

          .bgb-sg-trust-item:last-child {
            border-right: 0;
          }

          .bgb-sg-trust-item svg {
            color: #b87c0e;
            flex-shrink: 0;
          }

          .bgb-sg-trust-item strong {
            display: block;
            font-size: 17px;
            margin-bottom: 4px;
          }

          .bgb-sg-trust-item small {
            font-size: 13px;
            line-height: 1.5;
          }

          @media(max-width:1100px) {
            .bgb-sg-inner {
              gap: 45px;
            }

            .bgb-sg-trust-grid {
              grid-template-columns: repeat(2,1fr);
              gap: 15px 0;
            }

            .bgb-sg-trust-item:nth-child(2) {
              border-right: 0;
            }
          }

          @media(max-width:767px) {
            .bgb-sg-inner {
              grid-template-columns: 1fr;
              padding: 35px 20px;
              gap: 30px;
              min-height: auto;
            }

            .bgb-sg-hero::before {
              background-image:
                linear-gradient(rgba(57,7,9,.87),rgba(57,7,9,.72)),
                none;
              background-size: cover;
              background-position: center;
            }

            .bgb-sg-location {
              font-size: 11px;
              letter-spacing: 1.5px;
            }

            .bgb-sg-hero h1 {
              font-size: clamp(34px,9vw,48px);
            }

            .bgb-sg-feature {
              font-size: 12px;
              padding: 5px;
            }

            .bgb-sg-buttons a {
              flex: 1 1 auto;
              font-size: 13px;
              padding: 13px 12px;
            }

            .bgb-sg-trust {
              padding: 20px 12px;
            }

            .bgb-sg-trust-item {
              padding: 10px;
              gap: 8px;
              align-items: flex-start;
            }

            .bgb-sg-trust-item svg {
              width: 28px;
              height: 28px;
            }

            .bgb-sg-trust-item strong {
              font-size: 12px;
            }

            .bgb-sg-trust-item small {
              font-size: 11px;
            }
          }
        ` }),
      /* @__PURE__ */ jsx("style", { children: `
.bgb-sg-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #390709;
}

.bgb-sg-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  background-image:
    linear-gradient(
      90deg,
      rgba(57,7,9,.96) 0%,
      rgba(57,7,9,.85) 25%,
      rgba(57,7,9,.42) 40%,
      rgba(57,7,9,0) 58%,
      rgba(57,7,9,.08) 100%
    ),
    url("/images/sell-gold-jewellery-bg.webp");

  background-size: cover, cover;
  background-position: center, center 52%;
  background-repeat: no-repeat;
}

.bgb-sg-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: none;
  min-height: 700px;
  padding: 60px 4%;
  display: grid;
  grid-template-columns: minmax(0,42%) minmax(0,28%);
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  box-sizing: border-box;
}

.bgb-sg-hero h1 {
  font-size: clamp(38px,4.6vw,72px);
  line-height: 1.05;
}

.bgb-sg-form {
  position: relative;
  z-index: 2;
  width: 100%;
  background: #fff3df;
  border: 3px solid #eeb435;
  border-radius: 24px;
}

.bgb-sg-buttons {
  position: relative;
  z-index: 2;
}

.bgb-sg-buttons a {
  cursor: pointer;
  pointer-events: auto;
}

.bgb-sg-trust {
  background: #fbefdc;
}

@media(max-width:1100px) {
  .bgb-sg-inner {
    grid-template-columns: minmax(0,52%) minmax(0,36%);
    min-height: 620px;
  }
}

@media(max-width:767px) {
  .bgb-sg-inner {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 35px 20px;
    gap: 30px;
  }

  .bgb-sg-hero::before {
    background-image:
      linear-gradient(
        rgba(57,7,9,.78),
        rgba(57,7,9,.65)
      ),
      url("/images/sell-gold-jewellery-bg.webp");

    background-size: cover;
    background-position: center;
  }

  .bgb-sg-hero h1 {
    font-size: 38px;
  }

  .bgb-sg-form {
    max-width: 100%;
  }
}
` }),
      /* @__PURE__ */ jsx("section", { className: "bgb-sg-hero", id: "hero", children: /* @__PURE__ */ jsxs("div", { className: "bgb-sg-inner", children: [
        /* @__PURE__ */ jsxs("div", { className: "bgb-sg-content", children: [
          /* @__PURE__ */ jsx("div", { className: "bgb-sg-location", children: "📍 South Extension, New Delhi" }),
          /* @__PURE__ */ jsx("div", { className: "bgb-sg-tag", children: "SELL YOUR GOLD WITH CONFIDENCE" }),
          /* @__PURE__ */ jsxs("h1", { children: [
            "Cash Against ",
            /* @__PURE__ */ jsx("span", { className: "bgb-sg-gold", children: "Gold" }),
            /* @__PURE__ */ jsx("br", {}),
            "in Delhi"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "bgb-sg-slogan", children: "Your Gold. Its True Value." }),
          /* @__PURE__ */ jsx("p", { className: "bgb-sg-description", children: "Turn your old, unused or broken gold jewellery into money with free purity testing, transparent valuation and instant payment options at our South Extension branch." }),
          /* @__PURE__ */ jsx("div", { className: "bgb-sg-features", children: [
            ["M8 3H5a2 2 0 0 0-2 2v3 M16 3h3a2 2 0 0 1 2 2v3 M21 16v3a2 2 0 0 1-2 2h-3 M8 21H5a2 2 0 0 1-2-2v-3 M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0", "German Karat Meter Testing"],
            ["M12 3v18 M4 21h16 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z", "Transparent Valuation"],
            ["M13 2L3 14h8l-1 8 11-13h-8z", "Instant Payment"]
          ].map(([path, label], i) => /* @__PURE__ */ jsxs("div", { className: "bgb-sg-feature", children: [
            /* @__PURE__ */ jsx(
              "svg",
              {
                width: "42",
                height: "42",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsx("path", { d: path })
              }
            ),
            label
          ] }, i)) }),
          /* @__PURE__ */ jsxs("div", { className: "bgb-sg-buttons", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                className: "bgb-sg-call",
                href: `tel:${PHONE}`,
                children: [
                  "☎   Call Now: ",
                  PHONE_D
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                className: "bgb-sg-whatsapp",
                href: WA,
                target: "_blank",
                rel: "noopener noreferrer",
                style: { gap: "10px", fontSize: "18px" },
                children: [
                  /* @__PURE__ */ jsxs(
                    "svg",
                    {
                      width: "28",
                      height: "28",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "#86e568",
                      strokeWidth: "1.9",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      "aria-hidden": "true",
                      children: [
                        /* @__PURE__ */ jsx("path", { d: "M21 11.5a9 9 0 0 1-13.4 7.9L3 21l1.6-4.6A9 9 0 1 1 21 11.5Z" }),
                        /* @__PURE__ */ jsx("path", { d: "M8 7c-1 0-2 1-1.5 3 1 4 4.5 6.5 7 6.5 1.5 0 2.5-1 2.5-2l-3-1.5-1 1c-2-1-3-2-4-4l1-1Z" })
                      ]
                    }
                  ),
                  "WhatsApp Us"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hero-right bgb-sg-form", children: /* @__PURE__ */ jsx(HeroForm, { options: formOptions }) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "bgb-sg-trust", children: /* @__PURE__ */ jsx("div", { className: "bgb-sg-trust-grid", children: [
        [
          "M12 2l9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6z M8 12l3 3 5-6",
          "Free Purity Testing",
          "On German Karat Meter"
        ],
        [
          "M12 3v18 M4 21h16 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z",
          "Fair & Transparent Pricing",
          "Based on today's market rate"
        ],
        [
          "M3 6h16a2 2 0 0 1 2 2v12H3a2 2 0 0 1-2-2V6l15-4v4 M21 10h-6v6h6 M17 13h1",
          "Instant Payment",
          "Cash, Cheque or Bank Transfer"
        ],
        [
          "M2 10l5-5 5 3 5-3 5 5-5 7-5 3-5-3z M8 12l4-4 M12 14l4 4",
          "No Obligation to Sell",
          "Get a free valuation first"
        ]
      ].map(([path, title, sub], i) => /* @__PURE__ */ jsxs("div", { className: "bgb-sg-trust-item", children: [
        /* @__PURE__ */ jsx(
          "svg",
          {
            width: "43",
            height: "43",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsx("path", { d: path })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: title }),
          /* @__PURE__ */ jsx("small", { children: sub })
        ] })
      ] }, i)) }) })
    ] });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "hero", id: "hero", children: /* @__PURE__ */ jsxs("div", { className: "hero-inner", children: [
      /* @__PURE__ */ jsxs("div", { className: "hero-left", children: [
        /* @__PURE__ */ jsx("div", { className: "hero-tag", children: "📍 South Extension, New Delhi" }),
        /* @__PURE__ */ jsx(
          "h1",
          {
            className: "hero-title",
            style: { fontSize: "42px", lineHeight: "1.15" },
            children: h1
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "hero-subtitle", children: intro }),
        /* @__PURE__ */ jsx("ul", { className: "hero-bullets", children: bullets.slice(0, 3).map((b, i) => /* @__PURE__ */ jsx("li", { children: b }, i)) }),
        /* @__PURE__ */ jsxs("div", { className: "hero-btns", children: [
          /* @__PURE__ */ jsxs("a", { className: "btn-gold", href: `tel:${PHONE}`, children: [
            "📞 Call ",
            PHONE_D
          ] }),
          /* @__PURE__ */ jsx(
            "a",
            {
              className: "btn-outline",
              href: WA,
              target: "_blank",
              rel: "noreferrer",
              children: "💬 WhatsApp Us"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hero-right", children: /* @__PURE__ */ jsx(HeroForm, { options: formOptions }) })
    ] }) }),
    /* @__PURE__ */ jsx(TrustStrip, {})
  ] });
}
const PURITIES = [["14K", 58.3], ["18K", 75], ["20K", 83.3], ["22K", 91.6], ["24K", 99.9]];
const inr = (n) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function GoldCalculator() {
  const [gross, setGross] = useState("");
  const [nonGold, setNonGold] = useState("");
  const [karat, setKarat] = useState("22K");
  const [custom, setCustom] = useState("");
  const [rate, setRate] = useState("");
  const [deduct, setDeduct] = useState("");
  const [, setTried] = useState(false);
  const g = parseFloat(gross) || 0;
  const ng = parseFloat(nonGold) || 0;
  const r = parseFloat(rate) || 0;
  const d = parseFloat(deduct) || 0;
  const purity = custom !== "" && !isNaN(parseFloat(custom)) ? Math.min(100, Math.max(0, parseFloat(custom))) : (PURITIES.find(([k]) => k === karat) || PURITIES[3])[1];
  const net = Math.max(0, g - ng);
  const valid = g > 0 && r > 0;
  const metalValue = net * (purity / 100) * r;
  const netValue = Math.max(0, metalValue - d);
  const dash = "—";
  return /* @__PURE__ */ jsxs("div", { className: "calc-wrap", children: [
    /* @__PURE__ */ jsxs("div", { className: "calc-card", children: [
      /* @__PURE__ */ jsx("h3", { children: "Enter Your Jewellery Details" }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-gross", children: "Gross jewellery weight (grams)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-gross",
            type: "number",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "e.g. 20",
            value: gross,
            onChange: (e) => setGross(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-nongold", children: "Non-gold component weight — stones, enamel etc. (grams)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-nongold",
            type: "number",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "e.g. 1.5",
            value: nonGold,
            onChange: (e) => setNonGold(e.target.value)
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "hint", children: "Stones, enamel and other non-gold parts are not paid as gold; set diamonds are valued separately at the counter." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { children: "Gold purity" }),
        /* @__PURE__ */ jsx("div", { className: "purity-btns", role: "group", "aria-label": "Gold purity", children: PURITIES.map(([k]) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: karat === k && custom === "" ? "active" : "",
            onClick: () => {
              setKarat(k);
              setCustom("");
            },
            children: k
          },
          k
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-custom", children: "Custom purity % (optional — overrides buttons above)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-custom",
            type: "number",
            min: "0",
            max: "100",
            step: "0.1",
            inputMode: "decimal",
            placeholder: "e.g. 87.5",
            value: custom,
            onChange: (e) => setCustom(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-rate", children: "Pure-gold (24K) buying rate per gram (₹) — enter today's rate" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-rate",
            type: "number",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "Ask us for today's buying rate",
            value: rate,
            onChange: (e) => setRate(e.target.value)
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "hint", children: "Rates change daily — call or WhatsApp us for today's buying rate, then type it here." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-deduct", children: "Disclosed deductions, if any (₹, optional)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-deduct",
            type: "number",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "0",
            value: deduct,
            onChange: (e) => setDeduct(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "btn-gold", style: { width: "100%" }, onClick: () => setTried(true), children: "Calculate Estimate" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "calc-card", "aria-live": "polite", children: [
      /* @__PURE__ */ jsx("h3", { children: "Your Estimate Breakdown" }),
      /* @__PURE__ */ jsxs("div", { className: "bd-row", children: [
        /* @__PURE__ */ jsx("span", { children: "Net metal weight" }),
        /* @__PURE__ */ jsx("span", { children: valid ? net.toFixed(2) + " g" : dash })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bd-row", children: [
        /* @__PURE__ */ jsx("span", { children: "Purity applied" }),
        /* @__PURE__ */ jsx("span", { children: valid ? purity.toFixed(1) + "%" : dash })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bd-row", children: [
        /* @__PURE__ */ jsx("span", { children: "Estimated metal value" }),
        /* @__PURE__ */ jsx("span", { children: valid ? inr(metalValue) : dash })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bd-row", children: [
        /* @__PURE__ */ jsx("span", { children: "Less: deductions" }),
        /* @__PURE__ */ jsx("span", { children: valid ? inr(d) : dash })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bd-total", children: [
        /* @__PURE__ */ jsx("span", { children: "Estimated net value" }),
        /* @__PURE__ */ jsx("span", { children: valid ? inr(netValue) : dash })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "calc-disclaimer", children: "This is an indicative estimate only. The final offer depends on professional purity testing, actual weight, applicable buying rate and disclosed deductions." }),
      /* @__PURE__ */ jsx("a", { className: "btn-maroon", href: "#enquire", children: "Get an Accurate Gold Valuation" })
    ] })
  ] });
}
function ValuationForm() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => {
    const parts = [f.item.value];
    if (f.weight && f.weight.value) parts.push("Approx weight: " + f.weight.value + " g");
    if (f.contactMethod) parts.push("Preferred contact: " + f.contactMethod.value);
    if (f.message && f.message.value.trim()) parts.push("Message: " + f.message.value.trim());
    return parts.join(" | ");
  }, setStatus);
  return /* @__PURE__ */ jsxs("div", { className: "hero-form-card", id: "valuation-form-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "hf-head", children: [
      /* @__PURE__ */ jsx("h2", { children: "Request a Free Valuation" }),
      /* @__PURE__ */ jsx("p", { children: "Tell us what you're selling — we'll call you back with today's rate." })
    ] }),
    /* @__PURE__ */ jsxs("form", { className: "hero-form", id: "valuation-form", onSubmit, children: [
      /* @__PURE__ */ jsxs("div", { className: "form-2col", children: [
        /* @__PURE__ */ jsxs("label", { className: "vf-label", children: [
          "Full name *",
          /* @__PURE__ */ jsx("input", { type: "text", name: "name", placeholder: "Your full name", required: true })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "vf-label", children: [
          "Mobile number (10-digit) *",
          /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", placeholder: "10-digit mobile number", required: true, pattern: "[0-9]{10}", maxLength: "10" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "form-2col", children: [
        /* @__PURE__ */ jsxs("label", { className: "vf-label", children: [
          "Item type *",
          /* @__PURE__ */ jsxs("select", { name: "item", required: true, defaultValue: "", children: [
            /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select item type" }),
            /* @__PURE__ */ jsx("option", { children: "Gold Jewellery" }),
            /* @__PURE__ */ jsx("option", { children: "Silver Items" }),
            /* @__PURE__ */ jsx("option", { children: "Diamond Jewellery" }),
            /* @__PURE__ */ jsx("option", { children: "Gold / Silver Coins" }),
            /* @__PURE__ */ jsx("option", { children: "Pledged Gold Release" }),
            /* @__PURE__ */ jsx("option", { children: "Other" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "vf-label", children: [
          "Approx weight (grams, optional)",
          /* @__PURE__ */ jsx("input", { type: "number", name: "weight", min: "0", step: "0.01", inputMode: "decimal", placeholder: "e.g. 20" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "vf-label", children: [
        "Preferred contact method *",
        /* @__PURE__ */ jsxs("select", { name: "contactMethod", defaultValue: "Phone Call", required: true, children: [
          /* @__PURE__ */ jsx("option", { children: "Phone Call" }),
          /* @__PURE__ */ jsx("option", { children: "WhatsApp" }),
          /* @__PURE__ */ jsx("option", { children: "Email" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "vf-label", children: [
        "Message (optional)",
        /* @__PURE__ */ jsx("textarea", { name: "message", placeholder: "Anything we should know?", rows: "3" })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "consent-row", children: [
        /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
        /* @__PURE__ */ jsx("span", { children: "I agree to be contacted by Bharat Gold Buyer about my enquiry by phone, WhatsApp or email. *" })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold", style: { width: "100%" }, children: "Request Free Valuation" }),
      /* @__PURE__ */ jsx("p", { className: "form-note", id: "valuation-form-status", children: /* @__PURE__ */ jsx(EnquiryStatus, { status, defaultText: "No spam — we'll only contact you about your enquiry." }) })
    ] })
  ] });
}
function QuoteFormCard({ idSuffix = "" }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => f.item.value, setStatus);
  return /* @__PURE__ */ jsxs("div", { className: "banner-quote-card", children: [
    /* @__PURE__ */ jsx("h2", { children: "Get a Free Quote" }),
    /* @__PURE__ */ jsxs("form", { onSubmit, id: `banner-quote-form${idSuffix}`, children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Full Name",
        /* @__PURE__ */ jsx("input", { type: "text", name: "name", placeholder: "Enter your full name", autoComplete: "name", required: true })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Mobile Number",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "tel",
            name: "phone",
            placeholder: "Enter your mobile number",
            autoComplete: "tel-national",
            inputMode: "numeric",
            pattern: "[0-9]{10}",
            maxLength: "10",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Select Service",
        /* @__PURE__ */ jsxs("select", { name: "item", required: true, defaultValue: "", children: [
          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select a service" }),
          /* @__PURE__ */ jsx("option", { children: "Gold Jewellery" }),
          /* @__PURE__ */ jsx("option", { children: "Silver Items" }),
          /* @__PURE__ */ jsx("option", { children: "Diamond Jewellery" }),
          /* @__PURE__ */ jsx("option", { children: "Gold / Silver Coins" }),
          /* @__PURE__ */ jsx("option", { children: "Pledged Gold Release" }),
          /* @__PURE__ */ jsx("option", { children: "Other" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", children: "Get Free Quote" }),
      /* @__PURE__ */ jsx("p", { className: "banner-quote-note", children: /* @__PURE__ */ jsx(EnquiryStatus, { status, defaultText: "No spam — we'll only call about your enquiry." }) })
    ] })
  ] });
}
function HomeBanner() {
  return /* @__PURE__ */ jsxs("section", { className: "coded-hero", id: "hero", children: [
    /* @__PURE__ */ jsxs("div", { className: "coded-hero-main", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          className: "coded-hero-photo",
          src: "/images/coded-hero-jewellery.webp",
          width: "475",
          height: "812",
          fetchpriority: "high",
          alt: "Gold necklace, bangles, silver items and diamond jewellery on maroon velvet"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "coded-hero-shade", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("div", { className: "coded-wrap coded-hero-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "coded-hero-copy", children: [
          /* @__PURE__ */ jsxs("h1", { children: [
            "Cash Against ",
            /* @__PURE__ */ jsx("em", { children: "Gold, Silver & Diamonds" }),
            " in Delhi"
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Sell your old jewellery, unwanted ornaments and precious metals with professional purity testing, transparent valuation and instant payment options." }),
          /* @__PURE__ */ jsxs("div", { className: "coded-hero-actions", children: [
            /* @__PURE__ */ jsx("a", { className: "coded-btn", href: "#enquire", children: "Get Free Valuation" }),
            /* @__PURE__ */ jsx("a", { className: "coded-btn coded-hero-wa", href: WA, target: "_blank", rel: "noreferrer", children: "WhatsApp Us" })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "coded-hero-call", children: [
            "Call Now: ",
            /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "coded-hero-form", children: /* @__PURE__ */ jsx(QuoteFormCard, {}) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "coded-hero-strip", children: /* @__PURE__ */ jsxs("div", { className: "coded-wrap coded-hero-strip-grid", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "🛡" }),
        "Free Purity Testing"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "⚖" }),
        "Transparent Valuation"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "⚡" }),
        "Instant Payment Options"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "📅" }),
        "Open All 7 Days"
      ] })
    ] }) })
  ] });
}
function BannerCalculator() {
  const [weight, setWeight] = useState("");
  const [karat, setKarat] = useState("");
  const [rate, setRate] = useState("");
  const [result, setResult] = useState(null);
  const calculate = (e) => {
    e.preventDefault();
    const w = parseFloat(weight) || 0;
    const k = parseFloat(karat) || 0;
    const r = parseFloat(rate) || 0;
    setResult(w > 0 && k > 0 && r > 0 ? w * (k / 24) * r : 0);
  };
  return /* @__PURE__ */ jsxs("div", { className: "banner-calc-card", children: [
    /* @__PURE__ */ jsx("h3", { children: "Gold Value Calculator" }),
    /* @__PURE__ */ jsx("p", { className: "banner-calc-sub", children: "Estimate your gold's metal value" }),
    /* @__PURE__ */ jsxs("form", { onSubmit: calculate, children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Net Gold Weight (grams)",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "number",
            name: "weight",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "Enter weight",
            value: weight,
            onChange: (e) => setWeight(e.target.value),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Gold Purity",
        /* @__PURE__ */ jsxs("select", { name: "karat", value: karat, onChange: (e) => setKarat(e.target.value), required: true, children: [
          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select karat" }),
          /* @__PURE__ */ jsx("option", { value: "24", children: "24K" }),
          /* @__PURE__ */ jsx("option", { value: "22", children: "22K" }),
          /* @__PURE__ */ jsx("option", { value: "20", children: "20K" }),
          /* @__PURE__ */ jsx("option", { value: "18", children: "18K" }),
          /* @__PURE__ */ jsx("option", { value: "14", children: "14K" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "24K Gold Rate (₹/gram)",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "number",
            name: "rate",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "Enter rate",
            value: rate,
            onChange: (e) => setRate(e.target.value),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", children: "Calculate Estimated Value" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "banner-calc-result", "aria-live": "polite", children: [
      /* @__PURE__ */ jsx("span", { children: "Estimated Gold Value" }),
      /* @__PURE__ */ jsx("strong", { children: result === null ? "—" : "₹" + Math.round(result).toLocaleString("en-IN") })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "banner-calc-note", children: "Indicative estimate only. Final offer depends on professional testing and valuation." })
  ] });
}
const GOLD_TYPES = [
  ["coded-card1", "Old gold jewellery set with necklace and rings", "Old Gold Jewellery", "Necklaces, bangles, rings and chains you no longer wear."],
  ["coded-card2", "Broken gold chain and earring", "Broken & Damaged Gold", "Damaged ornaments can still retain their gold value."],
  ["coded-card3", "Gold coins and gold bars", "Gold Coins & Bars", "Investment gold evaluated for its weight and purity."],
  ["coded-card4", "Inherited antique gold bangles in a box", "Inherited & Antique Gold", "Traditional family jewellery, evaluated with care."],
  ["coded-card5", "Non-hallmarked gold bangle and ring with magnifier", "Non-Hallmarked Gold", "Old gold can be tested even without a hallmark."],
  ["coded-card6", "Gold jewellery without a bill", "Gold Without a Bill", "Evaluation subject to identity and ownership verification."]
];
const STEPS = [
  ["01", "coded-step1", "Customer visiting Bharat Gold Buyer branch", "Visit Our Branch", "Bring your old gold jewellery and valid identification to our South Extension branch."],
  ["02", "coded-step2", "Gold testing and valuation on a certified scale", "Testing & Valuation", "We assess purity and net weight, then explain the offer based on prevailing market rates."],
  ["03", "coded-step3", "Customer receiving payment after selling gold", "Receive Your Payment", "Accept the offer, complete the required verification and receive your payment."]
];
function CashGoldSections() {
  return /* @__PURE__ */ jsxs("div", { className: "coded-sections", children: [
    /* @__PURE__ */ jsx("section", { className: "coded-sec coded-cream", children: /* @__PURE__ */ jsxs("div", { className: "coded-wrap coded-split", children: [
      /* @__PURE__ */ jsx("figure", { className: "coded-photo", children: /* @__PURE__ */ jsx("img", { src: "/images/coded-s1.webp", width: "650", height: "730", loading: "lazy", alt: "Gold expert examining a gold bangle with a loupe" }) }),
      /* @__PURE__ */ jsxs("div", { className: "coded-copy", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Turn Your ",
          /* @__PURE__ */ jsx("em", { children: "Old Gold" }),
          " into Money with Confidence"
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Have gold jewellery you no longer wear? At Bharat Gold Buyer, we help you understand the actual value of your old, unused or broken gold before you decide to sell." }),
        /* @__PURE__ */ jsx("p", { children: "Visit our South Extension branch for professional purity testing and a transparent valuation based on tested purity, net gold weight and prevailing market rates. Accept the offer only if you are satisfied." }),
        /* @__PURE__ */ jsxs("ul", { className: "coded-checks", children: [
          /* @__PURE__ */ jsx("li", { children: "Free Valuation" }),
          /* @__PURE__ */ jsx("li", { children: "No Obligation to Sell" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "coded-actions", children: [
          /* @__PURE__ */ jsx("a", { className: "coded-btn", href: "/contact", children: "Get Free Gold Valuation" }),
          /* @__PURE__ */ jsx("a", { className: "coded-link", href: "/process", children: "Learn How It Works" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "coded-sec coded-cream coded-types", children: /* @__PURE__ */ jsxs("div", { className: "coded-wrap", children: [
      /* @__PURE__ */ jsxs("h2", { className: "coded-center", children: [
        "What Types of ",
        /* @__PURE__ */ jsx("em", { children: "Gold" }),
        " Do We Buy?"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "coded-sub coded-center", children: "From old family jewellery to broken ornaments and investment gold, we evaluate your items based on their actual gold content." }),
      /* @__PURE__ */ jsx("div", { className: "coded-grid3", children: GOLD_TYPES.map(([img, alt, title, text]) => /* @__PURE__ */ jsxs("article", { className: "coded-card", children: [
        /* @__PURE__ */ jsx("img", { src: `/images/${img}.webp`, width: "490", height: "210", loading: "lazy", alt }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: title }),
          /* @__PURE__ */ jsx("p", { children: text })
        ] })
      ] }, title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "coded-sec coded-maroon", children: /* @__PURE__ */ jsxs("div", { className: "coded-wrap coded-split coded-value", children: [
      /* @__PURE__ */ jsxs("div", { className: "coded-copy coded-light", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "How Do We Determine the ",
          /* @__PURE__ */ jsx("em", { children: "Value of Your Gold?" })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Your gold is valued according to its actual purity, net weight and the prevailing market rate. We explain the calculation before you decide to sell." }),
        /* @__PURE__ */ jsxs("div", { className: "coded-points", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "◆" }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: "Gold Purity" }),
              /* @__PURE__ */ jsx("p", { children: "Professional testing establishes the gold content." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "⚖" }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: "Net Gold Weight" }),
              /* @__PURE__ */ jsx("p", { children: "Stones and other non-gold components are considered separately." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "↗" }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: "Current Gold Rate" }),
              /* @__PURE__ */ jsx("p", { children: "Valuation reflects the applicable market rate." })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(BannerCalculator, {})
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "coded-sec coded-cream", children: /* @__PURE__ */ jsxs("div", { className: "coded-wrap coded-split", children: [
      /* @__PURE__ */ jsxs("div", { className: "coded-copy", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Advanced ",
          /* @__PURE__ */ jsx("em", { children: "Gold Purity Testing" }),
          " with German Karat Meter"
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Understanding the purity of your jewellery is an important part of getting its correct valuation. At Bharat Gold Buyer, we use a professional Karat Meter to assess the gold content of your ornaments." }),
        /* @__PURE__ */ jsx("p", { children: "You can observe the testing process and understand the results before accepting an offer. We evaluate old, broken and non-hallmarked gold jewellery with no obligation to sell." }),
        /* @__PURE__ */ jsxs("ul", { className: "coded-iconlist", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: "◎" }),
            "Professional Purity Testing"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: "👥" }),
            "Evaluation in Your Presence"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: "🏷" }),
            "Free Gold Valuation"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "coded-actions", children: [
          /* @__PURE__ */ jsx("a", { className: "coded-btn", href: "/contact", children: "Get Your Gold Tested" }),
          /* @__PURE__ */ jsx("a", { className: "coded-link", href: "/gold-purity-testing", children: "Learn About Gold Purity Testing" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("figure", { className: "coded-photo", children: [
        /* @__PURE__ */ jsx("img", { src: "/images/coded-s4.webp", width: "764", height: "754", loading: "lazy", alt: "Gold purity testing with a Karat Meter machine" }),
        /* @__PURE__ */ jsx("figcaption", { children: "Illustrative testing equipment" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "coded-sec coded-cream coded-steps-sec", children: /* @__PURE__ */ jsxs("div", { className: "coded-wrap", children: [
      /* @__PURE__ */ jsxs("h2", { className: "coded-center", children: [
        "Sell Your Gold in ",
        /* @__PURE__ */ jsx("em", { children: "3 Simple Steps" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "coded-sub coded-center", children: "From your first visit to receiving payment, we keep every step clear and convenient." }),
      /* @__PURE__ */ jsx("div", { className: "coded-grid3 coded-steps", children: STEPS.map(([num, img, alt, title, text]) => /* @__PURE__ */ jsxs("article", { className: "coded-step", children: [
        /* @__PURE__ */ jsx("div", { className: "coded-step-num", children: num }),
        /* @__PURE__ */ jsx("img", { src: `/images/${img}.webp`, width: "500", height: "332", loading: "lazy", alt }),
        /* @__PURE__ */ jsx("h3", { children: title }),
        /* @__PURE__ */ jsx("p", { children: text })
      ] }, num)) }),
      /* @__PURE__ */ jsxs("div", { className: "coded-actions coded-center-actions", children: [
        /* @__PURE__ */ jsx("a", { className: "coded-btn", href: "/contact", children: "Get Free Gold Valuation" }),
        /* @__PURE__ */ jsx("a", { className: "coded-btn coded-btn-wa", href: WA, target: "_blank", rel: "noreferrer", children: "WhatsApp Us" })
      ] })
    ] }) })
  ] });
}
const STATS6 = [
  ["13", "Areas Served", "Across Delhi — all served from our one South Extension branch"],
  ["21", "Services", "Cash for gold, silver, diamonds, coins & pledged gold release"],
  ["7 Days", "Open Every Week", "Monday to Sunday, 10:00 AM – 8:00 PM"],
  ["3", "Precious Metals We Buy", "Gold · Silver · Diamond"],
  ["5+", "Years of Experience", "Buying gold, silver & diamonds in Delhi"],
  ["2000+", "Customers Served", "Customers served at our South Extension branch"]
];
const BUY6 = [
  ["/images/297d15a0-0e19-4801-b4f1-60b2850275d6.png", "Gold Jewellery", "Necklaces, bangles, rings, chains, earrings and sets — in any condition, old or new.", "/cash-for-gold", "Cash for Gold →"],
  ["/images/909d9e17-4541-4350-aee6-dadd28c52af8.png", "Silver Jewellery & Articles", "Silver jewellery, utensils, pooja articles and other silver items, valued by weight and purity.", "/sell-silver", "Cash for Silver →"],
  ["/images/3c857576-b671-4619-ad4b-8f4a76ae80d1.png", "Diamond Jewellery", "Diamond rings, solitaires, pendants and sets. Diamonds are assessed alongside the gold or platinum setting.", "/sell-diamonds", "Cash for Diamond →"],
  ["/images/c1d59df7-f6af-40d8-9f41-4b0c2c1ef104.png", "Gold & Silver Coins", "Bank, investment, temple and commemorative coins and bars, valued by weight and purity.", "/sell-coins", "Sell Gold & Silver Coins →"],
  ["/images/1baf1028-c8b2-4e8b-b233-7f26f2de6eb4.png", "Broken or Damaged Gold", "Broken chains, single earrings, dented bangles — condition does not matter, the metal does.", "/sell-broken-gold", "Sell Broken Gold Jewellery →"],
  ["/images/d557d525-ba12-4de9-a399-3b34e40c69ca.png", "Pledged Gold Release Assistance", "Gold pledged against a loan? We help you settle, release it and keep the difference.", "/release-pledged-gold", "Release Pledged Gold →"]
];
const GALLERY4 = [
  ["/images/297d15a0-0e19-4801-b4f1-60b2850275d6.png", "Gold Jewellery — Illustrative"],
  ["/images/909d9e17-4541-4350-aee6-dadd28c52af8.png", "Silver Articles — Illustrative"],
  ["/images/3c857576-b671-4619-ad4b-8f4a76ae80d1.png", "Diamond Jewellery — Illustrative"],
  ["/images/c1d59df7-f6af-40d8-9f41-4b0c2c1ef104.png", "Coins We Buy — Illustrative"]
];
const fmtDate = (d) => {
  const dt = /* @__PURE__ */ new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toUpperCase();
};
function HomePage() {
  const latestBlogs = [...BLOGS].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 4);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HomeBanner, {}),
    /* @__PURE__ */ jsx("section", { className: "sec", style: { paddingTop: "44px", paddingBottom: "54px" }, children: /* @__PURE__ */ jsx("div", { className: "ctr", children: /* @__PURE__ */ jsx("div", { className: "stats-grid", style: { marginTop: 0 }, children: STATS6.map(([num, lbl, sub], i) => /* @__PURE__ */ jsxs("div", { className: "stat-card", children: [
      /* @__PURE__ */ jsx("div", { className: "stat-num", children: num }),
      /* @__PURE__ */ jsx("div", { className: "stat-lbl", children: lbl }),
      /* @__PURE__ */ jsx("div", { className: "stat-sub", children: sub })
    ] }, i)) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", style: { paddingTop: "10px" }, children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "What We Buy" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "We Buy Gold, Silver, Diamonds & Coins" }),
      /* @__PURE__ */ jsx("div", { className: "buy-cards cols-3", children: BUY6.map(([img, t, d, u, link], i) => /* @__PURE__ */ jsxs("div", { className: "buy-card stack", children: [
        /* @__PURE__ */ jsx("div", { className: "bc-media", children: /* @__PURE__ */ jsx("img", { src: img, alt: t + " – Bharat Gold Buyer, Delhi", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }),
        "                ",
        /* @__PURE__ */ jsxs("div", { className: "bc-body", children: [
          /* @__PURE__ */ jsx("h3", { children: t }),
          /* @__PURE__ */ jsx("p", { children: d }),
          /* @__PURE__ */ jsx("a", { href: u, children: link })
        ] })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Watch" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Bharat Gold Buyer in Action" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "Two short films on how selling your gold, silver and diamonds works with us — free purity testing, transparent valuation and payment in the same visit." }),
      /* @__PURE__ */ jsxs("div", { className: "watch-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "film-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "film-media", children: [
            /* @__PURE__ */ jsx("span", { className: "film-tag", children: "Promo Film · 0:12" }),
            /* @__PURE__ */ jsx("video", { controls: true, preload: "none", poster: "/images/photo-gold2.webp", "aria-label": "Sona Lao, Paise Pao — Bharat Gold Buyer promotional film", children: /* @__PURE__ */ jsx("source", { src: "/videos/sona-lao-paise-pao.mp4", type: "video/mp4" }) }),
            /* @__PURE__ */ jsx("div", { className: "film-caption", children: "Sona Lao, Paise Pao — turn unused gold into money" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "film-body", children: [
            /* @__PURE__ */ jsx("h3", { children: "Sona Lao, Paise Pao" }),
            /* @__PURE__ */ jsx("p", { children: "Old gold sitting unused? See how Bharat Gold Buyer tests it, values it transparently and pays you — with no obligation to sell." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "film-card", children: [
          /* @__PURE__ */ jsx("div", { className: "film-media", children: /* @__PURE__ */ jsxs("a", { className: "film-poster", href: "/process", "aria-label": "How selling works — 3 simple steps", children: [
            /* @__PURE__ */ jsx("img", { src: IMG.coins, alt: "How selling gold works at Bharat Gold Buyer — visit, free testing and valuation, payment in the same visit", loading: "lazy" }),
            /* @__PURE__ */ jsx("span", { className: "film-tag", children: "Promo Film · 0:12" }),
            /* @__PURE__ */ jsx("span", { className: "play-badge", children: "▶" }),
            /* @__PURE__ */ jsx("span", { className: "film-caption", children: "Step 1 — Walk in any day, 10 AM–8 PM. No appointment needed" })
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "film-body", children: [
            /* @__PURE__ */ jsx("h3", { children: "How Selling Works — 3 Simple Steps" }),
            /* @__PURE__ */ jsx("p", { children: "Visit, get tested and valued free, then decide. Watch the whole process before you visit our South Extension branch." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "film-note", children: "Promotional films with illustrative jewellery imagery — not footage of our branch or staff. Visit us in South Extension to see the real process." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", id: "about", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "About Us" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "About Bharat Gold Buyer" }),
      /* @__PURE__ */ jsxs("div", { className: "sell-now-wrap", style: { marginTop: "28px" }, children: [
        /* @__PURE__ */ jsxs("div", { className: "img-box", children: [
          /* @__PURE__ */ jsx(SkeletonImg, { className: "skel-fill", src: "/images/571bb39c-0cdd-46ac-823b-3008a68c049d.webp", alt: "Gold valuation using German Karat Meter at Bharat Gold Buyer in South Extension Delhi", width: "500", height: "375" }),
          "            "
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { style: { fontSize: "15px", color: "var(--body)", lineHeight: "1.8" }, children: [
            /* @__PURE__ */ jsx("strong", { children: "Sona Lao, Paise Pao." }),
            " Bharat Gold Buyer is a trusted gold, silver and diamond buyer at Wazir Nagar, South Extension, Delhi. We help you turn unused jewellery, coins and articles into money — with professional purity testing, a transparent valuation explained in front of you, and convenient payment in the same visit."
          ] }),
          /* @__PURE__ */ jsxs("ul", { className: "hero-checks about-checks", style: { marginTop: "20px" }, children: [
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " German Karat Meter (XRF) purity testing — non-destructive"
            ] }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Valuation calculated and explained in front of you"
            ] }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Free testing and valuation, with no obligation to sell"
            ] }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Convenient payment by cash, cheque or bank transfer"
            ] }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " A customer-first approach at a real, visitable South Delhi store"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { style: { marginTop: "26px" }, children: /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/about", children: "Learn More About Us" }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", id: "calculator", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Gold Value Calculator" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Estimate the Value of Your Gold" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "Enter your jewellery's weight, purity and today's pure-gold buying rate (ask us for today's rate) to estimate its value." }),
      /* @__PURE__ */ jsx(GoldCalculator, {})
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Areas We Serve" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "One Branch in South Extension — Serving All of Delhi" }),
      /* @__PURE__ */ jsxs("p", { className: "sec-desc", style: { maxWidth: "760px" }, children: [
        "Bharat Gold Buyer has a ",
        /* @__PURE__ */ jsx("strong", { children: "single physical branch" }),
        " — in South Extension. The areas below are ",
        /* @__PURE__ */ jsx("strong", { children: "areas we serve, not separate branches" }),
        ": customers travel from across Delhi to our one branch for German Karat Meter testing, a transparent valuation and convenient payment."
      ] }),
      /* @__PURE__ */ jsx("div", { className: "chip-list", style: { justifyContent: "flex-start", marginTop: "26px" }, children: AREAS.slice(0, 13).map(([u, n]) => /* @__PURE__ */ jsx("a", { className: "chip chip-link", href: "/" + u, children: n }, u)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Gallery" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "A Look at What We Value" }),
      /* @__PURE__ */ jsx("div", { className: "gallery-grid cols-4", children: GALLERY4.map(([src, cap], i) => /* @__PURE__ */ jsxs("figure", { className: "gallery-item", children: [
        /* @__PURE__ */ jsx("div", { className: "g-img", children: /* @__PURE__ */ jsx("img", { src, alt: cap + " – Bharat Gold Buyer, South Extension, Delhi", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }),
        "                ",
        /* @__PURE__ */ jsx("figcaption", { children: cap })
      ] }, i)) }),
      /* @__PURE__ */ jsxs("div", { style: { marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsx("a", { className: "btn-gold", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "View Reviews on Google" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/gallery", children: "View the Full Gallery" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Find Our Shop" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Bharat Gold Buyer — South Extension" }),
      /* @__PURE__ */ jsxs("div", { className: "location-wrap", style: { marginTop: "28px" }, children: [
        /* @__PURE__ */ jsxs("div", { className: "loc-info", children: [
          /* @__PURE__ */ jsxs("div", { className: "loc-rows", children: [
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "Address" }),
              /* @__PURE__ */ jsx("span", { children: "1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "Hours" }),
              /* @__PURE__ */ jsxs("span", { children: [
                "Monday to Sunday — ",
                HOURS_D,
                " (Open All 7 Days)"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "Phone" }),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
                " · ",
                /* @__PURE__ */ jsx("a", { href: "tel:+919821598950", children: PHONE2_D })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "Email" }),
              /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "Nearest Metro" }),
              /* @__PURE__ */ jsx("span", { children: "South Extension (Pink Line)" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-btns", children: [
            /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, children: "Call" }),
            /* @__PURE__ */ jsx("a", { className: "btn-maroon-solid", href: WA, target: "_blank", rel: "noreferrer", children: "WhatsApp" }),
            /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "Get Directions" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(
            "iframe",
            {
              src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.020840923847!2d77.22321157570745!3d28.569136886956194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce35a1d470653%3A0x24fca5337846f7e8!2sBharat%20Gold%20Buyer!5e0!3m2!1sen!2sin!4v1797166926032!5m2!1sen!2sin",
              width: "100%",
              height: "390",
              style: {
                border: "1px solid #dfc69d",
                borderRadius: "15px",
                display: "block"
              },
              allowFullScreen: true,
              loading: "lazy",
              referrerPolicy: "strict-origin-when-cross-origin",
              title: "Bharat Gold Buyer - South Extension Delhi Google Maps"
            }
          ),
          /* @__PURE__ */ jsx("p", { className: "film-note", style: { textAlign: "left" }, children: 'Tap the map or "Get Directions" to open our location in Google Maps and navigate to the branch.' })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "From Our Blog" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Latest Articles" }),
      /* @__PURE__ */ jsx("div", { className: "blog-grid cols-4", children: latestBlogs.map((b) => /* @__PURE__ */ jsxs("a", { className: "blog-card", href: "/" + b.slug, children: [
        /* @__PURE__ */ jsx(SkeletonImg, { className: "blog-thumb", src: b.img, alt: b.h1 }),
        /* @__PURE__ */ jsxs("div", { className: "blog-cat", children: [
          fmtDate(b.date),
          " · ",
          b.cat
        ] }),
        /* @__PURE__ */ jsx("h3", { children: b.h1 }),
        /* @__PURE__ */ jsx("p", { children: b.desc }),
        /* @__PURE__ */ jsx("span", { className: "read-more", children: "Read More →" })
      ] }, b.slug)) }),
      /* @__PURE__ */ jsxs("div", { style: { marginTop: "28px", display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }, children: [
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/blog", children: "View All Blogs" }),
        /* @__PURE__ */ jsxs("span", { style: { fontSize: "13.5px", color: "var(--muted)" }, children: [
          "Also on the blog: ",
          [...BLOGS].sort((a, b) => a.date < b.date ? 1 : -1).slice(4, 7).map((b, i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
            i > 0 ? " · " : "",
            /* @__PURE__ */ jsx("a", { href: "/" + b.slug, children: b.h1 })
          ] }, b.slug))
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Frequently Asked Questions" }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs: HOME_FAQS, prefix: "home" }),
      /* @__PURE__ */ jsx("p", { style: { marginTop: "22px" }, children: /* @__PURE__ */ jsx("a", { href: "/faq", children: "Read all FAQs →" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", id: "enquire", children: /* @__PURE__ */ jsxs("div", { className: "ctr", style: { maxWidth: "860px" }, children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Free Valuation Enquiry" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Request a Free Valuation" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", style: { marginBottom: "26px" }, children: "Tell us what you want to sell — we'll call you back with today's rate. No spam, no obligation." }),
      /* @__PURE__ */ jsx(ValuationForm, {})
    ] }) })
  ] });
}
function AboutPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["About Us", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "About Us" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "About Bharat Gold Buyer — Gold, Silver & Diamond Buyer in South Extension, Delhi" }),
      /* @__PURE__ */ jsxs("div", { className: "content-page", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Sona Lao, Paise Pao." }),
          " Bharat Gold Buyer is a gold buying business at ",
          /* @__PURE__ */ jsx("strong", { children: ADDRESS_LINE }),
          ", where you can sell gold, silver, diamond jewellery and coins with complete transparency."
        ] }),
        /* @__PURE__ */ jsx("p", { children: 'We started with a simple observation: most people who sell old gold have no way of knowing whether they are getting a fair price. Traditional testing methods — acid or touchstone — scratch the jewellery, and the final number is often just "trust us". Stones, wastage and melting charges quietly eat into the value.' }),
        /* @__PURE__ */ jsxs("p", { children: [
          "At Bharat Gold Buyer, the process happens in front of you. We test purity with a ",
          /* @__PURE__ */ jsx("strong", { children: "German Karat Meter machine" }),
          " — the result shows on a screen, with zero damage to your jewellery. We weigh your item in front of you, apply the day's market rate, and explain the full calculation before you decide. Every sale is completed with proper documentation and a receipt, and payment is made instantly by cash, cheque or bank transfer once you accept our offer."
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Our branch sits at Wazir Nagar, on the South Extension–Kotla Mubarakpur border in South Delhi — easy to reach from South Extension, Lajpat Nagar, Greater Kailash, Defence Colony, Saket and across Delhi NCR. It is our ",
          /* @__PURE__ */ jsx("strong", { children: "only branch" }),
          ". We are open all 7 days, and testing and valuation are always free, with no obligation to sell."
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "Our Promise" }),
        /* @__PURE__ */ jsxs("ul", { children: [
          /* @__PURE__ */ jsx("li", { children: "Your jewellery is never damaged during testing — no acid, no scratching, no melting." }),
          /* @__PURE__ */ jsx("li", { children: "You see the purity, the weight and the rate. Nothing is hidden." }),
          /* @__PURE__ */ jsx("li", { children: "No obligation: if the offer doesn't suit you, you take your jewellery back — free of charge." }),
          /* @__PURE__ */ jsx("li", { children: "Instant payment and a proper receipt, every single time." })
        ] })
      ] }),
      /* @__PURE__ */ jsx(WhyUs, {})
    ] }) }),
    /* @__PURE__ */ jsx(AreasSection, {})
  ] });
}
function WhatWeBuyPage() {
  const cards = [
    [IMG.gold, "Cash Against Gold", "All gold jewellery — necklaces, bangles, chains, rings, earrings and bracelets. With or without hallmark, with or without bill, old, new or broken. Valued by German Karat Meter-tested purity at the day's market rate.", "/sell-gold", "Sell gold →"],
    [IMG.silver, "Cash For Silver", "Silver jewellery, utensils, pooja articles, gift items and ornaments. Weighed in front of you and valued at the day's silver rate.", "/sell-silver", "Sell silver →"],
    [IMG.diamond, "Cash For Diamond", "Diamond rings, solitaires, earrings, pendants and set jewellery — certified or uncertified. Each stone is evaluated carefully and explained to you.", "/sell-diamonds", "Sell diamonds →"],
    [IMG.coins, "Sell Gold & Silver Coins", "Gold and silver coins — bank-issued, investment, temple and commemorative — valued by weight, purity and the day's market rate.", "/sell-coins", "Sell coins →"],
    [null, "Release Pledged Gold", "Gold pledged with a bank, NBFC or local financier? We help you settle the loan, release the gold and buy it from you — so you keep the difference instead of losing the gold.", "/release-pledged-gold", "How it works →"],
    [null, "Today's Gold Rate", "Rates change every day. See how the market rate, purity and weight combine to decide your payout — then call us for today's exact rate.", "/gold-rate-today", "Understand the rate →"]
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["What We Buy", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Our Gold Buying Services" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "What We Buy — Gold, Silver, Diamonds & Coins" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "Every category is tested with the same transparent, non-destructive German Karat Meter process and paid for in the same visit at our South Extension branch." }),
      /* @__PURE__ */ jsx("div", { className: "buy-cards", children: cards.map(([img, t, d, u, link], i) => /* @__PURE__ */ jsxs("div", { className: "buy-card", children: [
        img ? /* @__PURE__ */ jsx(SkeletonImg, { src: img, alt: t + " — Bharat Gold Buyer, Delhi", className: "skel-auto", style: { width: "84px", borderRadius: "12px" } }) : /* @__PURE__ */ jsx("div", { className: "buy-card-icon", children: i === 4 ? "🔓" : "📈" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: t }),
          /* @__PURE__ */ jsx("p", { children: d }),
          /* @__PURE__ */ jsx("a", { href: u, children: link })
        ] })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsx(ServicesSection, {})
  ] });
}
function ProcessPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["How It Works", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "How It Works" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "How to Sell Your Gold in 3 Easy Steps" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "A simple, transparent and secure process to get a fair value for your gold, silver or diamonds — usually completed in a single visit to our South Extension branch." }),
      /* @__PURE__ */ jsx(ProcessSteps, {}),
      /* @__PURE__ */ jsxs("div", { className: "content-page", style: { marginTop: "34px" }, children: [
        /* @__PURE__ */ jsx("h2", { children: "What to Bring" }),
        /* @__PURE__ */ jsx("p", { children: "Your items, and one valid government photo ID — Aadhaar Card, PAN Card, Driving License or Passport. PAN is required for transactions of ₹2 lakh and above. A purchase bill is helpful but not compulsory; for pledged gold, bring the loan receipt or pawn ticket as well." }),
        /* @__PURE__ */ jsx("h2", { children: "What Happens at the Counter" }),
        /* @__PURE__ */ jsx("p", { children: "Your item is tested on the German Karat Meter in front of you — the purity appears on screen and the jewellery is not damaged in any way. It is then weighed at the counter, and the value is calculated as pure-metal weight × the day's market rate, explained line by line. Diamonds set in jewellery are evaluated separately and added. Only when you accept the figure do we complete the documentation and pay you — by cash, cheque or bank transfer, your choice." }),
        /* @__PURE__ */ jsx("h2", { children: "No Obligation, Ever" }),
        /* @__PURE__ */ jsx("p", { children: "Testing and valuation are free. If the offer doesn't suit you, you take your items back and pay nothing. Many customers get a valuation first, think it over at home, and return when they are ready — that is exactly how the process should work." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Process Questions" }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs: [CORE_FAQS[3], CORE_FAQS[4], CORE_FAQS[5], CORE_FAQS[9]], prefix: "proc" })
    ] }) })
  ] });
}
function WhyChooseUsPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Why Choose Us", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Why Choose Us" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Why We Are Different From Other Gold Jewellery Buyers" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "We use a German Karat Meter Machine for accurate, non-destructive and internationally trusted purity testing — and we show you everything." }),
      /* @__PURE__ */ jsxs("div", { className: "compare-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "compare-col bad", children: [
          /* @__PURE__ */ jsx("h3", { children: "❌ Oldest Method To Test The Purity" }),
          /* @__PURE__ */ jsxs("ul", { className: "compare-list", children: [
            /* @__PURE__ */ jsx("li", { children: "❌ This method is completely inaccurate — judged by eye" }),
            /* @__PURE__ */ jsx("li", { children: "❌ Cheapest and easily available in the market" }),
            /* @__PURE__ */ jsx("li", { children: "❌ Scratches jewellery and uses acid" }),
            /* @__PURE__ */ jsx("li", { children: "❌ Often gives a lower value than the actual purity" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "compare-col good", children: [
          /* @__PURE__ */ jsx("h3", { children: "✅ German Karat Meter Machine" }),
          /* @__PURE__ */ jsxs("ul", { className: "compare-list", children: [
            /* @__PURE__ */ jsx("li", { children: "✅ German Karatmeter testing — worldwide certified technology" }),
            /* @__PURE__ */ jsx("li", { children: "✅ A non-destructive method, widely used and appreciated" }),
            /* @__PURE__ */ jsx("li", { children: "✅ Provides the exact value of purity in karat & % — e.g. 22kt / 91.6%" }),
            /* @__PURE__ */ jsx("li", { children: "✅ Result on screen, in front of you" })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "The Bharat Difference" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Four Reasons Sellers Choose Us" }),
      /* @__PURE__ */ jsx(TrustChips, {}),
      /* @__PURE__ */ jsxs("div", { className: "content-page", style: { marginTop: "30px" }, children: [
        /* @__PURE__ */ jsx("h2", { children: "Transparent From Testing to Payment" }),
        /* @__PURE__ */ jsx("p", { children: "Everything from testing to pricing is explained clearly before you make a decision: the purity reading, the weight, the day's rate and the final calculation. There are no hidden charges, and testing and evaluation are free with no obligation to sell. Choose cash, cheque or bank transfer — paid in the same visit once you accept our offer." }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Read the detailed comparison in our blog: ",
          /* @__PURE__ */ jsx("a", { href: "/blog-german-karat-meter-vs-old-purity-test", children: "German Karat Meter vs the old touchstone test" }),
          ", or see ",
          /* @__PURE__ */ jsx("a", { href: "/gold-purity-testing", children: "how our purity testing works" }),
          "."
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(AreasSection, {})
  ] });
}
function LocationsPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Our Locations", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Our Branch" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Our Branch — Find Us in South Extension, Delhi NCR" }),
      /* @__PURE__ */ jsxs("p", { className: "sec-desc", children: [
        "Bharat Gold Buyer has ",
        /* @__PURE__ */ jsx("strong", { children: "one branch" }),
        ", in South Extension. We are easy to walk into for customers from South Extension, Kotla Mubarakpur, Wazir Nagar and nearby Lajpat Nagar — and customers travel to us from across South Delhi and Delhi NCR."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "location-wrap", style: { marginTop: "30px" }, children: [
        /* @__PURE__ */ jsxs("div", { className: "loc-info", children: [
          /* @__PURE__ */ jsxs("div", { className: "loc-rows", children: [
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "📍 Delhi Branch" }),
              /* @__PURE__ */ jsx("span", { children: ADDRESS_LINE })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "📞 Phone" }),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
                " · ",
                PHONE2_D
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "✉️ Email" }),
              /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "🕐 Timings" }),
              /* @__PURE__ */ jsxs("span", { children: [
                "Mon – Sun: ",
                HOURS_D,
                " (open all 7 days)"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "🚇 Nearest Metro" }),
              /* @__PURE__ */ jsx("span", { children: "South Extension (Pink Line)" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("ul", { className: "sell-bullets", style: { marginTop: "16px" }, children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              "Prime, easy-to-reach location in South Extension Part I"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              "Well connected by metro and road"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              "Trusted by customers across Delhi NCR"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              "Safe, secure and professional process"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-btns", children: [
            /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, children: "Call Now" }),
            /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "Get Directions" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "map-box", children: /* @__PURE__ */ jsx("iframe", { title: "Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi", src: MAP_EMBED, loading: "lazy", style: { border: 0, width: "100%", height: "100%", minHeight: "320px" }, allowFullScreen: true, referrerPolicy: "no-referrer-when-downgrade" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(AreasSection, { title: "Areas Our Customers Travel From" })
  ] });
}
function GalleryPage() {
  const imgs = [
    [IMG.hero, "Gold jewellery and cash at Bharat Gold Buyer, South Extension"],
    [IMG.gold, "Gold jewellery we buy — necklaces, bangles and earrings"],
    [IMG.silver, "Silver items we buy — utensils, bangles and articles"],
    [IMG.diamond, "Diamond jewellery we buy — rings and solitaires"],
    [IMG.coins, "Gold and silver coins we buy"],
    [IMG.chart, "Gold rate and valuation at Bharat Gold Buyer, Delhi"]
  ];
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Gallery", null]] }),
    /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Gallery" }),
    /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Inside Bharat Gold Buyer — South Extension, Delhi" }),
    /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "What we buy and how selling works: German Karat Meter purity testing, counter weighing and instant payment at our Wazir Nagar, South Extension branch. Replace these images with real branch photos anytime — the file names stay the same." }),
    /* @__PURE__ */ jsx("div", { className: "buy-cards", style: { marginTop: "28px" }, children: imgs.map(([src, alt], i) => /* @__PURE__ */ jsxs("div", { className: "buy-card", children: [
      /* @__PURE__ */ jsx(SkeletonImg, { src, alt, className: "skel-auto", style: { width: "100%", borderRadius: "12px" } }),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("p", { children: alt }) })
    ] }, i)) })
  ] }) });
}
function FaqPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["FAQs", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Frequently Asked Questions" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "Find quick answers to common queries about selling gold, silver and diamonds at Bharat Gold Buyer, South Extension. Still unsure? Call our experts or chat on WhatsApp — we're here to help with valuation, process and payments." }),
      /* @__PURE__ */ jsx("div", { style: { marginTop: "28px" }, children: /* @__PURE__ */ jsx(FaqBlock, { faqs: CORE_FAQS, prefix: "faqpage" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", style: { maxWidth: "560px" }, children: [
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Have a Question?" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto 22px" }, children: "Transparent process · Free testing · Instant payment" }),
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, children: "📞 Call Our Experts" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: WA, target: "_blank", rel: "noreferrer", children: "💬 Chat on WhatsApp" })
      ] })
    ] }) })
  ] });
}
function ContactPage() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => f.item.value, setStatus);
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Contact Us", null]] }),
    /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Contact Us" }),
    /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Visit Our South Extension Branch or Get a Free Quote" }),
    /* @__PURE__ */ jsxs("div", { className: "location-wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "loc-info", children: [
        /* @__PURE__ */ jsxs("div", { className: "loc-rows", children: [
          /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
            /* @__PURE__ */ jsx("strong", { children: "📍 Address" }),
            /* @__PURE__ */ jsx("span", { children: ADDRESS_LINE })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
            /* @__PURE__ */ jsx("strong", { children: "📞 Phone" }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
              " · ",
              PHONE2_D
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
            /* @__PURE__ */ jsx("strong", { children: "✉️ Email" }),
            /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
            /* @__PURE__ */ jsx("strong", { children: "🕐 Hours" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Open all 7 days — ",
              HOURS_D
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
            /* @__PURE__ */ jsx("strong", { children: "🚇 Metro" }),
            /* @__PURE__ */ jsx("span", { children: "South Extension metro station (Pink Line)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "loc-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn-gold", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "Get Directions" }),
          /* @__PURE__ */ jsx("a", { className: "btn-outline", href: WA, target: "_blank", rel: "noreferrer", children: "💬 WhatsApp Us" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "map-box", style: { marginTop: "20px" }, children: /* @__PURE__ */ jsx("iframe", { title: "Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi", src: MAP_EMBED, loading: "lazy", style: { border: 0, width: "100%", height: "100%", minHeight: "280px" }, allowFullScreen: true, referrerPolicy: "no-referrer-when-downgrade" }) })
      ] }),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", { className: "hero-form-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "hf-head", children: [
          /* @__PURE__ */ jsx("h2", { children: "Get a Free Quote" }),
          /* @__PURE__ */ jsx("p", { children: "We'll call you back with today's rate." })
        ] }),
        /* @__PURE__ */ jsxs("form", { className: "hero-form", onSubmit, children: [
          /* @__PURE__ */ jsx("input", { type: "text", name: "name", placeholder: "Your Full Name", required: true }),
          /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", placeholder: "Mobile Number", required: true, pattern: "[0-9]{10}", maxLength: "10" }),
          /* @__PURE__ */ jsxs("select", { name: "item", required: true, defaultValue: "", children: [
            /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "What do you want to sell?" }),
            /* @__PURE__ */ jsx("option", { children: "Gold Jewellery" }),
            /* @__PURE__ */ jsx("option", { children: "Silver Items" }),
            /* @__PURE__ */ jsx("option", { children: "Diamond Jewellery" }),
            /* @__PURE__ */ jsx("option", { children: "Gold / Silver Coins" }),
            /* @__PURE__ */ jsx("option", { children: "Pledged Gold Release" }),
            /* @__PURE__ */ jsx("option", { children: "Other" })
          ] }),
          /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold", style: { width: "100%" }, children: "Get Free Quote" }),
          /* @__PURE__ */ jsx("p", { className: "form-note", children: /* @__PURE__ */ jsx(EnquiryStatus, { status, defaultText: "No spam — we'll only call about your enquiry." }) })
        ] })
      ] }) })
    ] })
  ] }) });
}
function ServicePage({
  crumbItems,
  h1,
  intro,
  bullets,
  detailH2,
  paras,
  faqs,
  faqPrefix,
  extraAfterParas = null,
  formOptions,
  extraAfterHero = null
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(ServiceHero, { h1, intro, bullets, formOptions, sellGold: faqPrefix === "sg" }),
    extraAfterHero,
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: crumbItems }),
      /* @__PURE__ */ jsxs("div", { className: "content-page", children: [
        /* @__PURE__ */ jsx("h2", { children: detailH2 }),
        paras.map((p, i) => /* @__PURE__ */ jsx("p", { dangerouslySetInnerHTML: { __html: p } }, i)),
        extraAfterParas,
        /* @__PURE__ */ jsx("h2", { children: "What We Accept" }),
        /* @__PURE__ */ jsx("ul", { className: "sell-bullets", children: bullets.map((b, i) => /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { className: "dot" }),
          b
        ] }, i)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "How It Works" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "How to Sell Your Gold in 3 Easy Steps" }),
      /* @__PURE__ */ jsx(ProcessSteps, {})
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Common Questions" }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs, prefix: faqPrefix || "svc" })
    ] }) }),
    /* @__PURE__ */ jsx(AreasSection, {})
  ] });
}
function AreaPage({ area, slug, intro, neighbourhoods, reach, extraPara, faqs, faqPrefix }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], [`Gold Buyer in ${area}`, null]] }),
      /* @__PURE__ */ jsxs("div", { className: "eyebrow", children: [
        "Gold Buyer for ",
        area,
        " — Branch in South Extension"
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "sec-title", children: [
        "Gold Buyer in ",
        area,
        " — Sell Gold at Our South Extension Branch"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: intro }),
      /* @__PURE__ */ jsxs("p", { className: "sec-desc", style: { marginTop: "10px" }, children: [
        /* @__PURE__ */ jsx("strong", { children: "Please note:" }),
        " Bharat Gold Buyer has one branch only — at ",
        ADDRESS_LINE,
        ". We do not have a branch in ",
        area,
        "; customers from ",
        area,
        " travel to our South Extension branch, and this page explains how to reach us and what happens at the counter."
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { textAlign: "center", marginBottom: "8px" }, children: [
        /* @__PURE__ */ jsxs("a", { className: "btn-gold", href: `tel:${PHONE}`, children: [
          "📞 Call ",
          PHONE_D
        ] }),
        " ",
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "📍 Get Directions" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Neighbourhoods" }),
      /* @__PURE__ */ jsxs("h2", { className: "sec-title", children: [
        "Customers Visit Us From Across ",
        area
      ] }),
      neighbourhoods && neighbourhoods.length ? /* @__PURE__ */ jsx("div", { className: "chip-list", children: neighbourhoods.map((n) => /* @__PURE__ */ jsx("span", { className: "chip", children: n }, n)) }) : /* @__PURE__ */ jsx(EmptyState, { icon: "📍", title: "Serving the whole area", text: `Customers from across ${area} visit our South Extension branch — walk in any day.` }),
      /* @__PURE__ */ jsxs("div", { className: "content-page", style: { marginTop: "26px" }, children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "How to Reach Our South Extension Branch From ",
          area
        ] }),
        /* @__PURE__ */ jsx("p", { dangerouslySetInnerHTML: { __html: reach } }),
        /* @__PURE__ */ jsx("p", { children: extraPara }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "Why Sellers From ",
          area,
          " Choose Bharat Gold Buyer"
        ] }),
        /* @__PURE__ */ jsxs("ul", { children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "German Karat Meter testing" }),
            " — exact purity on screen, zero damage to jewellery."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Transparent valuation" }),
            " — weight and the day's rate shown, calculation explained."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Instant payment" }),
            " — cash, cheque or bank transfer in the same visit, with a receipt."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Easy to reach" }),
            " — South Extension, near the South Extension metro station (Pink Line), open 7 days (",
            HOURS_D,
            ")."
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "How It Works" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "How to Sell Your Gold in 3 Easy Steps" }),
      /* @__PURE__ */ jsx(ProcessSteps, {})
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsxs("h2", { className: "sec-title", children: [
        "Selling Gold From ",
        area,
        " — Questions"
      ] }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs, prefix: faqPrefix || "area" })
    ] }) }),
    /* @__PURE__ */ jsx(ServicesSection, {})
  ] });
}
function GuidePage({
  crumbItems,
  eyebrow,
  h1,
  intro,
  sections,
  faqs,
  faqPrefix,
  related,
  showAreas = false,
  showServices = false
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: crumbItems }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: eyebrow }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: h1 }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc", children: intro }),
      /* @__PURE__ */ jsxs("div", { style: { textAlign: "center", marginBottom: "8px" }, children: [
        /* @__PURE__ */ jsxs("a", { className: "btn-gold", href: `tel:${PHONE}`, children: [
          "📞 Call ",
          PHONE_D
        ] }),
        " ",
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: WA, target: "_blank", rel: "noreferrer", children: "💬 WhatsApp Us" }),
        " ",
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "📍 Get Directions" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsx("div", { className: "ctr", children: /* @__PURE__ */ jsx("div", { className: "content-page", children: sections.map((s, i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
      /* @__PURE__ */ jsx("h2", { children: s.h2 }),
      (s.paras || []).map((p, j) => /* @__PURE__ */ jsx("p", { dangerouslySetInnerHTML: { __html: p } }, j)),
      s.bullets ? /* @__PURE__ */ jsx("ul", { children: s.bullets.map((b, j) => /* @__PURE__ */ jsx("li", { dangerouslySetInnerHTML: { __html: b } }, j)) }) : null,
      s.table || null
    ] }, i)) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "How It Works" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "How to Sell Your Gold in 3 Easy Steps" }),
      /* @__PURE__ */ jsx(ProcessSteps, {})
    ] }) }),
    faqs ? /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Common Questions" }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs, prefix: faqPrefix || "guide" })
    ] }) }) : null,
    related ? /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Keep Exploring" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Related Pages" }),
      related.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { icon: "➡️", title: "More guides coming soon", text: "Browse our services and areas pages from the menu above in the meantime." }) : /* @__PURE__ */ jsx("div", { className: "buy-cards", children: related.map(([u, t, d]) => /* @__PURE__ */ jsxs("div", { className: "buy-card", children: [
        /* @__PURE__ */ jsx("div", { className: "buy-card-icon", children: "➡️" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: t }),
          /* @__PURE__ */ jsx("p", { children: d }),
          /* @__PURE__ */ jsx("a", { href: u, children: "View details →" })
        ] })
      ] }, u)) })
    ] }) }) : null,
    showAreas ? /* @__PURE__ */ jsx(AreasSection, {}) : null,
    showServices ? /* @__PURE__ */ jsx(ServicesSection, {}) : null
  ] });
}
const svc = (name, slug) => [["Home", ""], ["What We Buy", "what-we-buy"], [name, null]];
function make$1(props) {
  return function Page() {
    return /* @__PURE__ */ jsx(ServicePage, { crumbItems: svc(props.cname, props.slug), ...props });
  };
}
const SellGoldPage = make$1({
  cname: "Cash Against Gold",
  slug: "sell-gold",
  faqPrefix: "sg",
  extraAfterHero: /* @__PURE__ */ jsx(CashGoldSections, {}),
  h1: "Cash Against Gold in Delhi — Sell Gold at Our South Extension Branch",
  intro: "Get instant cash for your gold jewellery, ornaments and gold items — tested on a German Karat Meter in front of you and valued at the day's market rate.",
  bullets: ["Gold jewellery — rings, chains, bangles, necklaces, earrings", "Old, broken or out-of-fashion gold jewellery", "Gold with or without hallmark, with or without bill", "Gold coins and bars (see also our coins page)"],
  detailH2: "Sell Gold for Cash in South Delhi — Transparently",
  paras: [
    "Bharat Gold Buyer buys gold jewellery at our single branch in Wazir Nagar, South Extension. The process is built so you never have to take our word for anything: your gold is tested on a <strong>German Karat Meter</strong> in front of you, the purity shows on screen, the item is weighed at the counter, and the value is calculated from the day's market rate with the full working explained.",
    "We accept gold of every purity and condition — hallmarked or not, with a bill or without one, new, old or broken. Set diamonds are evaluated separately and added to the gold value; stones and non-gold parts are explained openly rather than buried in a deduction.",
    "When you accept the offer, payment is made in the same visit by <strong>cash, cheque or bank transfer</strong>, with proper documentation and a receipt. Testing and valuation are free, and there is no obligation to sell — if the figure doesn't suit you, you take your gold back.",
    `New to selling? Read <a href="/where-to-sell-gold">how and where to sell gold</a>, or check <a href="/gold-rate-today">how today's rate decides your payout</a> before you visit.`
  ],
  faqs: [CORE_FAQS[1], CORE_FAQS[2], CORE_FAQS[4], CORE_FAQS[3]]
});
const CashForGoldPage = make$1({
  cname: "Cash for Gold",
  slug: "cash-for-gold",
  faqPrefix: "cfg",
  h1: "Cash for Gold in Delhi — Transparent Evaluation, Instant Payment",
  intro: "Cash for gold with the evaluation done in front of you: German Karat Meter purity on screen, counter weighing, the day's rate, and payment in the same visit.",
  bullets: ["All gold jewellery and ornaments", "Broken chains, single earrings and damaged pieces", "Old and inherited gold, with or without bill", "Scrap gold and loose gold pieces"],
  detailH2: "How Cash for Gold Works at Bharat Gold Buyer",
  paras: [
    "'Cash for gold' should mean exactly what it says: you bring gold, it is valued honestly, and you leave with money. At our South Extension branch, the valuation is a public process — purity tested on the German Karat Meter in front of you, weight taken at the counter, and the day's market rate applied with the calculation shown line by line.",
    "There are no charges for testing or evaluation and no obligation to sell. If you accept, choose how you are paid: <strong>cash, cheque or bank transfer</strong>, completed in the same visit with a proper receipt.",
    "Because rates move daily, the honest way to compare buyers is the final payable amount on the same day. Get our figure — free — and compare it. We are comfortable with that comparison because every number behind it is shown to you."
  ],
  faqs: [CORE_FAQS[2], CORE_FAQS[3], CORE_FAQS[4], CORE_FAQS[9]]
});
const SellOldGoldPage = make$1({
  cname: "Sell Old Gold",
  slug: "sell-old-gold",
  faqPrefix: "sog",
  h1: "Sell Old Gold Jewellery for Cash in Delhi",
  intro: "Old gold jewellery buyer in South Delhi — old, inherited and out-of-fashion gold valued by tested purity and weight, not by age. With or without bill.",
  bullets: ["Old and inherited gold jewellery of any age", "Out-of-fashion designs you no longer wear", "Old gold with or without hallmark or bill", "Single pieces and complete family sets"],
  detailH2: "Old Gold Is Paid by Purity and Weight — Not Age",
  paras: [
    "Gold does not expire. An old 22K piece contains the same gold as a new 22K piece, and at Bharat Gold Buyer it is paid by the same formula: <strong>tested purity × weight × the day's market rate</strong>. Age, design and fashion do not reduce the metal value of your jewellery.",
    "Most old and inherited gold has no purchase bill — that is normal and accepted. You only need one valid photo ID (and PAN for transactions of ₹2 lakh and above). The German Karat Meter test decides the purity in front of you, whether or not the piece carries a hallmark.",
    "If your old jewellery has stones, the gold is tested and weighed, set diamonds are evaluated separately and included, and we show you how each part was treated before you decide.",
    'If the pieces came to you from a parent or grandparent, our <a href="/sell-inherited-gold">sell inherited gold</a> page covers the documents and family-consent points specific to inherited jewellery.'
  ],
  faqs: [
    ["Can I sell old gold without a purchase bill?", "Yes. Most old and inherited gold has no bill. You only need one valid photo ID (Aadhaar, Voter ID, Driving Licence or Passport) — and PAN for transactions of ₹2 lakh and above. Value is decided by tested purity and weight, not paperwork."],
    ["Is old gold paid less than new gold?", "No. Gold is paid by weight and purity, not by age. An old 22K piece earns the same per-gram rate as a new 22K piece."],
    CORE_FAQS[1],
    CORE_FAQS[4]
  ]
});
const SellSilverPage = make$1({
  cname: "Cash For Silver",
  slug: "sell-silver",
  faqPrefix: "ss",
  h1: "Cash For Silver in Delhi — Sell Silver at Our South Extension Branch",
  intro: "Convert your silver jewellery and items into immediate cash — weighed in front of you, valued at the day's silver rate, paid in the same visit.",
  bullets: ["Silver jewellery — bangles, chains, anklets, rings", "Silver utensils, plates, bowls and pooja articles", "Silver coins and gift items", "Tarnished or blackened silver (tarnish does not reduce value)"],
  detailH2: "Sell Silver Jewellery, Utensils and Articles",
  paras: [
    "Bharat Gold Buyer buys silver in all its common forms: jewellery, utensils, pooja articles, coins and gift items. Each item is weighed in front of you and valued by its silver content at the day's silver rate, with the calculation explained before you decide.",
    "Tarnished or blackened silver is not worth less — tarnish is surface oxidation only, and the silver underneath is unchanged. Broken silver items are likewise valued by content and weight, not condition.",
    "Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. Testing and valuation are free and carry no obligation.",
    'For a fuller guide to choosing a buyer and checking purity grades, see our <a href="/silver-buyer-in-delhi">silver buyer in Delhi</a> page.'
  ],
  faqs: [
    ["Do you buy silver utensils and pooja articles?", "Yes — glasses, plates, bowls, lamps, idols and complete pooja sets are all accepted and valued by weight and purity."],
    ["Does tarnished or blackened silver fetch less?", "No. Tarnish is only surface oxidation; the silver content is unchanged, and that is what you are paid for."],
    CORE_FAQS[4],
    CORE_FAQS[9]
  ]
});
const SellDiamondsPage = make$1({
  cname: "Cash For Diamond",
  slug: "sell-diamonds",
  faqPrefix: "sd",
  h1: "Cash For Diamond in Delhi — Sell Diamond Jewellery in South Extension",
  intro: "Fair rates for diamond jewellery and gemstones — diamonds evaluated carefully by trained staff, and the gold setting valued separately and added.",
  bullets: ["Diamond rings and solitaires", "Diamond earrings, pendants and bracelets", "Set diamond jewellery of all kinds", "Certified and uncertified diamonds"],
  detailH2: "How Diamond Jewellery Is Valued",
  paras: [
    "A diamond's value rests on its cut, colour, clarity and carat weight. At Bharat Gold Buyer, trained staff evaluate each stone carefully and explain the grading to you, so you understand what your diamond is and why it is valued as it is.",
    "The gold or platinum setting is <strong>not</strong> ignored: the metal is tested and weighed separately, and both figures — stone and setting — are included in your offer. A certificate helps the evaluation, but uncertified diamonds are accepted and graded in the same way.",
    "When you accept, payment is made in the same visit by cash, cheque or bank transfer, with proper documentation. Evaluation is free and there is no obligation to sell.",
    'See also our <a href="/diamond-buyer-in-delhi">diamond buyer in Delhi</a> page for how the 4Cs and resale evaluation work in practice.'
  ],
  faqs: [
    ["Do I need a certificate to sell my diamond?", "No. A certificate helps, but our staff can evaluate uncertified diamonds as well and will explain the grading to you."],
    ["Is the gold in my diamond ring paid for separately?", "Yes. The diamond and the gold setting are valued separately and both are included in your offer."],
    CORE_FAQS[0],
    CORE_FAQS[4]
  ]
});
const SellCoinsPage = make$1({
  cname: "Sell Gold & Silver Coins",
  slug: "sell-coins",
  faqPrefix: "sc",
  h1: "Sell Gold & Silver Coins in Delhi — Coin Buyer in South Extension",
  intro: "Fair prices for collectible and investment coins — gold and silver coins and bars valued by weight, tested purity and the day's market rate.",
  bullets: ["Gold coins — bank, investment, temple and commemorative", "Silver coins of all kinds", "Gold and silver bars", "Coins with or without original packing or bill"],
  detailH2: "Sell Gold Coins and Silver Coins for Cash",
  paras: [
    "Coins are among the simplest items to value honestly: weight, purity and the day's rate decide the figure, and all three are shown to you. Sealed packing and bills help, but loose coins and bars are accepted after a free purity test at the counter.",
    "Temple and commemorative coins are valued on their metal content in the same way as investment coins. Plated coins, which carry negligible precious-metal content, will be tested free and we will tell you honestly what they are.",
    "Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt.",
    'Searching specifically for a coin buyer? See our dedicated <a href="/gold-coin-buyer-in-delhi">gold coin buyer in Delhi</a> page for how bank, temple and commemorative coins are graded and paid.'
  ],
  faqs: [
    ["Do you buy coins and bars without the original bill or packing?", "Yes. Sealed packing and bills help, but loose coins and bars are accepted after a free purity test."],
    ["Are plated coins accepted?", "Plated coins have negligible precious-metal content, so they carry little or no metal value. We will test the coin free and tell you honestly what it is."],
    CORE_FAQS[4],
    CORE_FAQS[9]
  ]
});
const ReleasePledgedGoldPage = make$1({
  cname: "Release Pledged Gold",
  slug: "release-pledged-gold",
  faqPrefix: "rpg",
  h1: "Release Pledged Gold in Delhi — Settle Your Gold Loan and Keep the Difference",
  intro: "Gold pledged in a bank, NBFC or with a financier? We help you release pledged gold in Delhi, settle the loan and keep the difference.",
  bullets: ["Gold pledged with banks and NBFCs", "Gold pledged with local financiers", "Loan receipt / pawn ticket cases", "Full settlement help at our South Extension branch"],
  detailH2: "How Releasing Pledged Gold Works",
  paras: [
    "When gold sits in a loan, interest keeps growing while the gold earns nothing. If the gold's value today is more than the loan dues, releasing it and selling it can leave you with money in hand instead of a growing liability — and stop the risk of losing the gold entirely if the loan goes unpaid.",
    "The process is straightforward: bring your <strong>loan receipt or pawn ticket</strong> and one photo ID. We calculate the gold's value at the day's rate, go with the settlement figure the lender confirms, help you settle and release the gold, and buy it from you — you keep the difference between the value and the dues.",
    "If the loan amount turns out to be more than the gold's value, releasing may not benefit you, and we will tell you that clearly. There is no charge for the valuation or the advice, and no obligation. Please note: we help you settle a loan you already have — <strong>we do not offer loans or financial advice</strong>."
  ],
  faqs: [
    ["What documents do I need to release pledged gold?", "Your loan receipt / pawn ticket, one valid photo ID, and the lender's details. PAN is needed if the final transaction is ₹2 lakh or above."],
    ["What if the loan amount is more than my gold's value?", "Then releasing may not benefit you, and we will tell you that clearly. There is no obligation and no charge for the valuation or the advice."],
    ["How long does the release process take?", "It depends on the lender's release procedure — many gold loans can be settled and released the same day. Call us first and we'll plan it with you."],
    CORE_FAQS[4]
  ]
});
const ScrapGoldBuyerPage = make$1({
  cname: "Scrap Gold Buyer",
  slug: "scrap-gold-buyer",
  faqPrefix: "scrap",
  h1: "Scrap Gold Buyer in Delhi — Fair Scrap Gold Evaluation, On Screen",
  intro: "Scrap gold buying with on-screen German Karat Meter evaluation — broken bits, findings and workshop scrap valued by tested purity and weight at the day's rate.",
  bullets: ["Broken and damaged gold pieces of any kind", "Loose findings, clasps and odd gold bits", "Dental gold with gold content", "Mixed scrap — grouped and tested in front of you"],
  detailH2: "How Scrap Gold Is Priced",
  paras: [
    "Scrap gold is priced by tested purity and weight at the day's market rate — the same formula as jewellery. There is no separate lower 'scrap rate' at our counter; the German Karat Meter reading decides, and you watch it happen.",
    "Mixed scrap is handled openly: we group similar pieces, test representative items from each group in front of you, and weigh each group. You see every reading and every weight before you accept anything.",
    "There is no minimum quantity. Small amounts are tested and valued the same way — free of charge and with no obligation to sell."
  ],
  faqs: [
    ["How is scrap gold priced?", "By tested purity and weight, at the day's market rate — the same formula as jewellery. There is no separate lower 'scrap rate' at our counter; the Karat Meter reading decides."],
    ["Can I sell dental gold?", "Yes, if it has gold content. We test it in front of you; you're paid for the gold percentage it actually contains."],
    ["Is there a minimum quantity for scrap gold?", "No minimum. Small quantities are tested and valued the same way — free of charge and with no obligation to sell."],
    CORE_FAQS[1]
  ]
});
const SellBrokenGoldPage = make$1({
  cname: "Sell Broken Gold",
  slug: "sell-broken-gold",
  faqPrefix: "sbg",
  h1: "Sell Broken Gold Jewellery in Delhi — Broken Jewellery Buyer",
  intro: "Sell broken gold jewellery for cash — broken chains, single earrings and damaged pieces valued by purity and weight, not by condition.",
  bullets: ["Broken chains, bangles and bracelets", "Single earrings and unmatched pieces", "Damaged rings and pendants", "Pieces with missing stones"],
  detailH2: "Damage Does Not Reduce Gold Content",
  paras: [
    "A broken chain contains exactly as much gold as it did the day before it broke. At Bharat Gold Buyer, broken gold is paid by <strong>tested purity and weight</strong> — the same formula as intact jewellery — so damage does not reduce your payout.",
    "Single earrings, odd studs and unmatched pieces are accepted and valued on their own weight and purity. If a stone has fallen out of a broken ring, that simply means less non-gold material in the piece; any set diamonds are still evaluated separately.",
    "Testing on the German Karat Meter is free and non-destructive, and payment is made in the same visit once you accept."
  ],
  faqs: [
    ["Is broken gold paid at a lower rate?", "No. We pay by tested purity and weight — the same formula as intact jewellery. Damage does not reduce the gold content, so it does not reduce your payout."],
    ["I have only one earring of a pair. Can I sell it?", "Yes. Single earrings, odd studs and unmatched pieces are accepted and valued by their own weight and purity."],
    CORE_FAQS[1],
    CORE_FAQS[4]
  ]
});
const GoldExchangePage = make$1({
  cname: "Gold Exchange",
  slug: "gold-exchange",
  faqPrefix: "ge",
  h1: "Gold Exchange Service in Delhi — Exchange Old Gold for Its Full Value",
  intro: "Your old gold valued transparently and paid in full as cash, cheque or bank transfer. No forced purchase, no lock-in to any jeweller.",
  bullets: ["Old gold exchanged for full metal value", "Broken and old-fashioned pieces accepted", "Value paid to you — spend it anywhere", "Same transparent Karat Meter valuation as a sale"],
  detailH2: "Exchange Without the Lock-In",
  paras: [
    "A jeweller's exchange offer usually comes with a condition: the value must be spent in that same store, often with making charges and deductions along the way. Bharat Gold Buyer works differently — we are a buyer, not a showroom. Your old gold is valued transparently and the full amount is <strong>paid to you</strong>, so you can use it anywhere, including at any jeweller you choose for new jewellery.",
    "The valuation is exactly like a sale: German Karat Meter-tested purity × weight × the day's market rate, shown to you line by line, with proper documentation and a receipt.",
    "Broken and old-fashioned gold is valued by the same formula — exchange value depends on metal content, not condition or design."
  ],
  faqs: [
    ["Do I have to buy new jewellery to exchange my gold here?", "No. We are a gold buyer: your old gold's value is paid to you as cash, cheque or bank transfer. You can use it anywhere — with no purchase condition from us."],
    ["How is exchange value calculated?", "Exactly like a sale: tested purity × weight × the day's market rate, shown to you line by line, with documentation and a receipt."],
    CORE_FAQS[4],
    CORE_FAQS[9]
  ]
});
const InstantCashPage = make$1({
  cname: "Instant Cash for Gold",
  slug: "instant-cash-for-gold",
  faqPrefix: "icf",
  h1: "Instant Cash for Gold in Delhi — On-Spot Payment in One Visit",
  intro: "Instant cash for gold in South Delhi — on-spot cash payment, cheque or instant bank transfer in the same visit, once you accept our offer.",
  bullets: ["Payment in the same visit, at the counter", "Cash, cheque or bank transfer — your choice", "Free testing and valuation before you decide", "Proper receipt for every transaction"],
  detailH2: "How Fast Is 'Instant' — Really?",
  paras: [
    "Once you accept the valuation, payment is made <strong>in the same visit</strong>: cash at the counter, a cheque, or a bank transfer initiated in front of you. Testing, valuation and payment together usually take a single short visit.",
    "Bank transfer is available for any amount and is a sensible choice for larger transactions, so you carry no cash at all. You receive the transfer confirmation and a proper receipt before you leave.",
    "If you accept a valuation but prefer to be paid later, note that gold rates change daily — a later sale is valued at that day's rate. Most customers complete everything in one visit."
  ],
  faqs: [
    ["How fast is 'instant' — really?", "Once you accept the valuation, payment is made in the same visit: cash at the counter, cheque, or a bank transfer initiated in front of you."],
    ["Is bank transfer available for all amounts?", "Yes. Bank transfer is available for any transaction, and recommended for larger ones. You receive the transfer confirmation and a proper receipt before you leave."],
    ["Do I get any document for the payment?", "Yes — every sale is completed with documentation and a receipt recording what was sold, its tested purity and weight, and the amount paid."],
    CORE_FAQS[0]
  ]
});
const GoldCoinBuyerDelhiPage = make$1({
  cname: "Gold Coin Buyer in Delhi",
  slug: "gold-coin-buyer-in-delhi",
  faqPrefix: "gcb",
  h1: "Gold Coin Buyer in Delhi — Sell Gold Coins at Our South Extension Branch",
  intro: "Gold coin buyer in South Delhi — bank, investment, temple and commemorative gold coins valued by weight, tested purity and the day's market rate, in front of you.",
  bullets: ["Bank and investment gold coins of all weights", "Temple and commemorative gold coins", "Gold coins in sealed packing or loose", "Silver coins and gold/silver bars also bought"],
  detailH2: "How Gold Coins Are Valued",
  paras: [
    "A gold coin's value is its metal: <strong>weight × tested purity × the day's market rate</strong>. Coins are the most standardised gold you can own — most are struck at 24K (99.9%) or 22K (91.6%) — but the German Karat Meter still confirms the purity of every coin on screen before we quote, so you are never asked to trust a stamp or a packet.",
    "Sealed bank packing and purchase bills are helpful, but loose coins are accepted in exactly the same way after the free test. Temple and commemorative coins are valued on metal content, just like investment coins. If a coin turns out to be plated, the test will show it and we will tell you honestly — the test is free either way.",
    'Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. For silver coins and bars, see our <a href="/sell-coins">sell gold & silver coins</a> page — both are handled at the same counter.'
  ],
  faqs: [
    ["Do you pay extra for sealed-pack or branded coins?", "We pay for the gold itself — weight and tested purity at the day's rate. Sealed packing and bills help confirm what a coin is, but the metal content decides the figure."],
    ["Can I sell a single small coin?", "Yes. There is no minimum quantity — a single coin is tested and valued the same way as a full set, free of charge."],
    CORE_FAQS[4],
    CORE_FAQS[9]
  ]
});
const SilverBuyerDelhiPage = make$1({
  cname: "Silver Buyer in Delhi",
  slug: "silver-buyer-in-delhi",
  faqPrefix: "svb",
  h1: "Silver Buyer in Delhi — Sell Silver Jewellery, Utensils & Articles in South Extension",
  intro: "Silver buyer in South Delhi — silver jewellery, utensils, pooja articles and coins weighed in front of you and valued by silver content at the day's rate.",
  bullets: ["Silver jewellery — bangles, anklets, chains, rings", "Silver utensils, plates, bowls and pooja articles", "Silver coins, bars and gift items", "Tarnished, blackened or broken silver accepted"],
  detailH2: "How Silver Is Valued at Our Counter",
  paras: [
    "Silver is valued by its content: the item is weighed in front of you, its purity grade is checked, and the day's silver rate is applied with the calculation explained. Sterling silver (92.5%) and lower traditional grades are both accepted — the grade simply decides the per-gram figure, and you see which grade your item was valued at.",
    "Tarnish changes nothing. Blackened or dull silver is the same metal underneath, and broken pieces are valued by content and weight, not condition. Complete pooja sets, utensils and articles are weighed piece by piece so you can follow every figure.",
    'Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. Testing and valuation are free with no obligation — the full service is described on our <a href="/sell-silver">cash for silver</a> page.'
  ],
  faqs: [
    ["Do you buy silver that is not hallmarked?", "Yes. Most household silver carries no hallmark. We check the purity grade at the counter and value the item by its actual silver content."],
    ["Is tarnished silver worth less?", "No. Tarnish is surface oxidation only; the silver underneath is unchanged, and content is what you are paid for."],
    CORE_FAQS[4],
    CORE_FAQS[9]
  ]
});
const DiamondBuyerDelhiPage = make$1({
  cname: "Diamond Buyer in Delhi",
  slug: "diamond-buyer-in-delhi",
  faqPrefix: "dmb",
  h1: "Diamond Buyer in Delhi — Sell Diamond Jewellery in South Extension",
  intro: "Diamond buyer in South Delhi — solitaires, rings and set diamond jewellery evaluated carefully on the 4Cs, with the gold setting valued separately and added.",
  bullets: ["Diamond solitaires and engagement rings", "Diamond earrings, pendants, bracelets and sets", "Certified and uncertified diamonds", "Loose diamonds and diamond-studded gold jewellery"],
  detailH2: "How Diamond Resale Value Is Decided",
  paras: [
    "A diamond's resale value rests on the 4Cs — <strong>cut, colour, clarity and carat weight</strong> — judged against current demand for that grade and size. At Bharat Gold Buyer, trained staff evaluate each stone carefully and explain the grading to you, so the offer is something you can follow rather than a number you must take on faith.",
    "The setting is never ignored: the gold or platinum metal is tested on the German Karat Meter, weighed separately, and its value is <strong>added</strong> to the diamond figure. A certificate speeds up the evaluation, but uncertified stones are graded and accepted in the same way.",
    'When you accept, payment is made in the same visit by cash, cheque or bank transfer, with proper documentation and a receipt. Evaluation is free and there is no obligation to sell — see our <a href="/sell-diamonds">cash for diamond</a> page for the service in full.'
  ],
  faqs: [
    ["Do uncertified diamonds fetch less?", "A certificate makes grading quicker to confirm, but an uncertified diamond is still graded on the same 4Cs by our staff and valued on the stone itself."],
    ["Can I sell just the diamond and keep the ring setting?", "In most set jewellery the stone and setting are valued together as one piece. Bring the item in — we will explain the figures for the stone and the metal separately before you decide."],
    CORE_FAQS[0],
    CORE_FAQS[4]
  ]
});
const SellGoldNearMePage = make$1({
  cname: "Sell Gold Near Me",
  slug: "sell-gold-near-me",
  faqPrefix: "sgnm",
  h1: "Sell Gold Near Me — Selling Gold Locally in South Delhi, Done Properly",
  intro: "Searching 'sell gold near me' in South Delhi? What matters is not the nearest counter but the fairest one — machine testing, the day's rate and payment in the same visit.",
  bullets: ["One established branch in South Extension, South Delhi", "German Karat Meter testing in front of you — free", "Valuation at the day's rate, calculation shown", "Instant payment by cash, cheque or bank transfer"],
  detailH2: "Near You — and Worth the Short Trip",
  paras: [
    "Bharat Gold Buyer has one branch: Wazir Nagar, South Extension Part I, close to the South Extension metro station (Pink Line) and open all 7 days, 10 AM – 8 PM. For South Extension, Lajpat Nagar, Defence Colony, Greater Kailash, Kotla Mubarakpur, Saket and Hauz Khas, that is a genuinely local buyer; for the rest of South Delhi it is one short metro ride or drive.",
    `Why method beats distance: a buyer five minutes closer who tests by touchstone and quotes one unexplained figure can cost you far more than a short trip saves. At our counter the purity shows on a screen, the scale sits in front of you, and the day's rate is stated before the calculation — you can verify every number on your own phone. Our <a href="/gold-buyer-near-me">gold buyer near me</a> guide lists the five tests any nearby buyer should pass.`,
    "Testing and valuation are free with no obligation. If you accept, payment is completed in the same visit with proper documentation and a receipt; if you don't, your gold goes home with you, undamaged by the non-destructive test."
  ],
  faqs: [
    ["Where can I sell gold near me in South Delhi?", "At a dedicated buyer with machine testing and documented payment. Our single branch is at Wazir Nagar, South Extension Part I, near the South Extension metro station (Pink Line), open all 7 days."],
    ["Should I sell to the closest buyer or compare first?", "Compare — testing is free at genuine buyers. Note your exact purity and net weight, then compare final payable amounts the same day, since rates move daily."],
    CORE_FAQS[9],
    CORE_FAQS[4]
  ]
});
const SellInheritedGoldPage = make$1({
  cname: "Sell Inherited Gold",
  slug: "sell-inherited-gold",
  faqPrefix: "sih",
  h1: "Sell Inherited Gold Jewellery in Delhi — Estate & Family Gold, Handled Carefully",
  intro: "Sell inherited gold jewellery in South Delhi — a parent's or grandparent's sets valued piece by piece by tested purity and weight, with the documents and family points explained.",
  bullets: ["Inherited necklaces, bangles, chains and complete sets", "Estate gold with or without purchase bills", "Piece-by-piece valuation the family can follow", "Old, broken or out-of-fashion inherited pieces"],
  detailH2: "Selling Inherited Gold — What to Know Before You Visit",
  paras: [
    `Inherited gold is usually old, often unhallmarked, and rarely has a purchase bill — none of that is a problem. Value is decided by the German Karat Meter test and the scale: <strong>tested purity × weight × the day's market rate</strong>, the same formula as any other gold. Age and design do not reduce metal value. Our <a href="/sell-old-gold">sell old gold</a> page and the <a href="/old-gold-buyer-in-delhi">old gold buyer guide</a> explain the valuation in more detail.`,
    "<strong>Documents and family consent:</strong> bring your own valid photo ID (and PAN if the sale may cross ₹2 lakh). Because inherited pieces can belong to several family members, it is sensible — and we recommend — that the family agrees on the sale before you visit, and that the person selling is the rightful owner or is authorised by the other heirs. If ownership of an estate is disputed or still under legal process, please settle that first; this page is general information only, not legal advice — for a disputed estate, consult a lawyer.",
    'We value inherited sets <strong>piece by piece</strong>, in front of you, so every family member can see how each item was treated — set diamonds are evaluated separately and added, and non-gold parts are explained openly. Take the written figures home and discuss them before deciding if you prefer; testing is free and there is no obligation. When the family does decide to sell, payment is made in the same visit by cash, cheque or bank transfer, with a proper invoice. Our blog guide on <a href="/blog-sell-inherited-gold-jewellery">selling inherited gold jewellery</a> walks through the steps in order.'
  ],
  faqs: [
    ["Can I sell inherited gold without the original purchase bill?", "Yes. Most inherited gold has no bill. Your own photo ID is enough (PAN above ₹2 lakh); the machine test decides purity and value."],
    ["Do all heirs need to be present to sell inherited gold?", "The seller must be the rightful owner of the items, or authorised by the other heirs. We recommend the family agrees on the sale beforehand; if an estate is disputed or under legal process, settle that first — for that, consult a lawyer."],
    ["Can the family get a valuation first and decide later?", "Yes. We value inherited sets piece by piece, free of charge, and you can take the figures home to discuss. There is no obligation to sell."],
    CORE_FAQS[4]
  ]
});
function GoldRatePage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Gold Rate Today", null]] }),
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Gold Rate Today" }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Gold Rate Today in Delhi — and How Your Payout Is Calculated" }),
      /* @__PURE__ */ jsxs("p", { className: "sec-desc", children: [
        "Gold rates change every day, so we do not print a stale number on this page. Call us on ",
        /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
        " for today's live gold buying rate — then use the formula below to verify any buyer's calculation, including ours."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "content-page", style: { marginTop: "26px" }, children: [
        /* @__PURE__ */ jsx("h2", { children: "The Formula" }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Payout = net weight of pure gold × today's rate per gram of pure gold." }),
          " Your item's weight is converted to pure-gold weight using its tested purity, and that pure weight is multiplied by the day's rate."
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "Purity Table (BIS)" }),
        /* @__PURE__ */ jsxs("table", { className: "rate-table", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Karat" }),
            /* @__PURE__ */ jsx("th", { children: "Purity" }),
            /* @__PURE__ */ jsx("th", { children: "Common use" })
          ] }) }),
          /* @__PURE__ */ jsxs("tbody", { children: [
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { children: "24K" }),
              /* @__PURE__ */ jsx("td", { children: "99.9%" }),
              /* @__PURE__ */ jsx("td", { children: "Coins and bars" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { children: "22K" }),
              /* @__PURE__ */ jsx("td", { children: "91.6%" }),
              /* @__PURE__ */ jsx("td", { children: "Classic Indian jewellery (hallmark 916)" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { children: "18K" }),
              /* @__PURE__ */ jsx("td", { children: "75.0%" }),
              /* @__PURE__ */ jsx("td", { children: "Diamond jewellery (hallmark 750)" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { children: "14K" }),
              /* @__PURE__ */ jsx("td", { children: "58.5%" }),
              /* @__PURE__ */ jsx("td", { children: "Light everyday jewellery" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "A Worked Example (Illustrative Numbers Only)" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Suppose — ",
          /* @__PURE__ */ jsx("strong", { children: "purely as an illustration, not a quote" }),
          " — the day's pure-gold rate is ₹7,500 per gram, and you bring a 22K bangle weighing 12 grams. Pure-gold weight = 12 × 0.916 = 10.992 g. Payout = 10.992 × ₹7,500 = ",
          /* @__PURE__ */ jsx("strong", { children: "₹82,440" }),
          ". The actual rate on the day you visit will be different — call us for today's figure, and watch the same calculation done in front of you at the counter after a free German Karat Meter test."
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "Why We Don't Publish a Fixed Rate Here" }),
        /* @__PURE__ */ jsx("p", { children: "The rate follows the international gold price and the rupee–dollar exchange rate, and moves daily — sometimes within the day. Any rate printed on a website would mislead someone within hours. An honest buyer states the day's rate at the counter, shows you the purity and weight, and lets you verify the multiplication yourself." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-gold-bg", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "How It Works" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "How to Sell Your Gold in 3 Easy Steps" }),
      /* @__PURE__ */ jsx(ProcessSteps, {})
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "FAQs" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Rate Questions" }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs: [CORE_FAQS[7], CORE_FAQS[2]], prefix: "rate" }),
      /* @__PURE__ */ jsx("p", { style: { textAlign: "center", marginTop: "24px" }, children: /* @__PURE__ */ jsxs("a", { className: "btn-gold", href: `tel:${PHONE}`, children: [
        "📞 Call for Today's Rate — ",
        PHONE_D
      ] }) })
    ] }) })
  ] });
}
function make(area, neighbourhoods, reach, extraPara, faqExtra) {
  return function Page() {
    return /* @__PURE__ */ jsx(
      AreaPage,
      {
        area,
        intro: `Customers from ${area} sell gold, silver, diamonds and coins at Bharat Gold Buyer — our single branch in South Extension, New Delhi. Free German Karat Meter testing, a transparent valuation at the day's rate, and instant payment in the same visit.`,
        neighbourhoods,
        reach,
        extraPara,
        faqs: faqExtra,
        faqPrefix: "area-" + area.replace(/\s+/g, "-").toLowerCase()
      }
    );
  };
}
const DelhiPage = make("Delhi", ["South Delhi", "Central Delhi", "West Delhi", "East Delhi", "North Delhi"], "Our branch is in <strong>South Extension Part I, South Delhi</strong>, close to the South Extension metro station on the Pink Line and just off the Ring Road (Mahatma Gandhi Road). From most of South Delhi the branch is a short drive; from other parts of Delhi, the metro to South Extension station is usually the simplest route.", "Delhi customers often call us first for the day's rate, then travel in — the testing and valuation at the counter are free, so the trip is worth it for larger quantities.", [
  ["Do you have a branch in Delhi?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Delhi travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Delhi?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SouthDelhiPage = make("South Delhi", ["South Extension", "Lajpat Nagar", "Greater Kailash", "Defence Colony", "Saket", "Hauz Khas", "Kalkaji", "Malviya Nagar", "Kotla Mubarakpur"], "We are <strong>in South Delhi itself</strong> — at Wazir Nagar, South Extension Part I, minutes from Lajpat Nagar, Defence Colony and Greater Kailash, and close to the South Extension metro station (Pink Line). Most South Delhi neighbourhoods reach us within a short drive.", "Because we are your local South Delhi buyer, you can get a free valuation, go home and think it over, and return another day — testing costs nothing and there is no obligation.", [
  ["Do you have a branch in South Delhi?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from South Delhi travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from South Delhi?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SouthExtensionPage = make("South Extension", ["South Extension Part I", "South Extension Part II", "Wazir Nagar", "Kotla Mubarakpur"], "We are <strong>in South Extension Part I itself</strong> — at 1515, Upper Ground Floor, Wazir Nagar, on the South Extension–Kotla Mubarakpur border. If you live in South Extension, you can simply walk in; the South Extension metro station (Pink Line) is the nearest station.", "This is our home neighbourhood and our only branch — the address on this page is the shop itself, not a collection point.", [
  ["Do you have a branch in South Extension?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from South Extension travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from South Extension?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SouthExtensionPartIPage = make("South Extension Part I", ["Wazir Nagar", "Kotla Mubarakpur", "South Extension Part II", "Andrews Ganj"], "Our branch is <strong>in South Extension Part I</strong> — 1515, Upper Ground Floor, Wazir Nagar, Kotla Mubarakpur. Residents of Part I can walk in any day; the South Extension metro station (Pink Line) serves the area.", "If you are searching for a gold buyer in South Extension Part I, this branch is the shop you are looking for — one branch, at this address.", [
  ["Do you have a branch in South Extension Part I?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from South Extension Part I travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from South Extension Part I?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const LajpatNagarPage = make("Lajpat Nagar", ["Lajpat Nagar I", "Lajpat Nagar II", "Lajpat Nagar III", "Lajpat Nagar IV", "Amar Colony", "Vinobapuri"], "Lajpat Nagar adjoins South Extension — our branch at Wazir Nagar is a <strong>short drive or auto ride</strong> from Lajpat Nagar market areas, and the Pink Line connects Lajpat Nagar station to South Extension station in one stop.", "Many Lajpat Nagar customers combine a market trip with a free valuation at our counter — testing takes minutes and there is no obligation to sell.", [
  ["Do you have a branch in Lajpat Nagar?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Lajpat Nagar travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Lajpat Nagar?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const GreaterKailashPage = make("Greater Kailash", ["Greater Kailash I", "Greater Kailash II", "Chittaranjan Park", "Alaknanda", "Kailash Colony"], "Greater Kailash is a <strong>short drive</strong> from our South Extension branch via the Ring Road, and the metro (Magenta/Grey line connections to the Pink Line) also links the area to South Extension station.", "For larger family sets, call ahead for the day's rate — the free valuation at the counter will confirm the exact figure before you decide.", [
  ["Do you have a branch in Greater Kailash?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Greater Kailash travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Greater Kailash?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const DefenceColonyPage = make("Defence Colony", ["Defence Colony", "Lajpat Nagar", "Andrews Ganj", "Jangpura"], "Defence Colony sits right next to South Extension — our Wazir Nagar branch is a <strong>few minutes' drive</strong> away, just across the Ring Road side of Kotla Mubarakpur.", "Being this close, many Defence Colony customers get a free valuation first and decide at leisure — there is never any charge or obligation.", [
  ["Do you have a branch in Defence Colony?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Defence Colony travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Defence Colony?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SaketPage = make("Saket", ["Saket", "Malviya Nagar", "Pushp Vihar", "Sheikh Sarai", "Khirki Extension"], "From Saket, reach us by road via Malviya Nagar and Hauz Khas towards South Extension, or by metro — the Yellow Line to AIIMS connects to the Pink Line for <strong>South Extension station</strong>, a short walk/auto ride from our branch.", "The drive is worth it for the machine-tested valuation: purity on screen, the day's rate stated, and payment in the same visit.", [
  ["Do you have a branch in Saket?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Saket travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Saket?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const KotlaMubarakpurPage = make("Kotla Mubarakpur", ["Wazir Nagar", "Kotla Mubarakpur", "South Extension Part I", "Bhishma Pitamah Marg area"], "Our branch is <strong>in Kotla Mubarakpur itself</strong> — at Wazir Nagar, South Extension Part I. If you live in Kotla, we are your neighbourhood gold buyer; simply walk in any day between 10 AM and 8 PM.", "This page describes our actual locality — the branch address and this area are the same place.", [
  ["Do you have a branch in Kotla Mubarakpur?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Kotla Mubarakpur travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Kotla Mubarakpur?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const HauzKhasPage = make("Hauz Khas", ["Hauz Khas Village", "Hauz Khas Enclave", "Safdarjung Enclave", "Green Park", "SDA Market area"], "Hauz Khas reaches South Extension by a <strong>short drive</strong> across South Delhi, or by metro — the Yellow Line to AIIMS, then the Pink Line one stop to South Extension station.", "Call for the day's rate before you set out, and the free counter valuation will confirm your figure in minutes.", [
  ["Do you have a branch in Hauz Khas?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Hauz Khas travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Hauz Khas?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const NehruPlacePage = make("Nehru Place", ["Nehru Place", "Kalkaji", "Okhla", "East of Kailash", "Sant Nagar"], "From Nehru Place, our branch is a <strong>short drive</strong> via Lajpat Nagar towards South Extension, or by metro — the Violet Line to Lajpat Nagar connects to the Pink Line for South Extension station.", "Office-goers from Nehru Place often visit after work — we are open until 8 PM, all 7 days.", [
  ["Do you have a branch in Nehru Place?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Nehru Place travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Nehru Place?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const KalkajiPage = make("Kalkaji", ["Kalkaji", "Govindpuri", "Tughlakabad Extension", "CR Park", "Alaknanda"], "Kalkaji is a <strong>short drive</strong> from South Extension via Lajpat Nagar, and the Violet Line (Kalkaji Mandir station) to Lajpat Nagar plus the Pink Line brings you to South Extension station by metro.", "Bring your ID and your items — testing, valuation and payment are all completed in a single visit.", [
  ["Do you have a branch in Kalkaji?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Kalkaji travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Kalkaji?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const MalviyaNagarPage = make("Malviya Nagar", ["Malviya Nagar", "Shivalik", "Begumpur", "Khirki Extension", "Saket"], "From Malviya Nagar, drive via Hauz Khas towards South Extension, or take the Yellow Line (Malviya Nagar station) to AIIMS and change to the Pink Line for <strong>South Extension station</strong>.", "We are open all 7 days until 8 PM, so an evening visit after the day's work is easy to plan.", [
  ["Do you have a branch in Malviya Nagar?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Malviya Nagar travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Malviya Nagar?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const CrParkPage = make("CR Park", ["Chittaranjan Park", "Greater Kailash II", "Alaknanda", "Kalkaji", "Nehru Enclave area"], "CR Park is a <strong>short drive</strong> from our branch via Greater Kailash II and Lajpat Nagar. By metro, Nehru Enclave and Greater Kailash stations (Magenta Line) serve CR Park — change at Kalkaji Mandir to the Violet Line for Lajpat Nagar, then the Pink Line one stop to <strong>South Extension station</strong>.", "CR Park families often bring heirloom sets bought over decades — bring them in for a free on-screen valuation; old gold is paid by tested purity and weight, never by age.", [
  ["Do you have a branch in CR Park?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from CR Park travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from CR Park?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const GreenParkPage = make("Green Park", ["Green Park", "Green Park Extension", "Hauz Khas", "Safdarjung Enclave", "Yusuf Sarai"], "Green Park sits just across Aurobindo Marg from South Extension's side of the Ring Road — a <strong>short drive</strong> via AIIMS. By metro, Green Park station (Yellow Line) to INA, then the Pink Line one stop to <strong>South Extension station</strong>.", "Many Green Park customers walk the valuation first and decide later — testing is free, takes minutes, and there is no obligation to sell.", [
  ["Do you have a branch in Green Park?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Green Park travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Green Park?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SaritaViharPage = make("Sarita Vihar", ["Sarita Vihar", "Jasola Vihar", "Madanpur Khadar", "Kalindi Kunj side", "Harkesh Nagar"], "From Sarita Vihar, drive via Mathura Road and Ashram to the Ring Road for South Extension, or take the Violet Line from <strong>Sarita Vihar station</strong> to Lajpat Nagar and change to the Pink Line for <strong>South Extension station</strong>.", "Call for the day's rate before you set out — the free counter valuation confirms the exact figure, and payment is completed in the same visit if you accept.", [
  ["Do you have a branch in Sarita Vihar?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Sarita Vihar travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Sarita Vihar?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const OkhlaPage = make("Okhla", ["Okhla Industrial Estate", "Jamia Nagar", "Sukhdev Vihar", "New Friends Colony", "Harkesh Nagar"], "From Okhla, drive via Mathura Road and Ashram Chowk to the Ring Road for South Extension. By metro, Okhla NSIC, Sukhdev Vihar and Jamia Millia Islamia stations (Magenta Line) connect via Kalkaji Mandir and Lajpat Nagar to <strong>South Extension station</strong> (Pink Line).", "Factory and office staff from the Okhla industrial area often visit after work — we are open until 8 PM, all 7 days, and testing takes only minutes.", [
  ["Do you have a branch in Okhla?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Okhla travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Okhla?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const JasolaPage = make("Jasola", ["Jasola Vihar", "Jasola District Centre", "Sarita Vihar", "Apollo Hospital area", "Shaheen Bagh side"], "Jasola is served by <strong>Jasola Apollo station</strong> (Violet Line) — ride to Lajpat Nagar and change to the Pink Line for <strong>South Extension station</strong>. By road, Mathura Road via Sarita Vihar and Ashram brings you to the Ring Road and South Extension.", "If you are visiting Apollo Hospital or the District Centre, our branch is one metro ride away — a free valuation fits easily into the same trip.", [
  ["Do you have a branch in Jasola?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Jasola travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Jasola?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const BadarpurPage = make("Badarpur", ["Badarpur", "Badarpur Border", "Molarband", "Jaitpur", "Meethapur", "Tughlakabad side"], "Badarpur Border station (Violet Line) connects directly towards the city — ride to Lajpat Nagar and change to the Pink Line for <strong>South Extension station</strong>. By road, Mathura Road runs straight via Ashram to the Ring Road and South Extension.", "For larger quantities, call ahead for the day's rate — testing and valuation at the counter are free, so the trip is worth making even if you only want the number first.", [
  ["Do you have a branch in Badarpur?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Badarpur travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Badarpur?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const KhanpurPage = make("Khanpur", ["Khanpur", "Khanpur Village", "Madangir", "Ambedkar Nagar", "Dakshinpuri", "Devli side"], "Khanpur has no metro station of its own — the nearest are <strong>Malviya Nagar and Saket</strong> (Yellow Line), a short auto or bus ride via MB Road; from INA, the Pink Line runs one stop to <strong>South Extension station</strong>. By road, MB Road via Saket and Malviya Nagar leads to Hauz Khas and South Extension.", "Bring your ID and your items — testing, valuation and payment are all completed in a single visit, so one trip is all it takes.", [
  ["Do you have a branch in Khanpur?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Khanpur travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Khanpur?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SangamViharPage = make("Sangam Vihar", ["Sangam Vihar", "Tigri", "Deoli", "Khanpur", "MB Road corridor"], "From Sangam Vihar, MB Road via Khanpur and Saket is the direct road route to Malviya Nagar, Hauz Khas and South Extension. The nearest metro stations are <strong>Saket and Malviya Nagar</strong> (Yellow Line) on one side and Tughlakabad (Violet Line) on the other — from INA or Lajpat Nagar, the Pink Line brings you to <strong>South Extension station</strong>.", "We are open all 7 days until 8 PM — plan the visit after the day's work, and complete testing, valuation and payment in one trip.", [
  ["Do you have a branch in Sangam Vihar?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Sangam Vihar travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Sangam Vihar?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const ChiragDelhiPage = make("Chirag Delhi", ["Chirag Delhi", "Chirag Enclave", "Greater Kailash II", "Sheikh Sarai", "Panchsheel Park side"], "Chirag Delhi has its own station on the <strong>Magenta Line</strong> — change at Kalkaji Mandir to the Violet Line for Lajpat Nagar, then the Pink Line one stop to <strong>South Extension station</strong>. By road, the Outer Ring Road via Lajpat Nagar is the straightforward drive.", "Chirag Delhi customers are closer than they think — the free valuation takes minutes, and there is never any charge or obligation if you decide not to sell.", [
  ["Do you have a branch in Chirag Delhi?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Chirag Delhi travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Chirag Delhi?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const SheikhSaraiPage = make("Sheikh Sarai", ["Sheikh Sarai Phase I", "Sheikh Sarai Phase II", "Triveni Complex area", "Malviya Nagar", "Khirki Extension", "Chirag Delhi side"], "From Sheikh Sarai, drive via Press Enclave Road and Hauz Khas towards South Extension, or via Chirag Delhi to the Outer Ring Road. The nearest metro stations are <strong>Malviya Nagar</strong> (Yellow Line) and <strong>Chirag Delhi</strong> (Magenta Line) — both connect onward to <strong>South Extension station</strong> (Pink Line).", "For a full family set, call ahead and we will keep time aside — testing and valuation are free, and payment follows in the same visit if you accept.", [
  ["Do you have a branch in Sheikh Sarai?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Sheikh Sarai travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Sheikh Sarai?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const PanchsheelParkPage = make("Panchsheel Park", ["Panchsheel Park", "Panchsheel Enclave", "Shahpur Jat", "Siri Fort area", "Soami Nagar", "Hauz Khas side"], "Panchsheel Park is a <strong>short drive</strong> from our branch via Siri Fort Road and Aurobindo Marg to AIIMS and the Ring Road. By metro, Green Park and Hauz Khas stations (Yellow Line) connect at INA to the Pink Line for <strong>South Extension station</strong>.", "Being this close, many Panchsheel Park customers get a free valuation first and decide at leisure — there is never any charge or obligation.", [
  ["Do you have a branch in Panchsheel Park?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Panchsheel Park travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Panchsheel Park?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
const VasantKunjPage = make("Vasant Kunj", ["Vasant Kunj Sectors A–D", "Vasant Kunj Enclave", "Masoodpur", "Kishangarh", "Mahipalpur side", "Rajokri side"], "From Vasant Kunj, drive via Nelson Mandela Marg and Vasant Vihar to the Ring Road, which runs past Munirka and Bhikaji Cama Place to South Extension. By metro, <strong>Chhatarpur station</strong> (Yellow Line) to INA, then the Pink Line one stop to <strong>South Extension station</strong>.", "The drive across the Ring Road is worth it for the machine-tested valuation: purity on screen, the day's rate stated, and payment in the same visit.", [
  ["Do you have a branch in Vasant Kunj?", "No — our only branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Customers from Vasant Kunj travel to us there, and this page exists to help you reach that branch. We never claim a branch we don't have."],
  ["Can I get an estimate on call before travelling from Vasant Kunj?", `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat (from a hallmark or bill, if you have one) and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  CORE_FAQS[1],
  CORE_FAQS[4]
]);
function blogPostSchemas(b) {
  return [
    breadcrumbLd([["Home", ""], ["Blog", "blog"], [b.h1, b.slug]]),
    {
      "@type": "BlogPosting",
      headline: b.h1,
      description: b.desc,
      image: DOMAIN + b.img,
      datePublished: b.date,
      dateModified: b.date,
      author: { "@id": DOMAIN + "/#localbusiness" },
      publisher: { "@id": DOMAIN + "/#localbusiness" },
      mainEntityOfPage: DOMAIN + "/" + b.slug
    }
  ];
}
function blogBody(paras) {
  return paras.map((p, i) => {
    if (p.startsWith("## ")) return /* @__PURE__ */ jsx("h2", { children: p.slice(3) }, i);
    if (p.startsWith("**") && p.indexOf("**", 2) > 0) {
      const end = p.indexOf("**", 2);
      const bold = p.slice(2, end);
      const rest = p.slice(end + 2);
      return /* @__PURE__ */ jsxs("p", { children: [
        /* @__PURE__ */ jsx("strong", { children: bold }),
        /* @__PURE__ */ jsx("span", { dangerouslySetInnerHTML: { __html: rest } })
      ] }, i);
    }
    return /* @__PURE__ */ jsx("p", { dangerouslySetInnerHTML: { __html: p } }, i);
  });
}
function BlogPostPage({ blog: b }) {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Blog", "blog"], [b.h1, null]] }),
    /* @__PURE__ */ jsxs("div", { className: "blog-body", children: [
      /* @__PURE__ */ jsxs("div", { className: "blog-cat", children: [
        b.cat,
        " · ",
        b.date,
        " · ",
        b.read
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "sec-title", children: b.h1 }),
      /* @__PURE__ */ jsx(
        SkeletonImg,
        {
          src: b.img,
          alt: `${b.h1} — Bharat Gold Buyer, South Extension, Delhi`,
          className: "skel-auto",
          style: { width: "100%", borderRadius: "14px", margin: "14px 0 22px" },
          eager: true
        }
      ),
      blogBody(b.paras),
      /* @__PURE__ */ jsx("p", { style: { marginTop: "26px" }, children: /* @__PURE__ */ jsxs("a", { className: "btn-gold", href: `tel:${PHONE}`, children: [
        "📞 Get a Free Valuation — ",
        PHONE_D
      ] }) }),
      /* @__PURE__ */ jsx("p", { style: { marginTop: "14px" }, children: /* @__PURE__ */ jsx("a", { href: "/blog", children: "← Back to all articles" }) })
    ] })
  ] }) });
}
function BlogIndexPage() {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Blog", null]] }),
    /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Our Blog" }),
    /* @__PURE__ */ jsx("h1", { className: "sec-title", children: "Gold Selling Tips & Guides" }),
    /* @__PURE__ */ jsx("p", { className: "sec-desc", children: "Honest, practical guides to help you sell gold, silver and diamonds with confidence — written by the Bharat Gold Buyer team at South Extension, Delhi." }),
    BLOGS.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { icon: "📝", title: "Articles coming soon", text: "We are writing new gold-selling guides — check back shortly, or call us with your question." }) : /* @__PURE__ */ jsx("div", { className: "blog-grid", children: BLOGS.map((b) => /* @__PURE__ */ jsxs("a", { className: "blog-card", href: "/" + b.slug, children: [
      /* @__PURE__ */ jsx(SkeletonImg, { className: "blog-thumb", src: b.img, alt: b.h1 }),
      /* @__PURE__ */ jsx("div", { className: "blog-cat", children: b.cat }),
      /* @__PURE__ */ jsx("h3", { children: b.h1 }),
      /* @__PURE__ */ jsx("p", { children: b.desc }),
      /* @__PURE__ */ jsxs("span", { children: [
        b.date,
        " · ",
        b.read
      ] })
    ] }, b.slug)) })
  ] }) });
}
function PrivacyPage() {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Privacy Policy", null]] }),
    /* @__PURE__ */ jsxs("div", { className: "content-page", children: [
      /* @__PURE__ */ jsx("h1", { children: "Privacy Policy" }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("em", { children: "Last updated: 18 November 2026" }) }),
      /* @__PURE__ */ jsxs("p", { children: [
        "This Privacy Policy explains how ",
        NAME,
        ' ("we", "us") collects, uses and protects your information when you use ',
        DOMAIN,
        " or sell gold, silver, diamonds or coins at our store."
      ] }),
      /* @__PURE__ */ jsx("h2", { children: "Information We Collect" }),
      /* @__PURE__ */ jsx("p", { children: "When you submit an enquiry form, we collect your name, phone number and what you wish to sell, solely to respond to your enquiry. When you sell at our store, we are required by law to record KYC details (photo ID, and PAN for transactions of ₹2 lakh and above) and transaction particulars on your invoice." }),
      /* @__PURE__ */ jsx("h2", { children: "How We Use It" }),
      /* @__PURE__ */ jsx("p", { children: "To respond to enquiries, complete your transaction, issue invoices, and meet legal and regulatory obligations. We do not sell your personal information to third parties, and we do not send marketing messages without your consent." }),
      /* @__PURE__ */ jsx("h2", { children: "Cookies & Analytics" }),
      /* @__PURE__ */ jsx("p", { children: "This website uses Google Tag Manager / analytics cookies to understand aggregate usage. You may disable cookies in your browser settings." }),
      /* @__PURE__ */ jsx("h2", { children: "Data Security & Retention" }),
      /* @__PURE__ */ jsx("p", { children: "Transaction records are retained as required by Indian law. Enquiry data is kept only as long as needed to serve your request." }),
      /* @__PURE__ */ jsx("h2", { children: "Contact" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "For any privacy question, email ",
        /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }),
        " or call ",
        /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
        "."
      ] })
    ] })
  ] }) });
}
function TermsPage() {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Terms & Conditions", null]] }),
    /* @__PURE__ */ jsxs("div", { className: "content-page", children: [
      /* @__PURE__ */ jsx("h1", { children: "Terms & Conditions" }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("em", { children: "Last updated: 18 November 2026" }) }),
      /* @__PURE__ */ jsx("h2", { children: "1. Our Services" }),
      /* @__PURE__ */ jsxs("p", { children: [
        NAME,
        " purchases gold, silver, diamond jewellery and gold/silver coins directly from individuals at our physical store at ",
        ADDRESS_LINE,
        ". Purity testing is performed on-site using a German Karat Meter machine, and pricing is offered based on the live market rate, tested purity and weight at the time of your visit."
      ] }),
      /* @__PURE__ */ jsx("h2", { children: "2. Valuations" }),
      /* @__PURE__ */ jsx("p", { children: "Testing and valuation are free and carry no obligation to sell. Any figure mentioned in an enquiry response is indicative; the final offer is made in person after testing and may vary with the live rate." }),
      /* @__PURE__ */ jsx("h2", { children: "3. Eligibility & ID" }),
      /* @__PURE__ */ jsx("p", { children: "You must be at least 21 years old, provide a valid government photo ID, and a PAN card for transactions of ₹2 lakh and above. You confirm that any item you sell is lawfully owned by you." }),
      /* @__PURE__ */ jsx("h2", { children: "4. Payment" }),
      /* @__PURE__ */ jsx("p", { children: "On acceptance of our offer, payment is made instantly by cash, cheque or bank transfer, with an invoice. Completed transactions are final, subject to applicable law." }),
      /* @__PURE__ */ jsx("h2", { children: "5. Website Content" }),
      /* @__PURE__ */ jsx("p", { children: "Content on this website, including any discussion of gold rates, is general information. Live rates change daily; the rate applicable to your transaction is the rate at the time of your in-store valuation." }),
      /* @__PURE__ */ jsx("h2", { children: "6. Jurisdiction" }),
      /* @__PURE__ */ jsx("p", { children: "These terms are governed by the laws of India, and any disputes are subject to the jurisdiction of the courts in New Delhi, Delhi." }),
      /* @__PURE__ */ jsx("h2", { children: "7. Contact" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Email ",
        /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }),
        " or call ",
        /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
        "."
      ] })
    ] })
  ] }) });
}
const SITEMAP_LINKS = [
  ["", "Home"],
  ["about", "About Us"],
  ["what-we-buy", "What We Buy"],
  ["process", "How It Works"],
  ["why-choose-us", "Why Choose Us"],
  ["our-locations", "Our Locations / Branch"],
  ["gallery", "Gallery"],
  ["faq", "FAQs"],
  ["blog", "Blog"],
  ["contact", "Contact Us"],
  ...SERVICES,
  ["sell-gold", "Cash Against Gold"],
  ["cash-for-gold", "Cash for Gold"],
  ["sell-old-gold", "Sell Old Gold"],
  ["sell-broken-gold", "Sell Broken Gold Jewellery"],
  ["scrap-gold-buyer", "Scrap Gold Buyer"],
  ["gold-purity-testing", "Gold Purity Testing"],
  ["gold-valuation", "Gold Valuation"],
  ["gold-exchange", "Gold Exchange Service"],
  ["instant-cash-for-gold", "Instant Cash for Gold"],
  ["gold-coin-buyer-in-delhi", "Gold Coin Buyer in Delhi"],
  ["silver-buyer-in-delhi", "Silver Buyer in Delhi"],
  ["diamond-buyer-in-delhi", "Diamond Buyer in Delhi"],
  ["sell-gold-near-me", "Sell Gold Near Me"],
  ["sell-inherited-gold", "Sell Inherited Gold"],
  ["gold-buyer-near-me", "Gold Buyer Near Me"],
  ["best-gold-buyer-in-delhi", "Best Gold Buyer in Delhi"],
  ["old-gold-buyer-in-delhi", "Old Gold Buyer in Delhi"],
  ["where-to-sell-gold", "How & Where to Sell Gold"],
  ["safe-place-to-sell-gold", "Safe Place to Sell Gold"],
  ["cash-for-gold-in-south-delhi", "Cash for Gold in South Delhi"],
  ["sell-gold-jewellery-in-south-delhi", "Sell Gold Jewellery in South Delhi"],
  ...AREAS.map(([u, n]) => [u, `Gold Buyer in ${n}`]),
  ...BLOGS.map((b) => [b.slug, b.h1]),
  ["privacy-policy", "Privacy Policy"],
  ["terms-and-conditions", "Terms & Conditions"]
];
function SitemapPage() {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
    /* @__PURE__ */ jsx(Crumbs, { items: [["Home", ""], ["Sitemap", null]] }),
    /* @__PURE__ */ jsxs("div", { className: "content-page", children: [
      /* @__PURE__ */ jsx("h1", { children: "Sitemap" }),
      /* @__PURE__ */ jsx("ul", { children: SITEMAP_LINKS.map(([u, n]) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/" + u, children: n }) }, u + n)) })
    ] })
  ] }) });
}
function NotFoundPage() {
  return /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", style: { textAlign: "center" }, children: [
    /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "404" }),
    /* @__PURE__ */ jsx("h1", { className: "sec-title center", children: "This Page Couldn't Be Found" }),
    /* @__PURE__ */ jsx("p", { className: "sec-desc", style: { margin: "0 auto 26px" }, children: "The page may have moved. Here's where most people go:" }),
    /* @__PURE__ */ jsxs("div", { className: "cta-btns", style: { justifyContent: "center" }, children: [
      /* @__PURE__ */ jsx("a", { className: "btn-gold", href: "/", children: "Home" }),
      /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/sell-gold", children: "Cash Against Gold" }),
      /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/gold-rate-today", children: "Gold Rate Today" }),
      /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/contact", children: "Contact Us" })
    ] }),
    /* @__PURE__ */ jsxs("p", { style: { marginTop: "22px" }, children: [
      "Or call us: ",
      /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D })
    ] })
  ] }) });
}
const rel = {
  sell: ["/sell-gold", "Cash Against Gold", "Sell gold jewellery at our South Extension branch."],
  rate: ["/gold-rate-today", "Gold Rate Today", "The formula, purity table and a worked example."],
  near: ["/gold-buyer-near-me", "Gold Buyer Near Me", "How to choose a nearby buyer — and the red flags."],
  safe: ["/safe-place-to-sell-gold", "Safe Place to Sell Gold", "What makes a gold sale safe, step by step."],
  where: ["/where-to-sell-gold", "How & Where to Sell Gold", "Buyer types compared honestly, with a seller's checklist."],
  testing: ["/gold-purity-testing", "Gold Purity Testing", "Free German Karat Meter testing, explained."]
};
function GoldBuyerNearMePage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Gold Buyer Near Me", null]],
      eyebrow: "Gold Buyer Near Me",
      h1: "Gold Buyer Near Me — How to Choose the Right One in Delhi",
      intro: "Looking for the best gold buyer near you in South Delhi? Distance matters less than method. Here is how to choose a nearby buyer — and how we work at our South Extension branch.",
      sections: [
        { h2: "The Five Tests of a Good Nearby Buyer", paras: ["The best nearby buyer is the one who (1) tests purity on a German Karat Meter in front of you, (2) weighs in front of you, (3) values at the day's market rate with the calculation shown, (4) pays in the same visit with proper documentation, and (5) lets you walk away free if you don't like the offer. A ten-minute extra drive can be worth thousands of rupees on larger quantities — compare final payable amounts, not promises."], bullets: ["Machine testing you can watch", "Weight and rate shown, not just a final number", "Payment in the same visit, with a receipt", "Free valuation with no obligation"] },
        { h2: "Our Branch — the 'Near Me' Answer for South Delhi", paras: [`Bharat Gold Buyer has one branch: ${ADDRESS_LINE}. For South Extension, Lajpat Nagar, Defence Colony, Greater Kailash, Kotla Mubarakpur and Saket, that is a genuinely nearby buyer — close to the South Extension metro station (Pink Line), open all 7 days, 10 AM – 8 PM.`] },
        { h2: "Red Flags to Walk Away From", paras: ["Testing done 'inside' where you can't see it; acid or touchstone tests that scratch your jewellery; unexplained deductions for wastage or melting; payment promised tomorrow; no ID asked and no receipt given. Any one of these is reason enough to try a different counter — testing is free at genuine buyers, so comparing costs you nothing."] }
      ],
      faqs: [
        ["Which is the best gold buyer near me?", "The one who tests purity by machine in front of you, shows the weight and the day's rate, pays in the same visit with documentation, and lets you walk away free. Judge by method, not by the biggest signboard."],
        ["Should I sell to the closest buyer or compare?", "Compare — testing is free at genuine buyers. Get your purity tested once, note the exact karat and net weight, then compare final payable amounts from two buyers on the same day, since rates move daily."],
        ["How do I find a scrap gold buyer near me?", "Look for a dedicated gold buyer that accepts broken and scrap gold and tests it by machine. We accept scrap gold, broken jewellery and loose pieces at our South Extension branch."],
        CORE_FAQS[9]
      ],
      faqPrefix: "gbnm",
      related: [["/sell-gold-near-me", "Sell Gold Near Me", "Selling gold locally in South Delhi, done properly."], rel.sell, rel.rate, rel.safe],
      showAreas: true
    }
  );
}
function BestGoldBuyerDelhiPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Best Gold Buyer in Delhi", null]],
      eyebrow: "Best Gold Buyer in Delhi",
      h1: "Best Gold Buyer in Delhi — What 'Best' Should Actually Mean",
      intro: "Every buyer in Delhi claims to be the best. Here is an honest checklist for judging that claim — and how Bharat Gold Buyer measures up at our South Extension branch.",
      sections: [
        { h2: "Judge the Process, Not the Claim", paras: ["We will not ask you to take our word for being the best gold buyer in Delhi — and you should be suspicious of anyone who does. Judge any buyer, including us, on verifiable process: machine purity testing in front of you, weighing at the counter, the day's market rate stated openly, the calculation explained line by line, payment in the same visit, and proper documentation for every sale. A buyer who does all six has earned the word 'best' in the only way that matters."] },
        { h2: "How We Work", paras: ["At our Wazir Nagar, South Extension branch, your gold is tested on a German Karat Meter — non-destructive, with the purity on screen. We weigh at the counter, apply the day's rate, and explain the full calculation before you decide. Testing and valuation are free with no obligation. On acceptance, you choose cash, cheque or bank transfer, paid in the same visit with a receipt."], bullets: ["German Karat Meter testing — zero damage", "No hidden charges or unexplained deductions", "Instant payment by cash, cheque or bank transfer", "Open all 7 days, 10 AM – 8 PM"] },
        { h2: "Compare Us — Please", paras: ["Get a free valuation from us, note your exact purity and weight, and compare the final payable amount at any other Delhi buyer the same day. We are comfortable being compared because every number behind our offer is shown to you. That, more than any slogan, is what a seller should look for."] }
      ],
      faqs: [CORE_FAQS[1], CORE_FAQS[2], CORE_FAQS[3], CORE_FAQS[4]],
      faqPrefix: "bgd",
      related: [rel.near, rel.rate, rel.where],
      showAreas: true
    }
  );
}
function OldGoldBuyerDelhiPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Old Gold Buyer in Delhi", null]],
      eyebrow: "Old Gold Buyer in Delhi",
      h1: "Old Gold Buyer in Delhi — Sell Old & Inherited Gold for Its Full Metal Value",
      intro: "Old gold buyer in South Delhi: inherited sets, out-of-fashion designs and decades-old jewellery valued by tested purity and weight — never by age.",
      sections: [
        { h2: "Old Gold, New Arithmetic", paras: ["Gold bought decades ago was purchased at a fraction of today's rate, so old family jewellery is often worth far more than its owners expect. Its value today is simple: tested purity × weight × today's market rate. Age and design do not reduce metal value — an old 22K piece is paid at the same per-gram rate as a new one."] },
        { h2: "No Bill? No Hallmark? Still Sellable", paras: ["Most inherited gold has neither a bill nor a readable hallmark. That is normal. The German Karat Meter measures the actual purity in front of you, so paperwork does not decide your price. Bring one photo ID (and PAN if the sale may cross ₹2 lakh) and we handle the rest."] },
        { h2: "Stones and Mixed Pieces", paras: ["Old sets often mix gold with stones and enamel. The gold is tested and weighed; set diamonds are evaluated separately and added; non-gold parts are explained openly. You see how each part of the piece was treated before you decide anything."] }
      ],
      faqs: [
        ["Is old gold paid less than new gold?", "No. Gold is paid by weight and purity, not by age or design."],
        ["Can I sell inherited gold without a bill?", "Yes. One photo ID is enough (PAN above ₹2 lakh). The machine test decides purity and value."],
        CORE_FAQS[1],
        CORE_FAQS[4]
      ],
      faqPrefix: "ogd",
      related: [["/sell-old-gold", "Sell Old Gold", "Our old gold buying service in detail."], ["/sell-inherited-gold", "Sell Inherited Gold", "Documents and family-consent points for inherited jewellery."], rel.rate, rel.safe],
      showServices: true
    }
  );
}
function WhereToSellGoldPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["How & Where to Sell Gold", null]],
      eyebrow: "Selling Guide",
      h1: "How to Sell Gold — and Where to Sell Gold for a Fair Value",
      intro: "How to sell gold step by step, and where to sell gold for a fair value — jeweller vs bank vs online vs dedicated buyer, compared honestly, with a seller's checklist.",
      sections: [
        { h2: "How to Sell Gold, Step by Step", paras: ["1) Gather the pieces and one photo ID (PAN if the value may exceed ₹2 lakh). 2) Get the purity machine-tested free and note the karat and net weight. 3) Get the valuation at the day's market rate and check the calculation yourself: pure weight × rate. 4) Compare one more buyer if you wish — same day, since rates move. 5) Accept, complete documentation, take payment in the same visit and keep your receipt. At our South Extension branch the whole process takes one short visit."] },
        { h2: "Where to Sell Gold — the Options Compared", paras: ["<strong>Jewellers</strong> suit exchange-into-new-jewellery, but buy-back is a side line and often carries making-charge and wastage deductions. <strong>Banks</strong> lend against gold; they are not fair-value buyers of it. <strong>Online buyers</strong> ask you to surrender your gold before the final price is fixed. A <strong>dedicated gold buyer</strong> with machine testing, live-rate valuation and instant documented payment gives the most verifiable result for an outright sale. Compare final payable amounts on the same day before deciding."] },
        { h2: "Seller's Checklist", paras: ["Before you hand over anything, confirm:"], bullets: ["Purity will be machine-tested in front of me", "I will see the weight and the day's rate separately", "Every deduction is named and explained", "Payment happens in this visit, by a mode I choose", "I receive proper documentation and a receipt", "I can walk away free if the offer doesn't suit me"] }
      ],
      faqs: [
        ["What is the best place to sell gold?", "For most people, a dedicated gold buyer with machine testing, market-rate valuation and instant documented payment gives the fairest, most verifiable result. Compare final payable amounts on the same day before deciding."],
        ["Can I sell gold without a bill or hallmark?", "Yes, at a genuine buyer. The bill is optional and the hallmark only an indicator — the machine test measures actual purity either way. ID, however, is mandatory."],
        ["Should I sell gold or take a gold loan instead?", "They solve different problems. A loan keeps ownership but adds interest and risk; selling converts the asset to money permanently at today's rate. If gold is already pledged and the loan has grown, see our pledged gold release page."],
        CORE_FAQS[3]
      ],
      faqPrefix: "wts",
      related: [rel.near, rel.safe, rel.testing],
      showAreas: true
    }
  );
}
function SafePlacePage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Safe Place to Sell Gold", null]],
      eyebrow: "Safe Selling",
      h1: "Safe Place to Sell Gold Jewellery — Established Branch, Documented Payment",
      intro: "A safe place to sell gold jewellery in South Delhi: a fixed, established high-street branch, testing done in front of you, traceable payment options and a receipt for every sale.",
      sections: [
        { h2: "What Makes a Gold Sale Safe?", paras: ["Safety is a chain, and every link matters: a fixed branch you can revisit, staff who test in front of you rather than out of sight, documentation that records the transaction, and payment you can trace. Break any link — an unnamed buyer, testing 'inside', cash with no receipt — and the risk lands on you."] },
        { h2: "How We Keep Your Sale Safe", paras: ["Bharat Gold Buyer operates from a fixed branch at Wazir Nagar, South Extension — the same address published on this website and our Google listing. Testing and weighing happen at the counter in front of you. Every sale is documented with a receipt recording the items, purity, weight and amount. For larger amounts we recommend bank transfer, so the money reaches your account directly and you carry no cash at all."], bullets: ["Fixed, published branch address", "Testing and weighing in front of you", "Receipt and documentation for every sale", "Bank transfer recommended for larger amounts", "No-pressure process — take your time, no obligation"] },
        { h2: "Selling Alone? Senior Citizen? Woman Seller?", paras: ["Many of our customers come alone, and the published timings (all 7 days, 10 AM – 8 PM), the established high-street location and the no-obligation process are designed for exactly that comfort. Take all the time you need; if the offer doesn't suit you, your jewellery goes home with you, undamaged by the free test."] }
      ],
      faqs: [
        ["Is it safe to carry gold to your branch?", "Our branch is at a fixed, published address in South Extension Part I — a busy, well-known South Delhi market area. You are visiting an established shop, not meeting a stranger."],
        ["Is bank transfer safer than cash?", "For larger amounts, yes — the money reaches your account directly and you carry no cash. Cash and cheque are also available; the transfer is always initiated in front of you."],
        CORE_FAQS[6],
        CORE_FAQS[4]
      ],
      faqPrefix: "safe",
      related: [rel.near, rel.where, rel.sell],
      showAreas: true
    }
  );
}
function CashForGoldSouthDelhiPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Cash for Gold in South Delhi", null]],
      eyebrow: "Cash for Gold — South Delhi",
      h1: "Cash for Gold in South Delhi — Instant Payment at Our South Extension Branch",
      intro: "Cash for gold in South Delhi with the valuation done in front of you: German Karat Meter purity, counter weighing, the day's rate and payment in the same visit.",
      sections: [
        { h2: "Cash for Gold, Without the Guesswork", paras: ["South Delhi has no shortage of buyers offering cash for gold — the difference is how the number is produced. At Bharat Gold Buyer, South Extension, purity is machine-tested in front of you, weight is taken at the counter, and the day's market rate is applied with the calculation shown. The cash figure you accept is one you have verified yourself."] },
        { h2: "Serving All of South Delhi From One Branch", paras: ["Our single branch at Wazir Nagar serves Lajpat Nagar, Greater Kailash, Defence Colony, Saket, Hauz Khas, Kalkaji, Malviya Nagar and Kotla Mubarakpur. We don't pretend to have a shop in each area — we have one established branch, close to the South Extension metro station (Pink Line), open all 7 days."] },
        { h2: "Cash, Cheque or Transfer — Your Choice", paras: ["On acceptance, choose cash at the counter, a cheque, or a bank transfer initiated in front of you. For larger amounts, transfer is the safer carry. Every payment comes with proper documentation and a receipt."] }
      ],
      faqs: [CORE_FAQS[2], CORE_FAQS[4], CORE_FAQS[3], CORE_FAQS[9]],
      faqPrefix: "cfgsd",
      related: [["/cash-for-gold", "Cash for Gold", "Our cash-for-gold service in detail."], rel.rate, rel.near],
      showAreas: true
    }
  );
}
function SellGoldJewellerySouthDelhiPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Sell Gold Jewellery in South Delhi", null]],
      eyebrow: "Sell Gold Jewellery — South Delhi",
      h1: "Sell Gold Jewellery in South Delhi — Bangles, Chains, Rings & Sets",
      intro: "Sell gold jewellery in South Delhi at our South Extension branch: every piece machine-tested, weighed in front of you and valued at the day's rate.",
      sections: [
        { h2: "Every Kind of Gold Jewellery", paras: ["Necklaces, bangles, chains, rings, earrings, bracelets and complete bridal sets — new, old or broken, hallmarked or not, with a bill or without one. Jewellery is paid by its metal: tested purity × weight × the day's market rate. Design and making charges belong to the buying price you once paid; the selling value is the gold itself, plus separate value for any set diamonds."] },
        { h2: "Sets, Stones and Mixed Pieces", paras: ["For sets and stone-studded pieces, the gold is tested and weighed, set diamonds are evaluated separately and added, and non-gold parts are explained openly — never buried in an unexplained deduction. You see the treatment of every part before you decide."] },
        { h2: "One Visit, Start to Finish", paras: ["Walk into our South Extension branch with your jewellery and one photo ID. Free German Karat Meter testing, valuation and — if you accept — payment by cash, cheque or bank transfer, all in the same visit, with a proper receipt."] }
      ],
      faqs: [CORE_FAQS[1], CORE_FAQS[5], CORE_FAQS[2], CORE_FAQS[4]],
      faqPrefix: "sgjsd",
      related: [rel.sell, rel.rate, rel.safe],
      showAreas: true
    }
  );
}
function GoldPurityTestingPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Gold Purity Testing", null]],
      eyebrow: "Gold Purity Testing",
      h1: "Gold Purity Testing in Delhi — Free German Karat Meter Test in South Extension",
      intro: "Free gold purity testing in South Delhi — German Karat Meter, exact karat on screen, zero damage to your jewellery. No obligation to sell.",
      sections: [
        { h2: "Why the Test Method Decides Your Price", paras: ['Purity is the single biggest factor in your payout, and the old touchstone-and-acid method only estimates it — while scratching your jewellery. Our German Karat Meter measures the exact metal composition and displays it, for example 22K = 91.6%, with your jewellery completely undamaged. Read the full comparison: <a href="/blog-german-karat-meter-vs-old-purity-test">German Karat Meter vs the old purity test</a>.'] },
        { h2: "What the Test Tells You", paras: ["The reading shows the karat and the percentage of gold and alloy metals in the piece — hallmarked or not. With exact purity and an accurate weight, your valuation becomes simple arithmetic at the day's rate, which you can verify on your own phone. Even if you sell elsewhere later, you leave knowing exactly what you hold."] },
        { h2: "Free, In Front of You, No Obligation", paras: ["Testing at our South Extension branch is completely free — a single piece or a full set — and the item is returned exactly as brought if you choose not to sell. There is no charge and no pressure; the number is yours to think over."] }
      ],
      faqs: [
        ["Is gold purity testing really free?", "Yes. Karat Meter testing and valuation at our branch are completely free, with no obligation to sell."],
        ["Will the test damage my jewellery?", "No. The German Karat Meter test is non-destructive — the piece is not scratched, cut, heated or acid-tested. It comes back exactly as you brought it."],
        ["Can you test gold without a hallmark?", "Yes — that is exactly what the machine is for. Hallmarked or not, the reading shows the actual metal composition."],
        CORE_FAQS[2]
      ],
      faqPrefix: "gpt",
      related: [["/why-choose-us", "Why Choose Us", "The full old-method vs Karat Meter comparison."], rel.rate, rel.sell],
      showServices: true
    }
  );
}
function GoldValuationPage() {
  return /* @__PURE__ */ jsx(
    GuidePage,
    {
      crumbItems: [["Home", ""], ["Gold Valuation", null]],
      eyebrow: "Gold Valuation",
      h1: "Gold Valuation in Delhi — Free Jewellery & Diamond Valuation in South Extension",
      intro: "Free jewellery valuation in South Delhi — gold, silver and diamond valuation with Karat Meter purity, counter weighing and the day's rate, every figure shown to you.",
      sections: [
        { h2: "What the Free Evaluation Includes", paras: ["German Karat Meter purity testing, weighing at the counter in front of you, valuation at the day's market rate for gold and silver, diamond assessment (cut, colour, clarity, carat) for diamond pieces, and a line-by-line explanation of the final figure. You leave with the numbers — purity, weight and value per piece — whether or not you sell."] },
        { h2: "Valuation Without Selling", paras: ["Many customers value inherited jewellery for family division, for their own records, or simply to know what they hold before deciding anything. That is a perfectly good reason to visit: the valuation is free, takes one short visit for a typical set, and carries no obligation whatsoever."] },
        { h2: "How Long Does It Take?", paras: ["A typical set of items takes a short single visit. Large collections take a little longer; calling ahead on " + PHONE_D + " helps us keep time aside for you."] }
      ],
      faqs: [
        ["What does the free evaluation include?", "Karat Meter purity testing, counter weighing, valuation at the day's rate, diamond assessment for diamond pieces, and a line-by-line explanation."],
        ["Can I get a valuation without selling?", "Yes — that is the point of the service. There is no charge and no obligation."],
        ["Do you value diamonds in the same evaluation?", "Yes. Diamond pieces are assessed on the 4Cs by trained staff, and the gold setting is tested and valued separately — both figures are shown to you."],
        CORE_FAQS[9]
      ],
      faqPrefix: "gv",
      related: [rel.testing, rel.rate, rel.sell],
      showServices: true
    }
  );
}
const F = CORE_FAQS;
const bc = (items) => breadcrumbLd(items);
const svcBc = (name, slug) => bc([["Home", ""], ["What We Buy", "what-we-buy"], [name, slug]]);
const svcSchemas = (name, slug, faqs) => [svcBc(name, slug), faqLd(faqs), serviceLd(name)];
const areaSchemas = (area, slug, faqs) => [bc([["Home", ""], [`Gold Buyer in ${area}`, slug]]), faqLd(faqs)];
const areaFaqs = (area) => [
  [`Do you have a branch in ${area}?`, `No — our only branch is at ${STREET}, ${CITY} ${PIN}. Customers from ${area} travel to us there. We never claim a branch we don't have.`],
  [`Can I get an estimate on call before travelling from ${area}?`, `Yes. Call us on ${PHONE_D} with your item's approximate weight and karat and we'll give you an indicative value at the day's rate. The final figure is confirmed after the free German Karat Meter test at the branch.`],
  F[1],
  F[4]
];
const R = (path, title, desc, element, schemas, extra = {}) => ({
  path,
  file: path === "/" ? "index.html" : path.slice(1) + "/index.html",
  head: { title, desc, path, ogtype: extra.ogtype || "website", schemas },
  element,
  popup: !!extra.popup,
  priority: extra.priority || "0.7"
});
const ROUTES = [
  R(
    "/",
    "Gold Buyer in Delhi | Cash Against Gold, Silver & Diamonds — Bharat Gold Buyer, South Extension",
    "Sell gold, silver, diamonds & coins in Delhi at Bharat Gold Buyer, South Extension. Free German Karat Meter purity testing, transparent valuation & instant payment. Open 7 days — call +91 9990780499.",
    /* @__PURE__ */ jsx(HomePage, {}),
    [faqLd(HOME_FAQS), bc([["Home", ""]])],
    { popup: true, priority: "1.0" }
  ),
  R(
    "/about",
    "About Us | Bharat Gold Buyer — Trusted Gold Buyer in South Extension, Delhi",
    "Bharat Gold Buyer at Wazir Nagar, South Extension buys gold, silver, diamonds & coins with German Karat Meter testing, transparent valuation and instant payment. Know who you're selling to.",
    /* @__PURE__ */ jsx(AboutPage, {}),
    [bc([["Home", ""], ["About Us", "about"]])]
  ),
  R(
    "/what-we-buy",
    "What We Buy | Gold, Silver, Diamonds & Coins — Bharat Gold Buyer, Delhi",
    "We buy gold jewellery, silver articles, diamond jewellery and gold/silver coins in South Delhi — with or without hallmark or bill. Free German Karat Meter testing & instant payment.",
    /* @__PURE__ */ jsx(WhatWeBuyPage, {}),
    [bc([["Home", ""], ["What We Buy", "what-we-buy"]])]
  ),
  R(
    "/process",
    "How to Sell Gold in 3 Easy Steps | Bharat Gold Buyer, South Extension, Delhi",
    "Visit our South Extension branch, get your gold evaluated on a German Karat Meter, and receive instant payment. Selling gold at Bharat Gold Buyer in 3 easy steps.",
    /* @__PURE__ */ jsx(ProcessPage, {}),
    [
      bc([["Home", ""], ["How It Works", "process"]]),
      {
        "@type": "HowTo",
        name: "How to sell gold at Bharat Gold Buyer",
        step: [
          ["Visit our branch", "Visit 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, New Delhi with your jewellery and a valid photo ID."],
          ["Get your gold evaluated", "Purity is tested on a German Karat Meter in front of you — non-destructive, result on screen — then weighed and valued at the day's rate."],
          ["Receive instant payment", "Accept and get paid in the same visit by cash, cheque or bank transfer, with a receipt."]
        ].map(([n, t], i) => ({ "@type": "HowToStep", position: i + 1, name: n, text: t }))
      }
    ]
  ),
  R(
    "/why-choose-us",
    "Why Choose Us | German Karat Meter vs Old Purity Test — Bharat Gold Buyer, Delhi",
    "Why we are different from other gold jewellery buyers: German Karat Meter testing vs the old touchstone method, transparent valuation and instant payment in South Extension, Delhi.",
    /* @__PURE__ */ jsx(WhyChooseUsPage, {}),
    [bc([["Home", ""], ["Why Choose Us", "why-choose-us"]])]
  ),
  R(
    "/our-locations",
    "Our Branch | Bharat Gold Buyer — Wazir Nagar, South Extension, New Delhi 110003",
    "Visit Bharat Gold Buyer's only branch: 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Timings, metro, directions & map.",
    /* @__PURE__ */ jsx(LocationsPage, {}),
    [bc([["Home", ""], ["Our Locations", "our-locations"]])]
  ),
  R(
    "/gallery",
    "Gallery | Bharat Gold Buyer, South Extension, Delhi",
    "See what we buy and how selling works at Bharat Gold Buyer — German Karat Meter purity testing, counter weighing and instant payment at Wazir Nagar, South Extension.",
    /* @__PURE__ */ jsx(GalleryPage, {}),
    [bc([["Home", ""], ["Gallery", "gallery"]])]
  ),
  R(
    "/faq",
    "FAQs | Selling Gold, Silver & Diamonds in Delhi — Bharat Gold Buyer",
    "Appointment, items bought, how price is determined, testing charges, payment timing, documents and safety — every question about selling gold in Delhi, answered by Bharat Gold Buyer.",
    /* @__PURE__ */ jsx(FaqPage, {}),
    [bc([["Home", ""], ["FAQs", "faq"]]), faqLd(F)]
  ),
  R(
    "/contact",
    "Contact Us | Bharat Gold Buyer — South Extension, New Delhi",
    `Visit Bharat Gold Buyer at ${STREET}, ${CITY} ${PIN}. Call or WhatsApp ${PHONE_D}. Open 7 days, ${HOURS_D}. Get directions & a free gold valuation.`,
    /* @__PURE__ */ jsx(ContactPage, {}),
    [bc([["Home", ""], ["Contact Us", "contact"]])]
  ),
  // ----- services -----
  R(
    "/sell-gold",
    "Cash Against Gold in Delhi | Sell Gold for Cash — Bharat Gold Buyer, South Extension",
    "Sell gold jewellery for cash in Delhi. Free German Karat Meter purity test, valuation at today's market rate, instant payment. With/without hallmark or bill. Call +91 9990780499.",
    /* @__PURE__ */ jsx(SellGoldPage, {}),
    svcSchemas("Cash Against Gold", "sell-gold", [F[1], F[2], F[4], F[3]]),
    { priority: "0.9" }
  ),
  R(
    "/cash-for-gold",
    "Cash for Gold in Delhi | Transparent Evaluation, Instant Payment — Bharat Gold Buyer",
    "Cash for gold in Delhi with the evaluation in front of you — Karat Meter purity on screen, counter weighing, the day's rate and payment in the same visit. Call +91 9990780499.",
    /* @__PURE__ */ jsx(CashForGoldPage, {}),
    svcSchemas("Cash for Gold", "cash-for-gold", [F[2], F[3], F[4], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-old-gold",
    "Sell Old Gold Jewellery in Delhi | Old Gold Buyer — Bharat Gold Buyer",
    "Sell old gold jewellery for cash in Delhi. Old gold buyer — Karat Meter-tested purity, the day's rate, with or without bill. Instant payment in South Extension.",
    /* @__PURE__ */ jsx(SellOldGoldPage, {}),
    svcSchemas("Sell Old Gold", "sell-old-gold", [F[2], F[1], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-silver",
    "Cash For Silver in Delhi | Sell Silver Jewellery, Utensils & Coins — Bharat Gold Buyer",
    "Sell silver jewellery, utensils, articles & coins in Delhi. Weighed in front of you, valued at the day's silver rate, instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(SellSilverPage, {}),
    svcSchemas("Cash For Silver", "sell-silver", [F[4], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-diamonds",
    "Cash For Diamond in Delhi | Diamond Jewellery Buyer — Bharat Gold Buyer",
    "Sell diamond rings, solitaires & diamond jewellery in Delhi. Careful diamond evaluation plus the gold setting valued separately. Instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(SellDiamondsPage, {}),
    svcSchemas("Cash For Diamond", "sell-diamonds", [F[0], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-coins",
    "Sell Gold & Silver Coins in Delhi | Coin Buyer — Bharat Gold Buyer, South Extension",
    "Sell gold and silver coins in Delhi — investment, temple & commemorative coins and bars valued by weight, purity & the day's rate. Instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(SellCoinsPage, {}),
    svcSchemas("Sell Gold & Silver Coins", "sell-coins", [F[4], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/release-pledged-gold",
    "Release Pledged Gold in Delhi | Gold Loan Settlement Help — Bharat Gold Buyer",
    "Gold pledged in a bank, NBFC or with a financier? We help you release pledged gold in Delhi, settle the loan and keep the difference. Call +91 9990780499.",
    /* @__PURE__ */ jsx(ReleasePledgedGoldPage, {}),
    svcSchemas("Release Pledged Gold", "release-pledged-gold", [F[8], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/gold-rate-today",
    "Gold Rate Today in Delhi | How Your Payout Is Calculated — Bharat Gold Buyer",
    "What is today's gold rate in Delhi & how is your selling price calculated? Formula, BIS purity table & a worked example. Call +91 9990780499 for today's live rate.",
    /* @__PURE__ */ jsx(GoldRatePage, {}),
    [bc([["Home", ""], ["Gold Rate Today", "gold-rate-today"]]), faqLd([F[7], F[2]])],
    { priority: "0.9" }
  ),
  R(
    "/scrap-gold-buyer",
    "Scrap Gold Buyer in Delhi | Scrap Gold Buying & Evaluation — Bharat Gold Buyer",
    "Scrap gold buyer in Delhi — scrap gold buying with on-screen German Karat Meter evaluation. Broken bits, findings & dental gold at the day's rate.",
    /* @__PURE__ */ jsx(ScrapGoldBuyerPage, {}),
    svcSchemas("Scrap Gold Buyer", "scrap-gold-buyer", [F[1]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-broken-gold",
    "Sell Broken Gold Jewellery in Delhi | Broken Jewellery Buyer — Bharat Gold Buyer",
    "Sell broken gold jewellery for cash in Delhi — broken chains, single earrings, damaged pieces valued by purity & weight, not condition. Free test, instant payment.",
    /* @__PURE__ */ jsx(SellBrokenGoldPage, {}),
    svcSchemas("Sell Broken Gold", "sell-broken-gold", [F[1], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/gold-exchange",
    "Gold Exchange Service in Delhi | Exchange Old Gold for Full Value — Bharat Gold Buyer",
    "Gold exchange service in Delhi — your old gold valued transparently and paid in full as cash, cheque or bank transfer. No forced purchase, no lock-in.",
    /* @__PURE__ */ jsx(GoldExchangePage, {}),
    svcSchemas("Gold Exchange Service", "gold-exchange", [F[4], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/instant-cash-for-gold",
    "Instant Cash for Gold in Delhi | On-Spot Payment in One Visit — Bharat Gold Buyer",
    "Instant cash for gold in Delhi — on-spot cash, cheque or instant bank transfer in the same visit, once you accept our offer, with a receipt.",
    /* @__PURE__ */ jsx(InstantCashPage, {}),
    svcSchemas("Instant Cash for Gold", "instant-cash-for-gold", [F[0], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/gold-coin-buyer-in-delhi",
    "Gold Coin Buyer in Delhi | Sell Gold Coins — Bharat Gold Buyer, South Extension",
    "Gold coin buyer in Delhi — bank, investment, temple & commemorative gold coins valued by weight, tested purity & the day's rate. Instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(GoldCoinBuyerDelhiPage, {}),
    svcSchemas("Gold Coin Buyer in Delhi", "gold-coin-buyer-in-delhi", [F[4], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/silver-buyer-in-delhi",
    "Silver Buyer in Delhi | Sell Silver Jewellery, Utensils & Coins — Bharat Gold Buyer",
    "Silver buyer in Delhi — silver jewellery, utensils, pooja articles & coins weighed in front of you, valued by content at the day's silver rate. Instant payment.",
    /* @__PURE__ */ jsx(SilverBuyerDelhiPage, {}),
    svcSchemas("Silver Buyer in Delhi", "silver-buyer-in-delhi", [F[4], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/diamond-buyer-in-delhi",
    "Diamond Buyer in Delhi | Sell Diamond Jewellery — Bharat Gold Buyer, South Extension",
    "Diamond buyer in Delhi — solitaires, rings & set diamond jewellery evaluated on the 4Cs, gold setting valued separately & added. Instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(DiamondBuyerDelhiPage, {}),
    svcSchemas("Diamond Buyer in Delhi", "diamond-buyer-in-delhi", [F[0], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-gold-near-me",
    "Sell Gold Near Me in South Delhi | Local Gold Buyer — Bharat Gold Buyer, South Extension",
    "Sell gold near you in South Delhi — one established branch in South Extension with German Karat Meter testing, the day's rate & instant payment. Open 7 days.",
    /* @__PURE__ */ jsx(SellGoldNearMePage, {}),
    svcSchemas("Sell Gold Near Me", "sell-gold-near-me", [F[9], F[4]]),
    { priority: "0.9" }
  ),
  R(
    "/sell-inherited-gold",
    "Sell Inherited Gold Jewellery in Delhi | Estate Gold Buyer — Bharat Gold Buyer",
    "Sell inherited gold jewellery in Delhi — estate & family gold valued piece by piece by tested purity & weight. No bill needed; documents & family consent explained.",
    /* @__PURE__ */ jsx(SellInheritedGoldPage, {}),
    svcSchemas("Sell Inherited Gold", "sell-inherited-gold", [F[4]]),
    { priority: "0.8" }
  ),
  // ----- keyword / local intent -----
  R(
    "/gold-buyer-near-me",
    "Best Gold Buyer Near Me in Delhi | Instant Cash for Gold Near Me — Bharat Gold Buyer",
    "Looking for the best gold buyer near you in South Delhi? How to choose a nearby buyer — machine testing, the day's rate, instant cash & red flags. South Extension branch.",
    /* @__PURE__ */ jsx(GoldBuyerNearMePage, {}),
    [bc([["Home", ""], ["Gold Buyer Near Me", "gold-buyer-near-me"]]), faqLd([F[9]])],
    { priority: "0.9" }
  ),
  R(
    "/best-gold-buyer-in-delhi",
    "Best Gold Buyer in Delhi | Judge the Process, Not the Claim — Bharat Gold Buyer",
    "What 'best gold buyer in Delhi' should actually mean: German Karat Meter testing in front of you, the day's rate, explained calculation, instant payment & documentation.",
    /* @__PURE__ */ jsx(BestGoldBuyerDelhiPage, {}),
    [bc([["Home", ""], ["Best Gold Buyer in Delhi", "best-gold-buyer-in-delhi"]]), faqLd([F[1], F[2], F[3], F[4]])],
    { priority: "0.8" }
  ),
  R(
    "/old-gold-buyer-in-delhi",
    "Old Gold Buyer in Delhi | Sell Old & Inherited Gold — Bharat Gold Buyer",
    "Old gold buyer in Delhi — inherited sets and old jewellery valued by tested purity & weight, never by age. No bill or hallmark needed. South Extension branch.",
    /* @__PURE__ */ jsx(OldGoldBuyerDelhiPage, {}),
    [bc([["Home", ""], ["Old Gold Buyer in Delhi", "old-gold-buyer-in-delhi"]]), faqLd([F[1], F[4]])],
    { priority: "0.8" }
  ),
  R(
    "/where-to-sell-gold",
    "How to Sell Gold & Where to Sell Gold in Delhi | Complete Guide — Bharat Gold Buyer",
    "How to sell gold step by step, and where to sell gold for a fair value — jeweller vs bank vs online vs dedicated buyer, compared honestly, with a seller's checklist.",
    /* @__PURE__ */ jsx(WhereToSellGoldPage, {}),
    [bc([["Home", ""], ["How & Where to Sell Gold", "where-to-sell-gold"]]), faqLd([F[3]])],
    { priority: "0.8" }
  ),
  R(
    "/safe-place-to-sell-gold",
    "Safe Place to Sell Gold Jewellery in Delhi | Bharat Gold Buyer, South Extension",
    "A safe place to sell gold jewellery — fixed South Extension branch, testing in front of you, traceable payment & a receipt for every sale. Open 7 days.",
    /* @__PURE__ */ jsx(SafePlacePage, {}),
    [bc([["Home", ""], ["Safe Place to Sell Gold", "safe-place-to-sell-gold"]]), faqLd([F[6], F[4]])],
    { priority: "0.8" }
  ),
  R(
    "/cash-for-gold-in-south-delhi",
    "Cash for Gold in South Delhi | Instant Payment — Bharat Gold Buyer, South Extension",
    "Cash for gold in South Delhi — Karat Meter purity in front of you, counter weighing, the day's rate, payment in the same visit at our South Extension branch.",
    /* @__PURE__ */ jsx(CashForGoldSouthDelhiPage, {}),
    svcSchemas("Cash for Gold in South Delhi", "cash-for-gold-in-south-delhi", [F[2], F[4], F[3], F[9]]),
    { priority: "0.8" }
  ),
  R(
    "/sell-gold-jewellery-in-south-delhi",
    "Sell Gold Jewellery in South Delhi | Bangles, Chains, Rings & Sets — Bharat Gold Buyer",
    "Sell gold jewellery in South Delhi at our South Extension branch — every piece machine-tested, weighed in front of you and valued at the day's rate.",
    /* @__PURE__ */ jsx(SellGoldJewellerySouthDelhiPage, {}),
    svcSchemas("Sell Gold Jewellery in South Delhi", "sell-gold-jewellery-in-south-delhi", [F[1], F[5], F[2], F[4]]),
    { priority: "0.8" }
  ),
  R(
    "/gold-purity-testing",
    "Gold Purity Testing in Delhi | Free German Karat Meter Test — Bharat Gold Buyer",
    "Free gold purity testing in Delhi — German Karat Meter, exact karat on screen, zero damage. No obligation to sell. South Extension branch.",
    /* @__PURE__ */ jsx(GoldPurityTestingPage, {}),
    [bc([["Home", ""], ["Gold Purity Testing", "gold-purity-testing"]]), faqLd([F[2]]), serviceLd("Gold Purity Testing", "Delhi")],
    { priority: "0.8" }
  ),
  R(
    "/gold-valuation",
    "Gold Valuation in Delhi | Free Jewellery & Diamond Valuation — Bharat Gold Buyer",
    "Free gold valuation in Delhi — Karat Meter purity, counter weighing & the day's rate, every figure shown to you. Valuation without selling, no obligation.",
    /* @__PURE__ */ jsx(GoldValuationPage, {}),
    [bc([["Home", ""], ["Gold Valuation", "gold-valuation"]]), faqLd([F[9]]), serviceLd("Gold Valuation")],
    { priority: "0.8" }
  ),
  // ----- area pages (single branch in South Extension) -----
  R(
    "/sell-gold-in-delhi",
    "Gold Buyer in Delhi | Sell Gold — Bharat Gold Buyer (South Extension Branch)",
    "Sell gold in Delhi at Bharat Gold Buyer, South Extension. German Karat Meter testing, transparent valuation & instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(DelhiPage, {}),
    areaSchemas("Delhi", "sell-gold-in-delhi", areaFaqs("Delhi")),
    { priority: "0.9" }
  ),
  R(
    "/sell-gold-in-south-delhi",
    "Sell Gold in South Delhi | Trusted Gold Buyer — Bharat Gold Buyer, South Extension",
    "Sell gold in South Delhi at Bharat Gold Buyer — in South Delhi itself, at Wazir Nagar, South Extension. Karat Meter testing, the day's rate, instant payment.",
    /* @__PURE__ */ jsx(SouthDelhiPage, {}),
    areaSchemas("South Delhi", "sell-gold-in-south-delhi", areaFaqs("South Delhi")),
    { priority: "0.9" }
  ),
  R(
    "/gold-buyer-in-south-extension",
    "Gold Buyer in South Extension | Sell Gold at Wazir Nagar — Bharat Gold Buyer",
    "Gold buyer in South Extension — our branch is in South Extension Part I itself. Free Karat Meter testing, transparent valuation & instant payment. Call +91 9990780499.",
    /* @__PURE__ */ jsx(SouthExtensionPage, {}),
    areaSchemas("South Extension", "gold-buyer-in-south-extension", areaFaqs("South Extension")),
    { priority: "0.9" }
  ),
  R(
    "/gold-buyer-in-south-extension-part-1",
    "Gold Buyer in South Extension Part I | Bharat Gold Buyer, Wazir Nagar",
    "Gold buyer in South Extension Part I — Bharat Gold Buyer's branch is at 1515 Wazir Nagar, in Part I itself. Free purity testing & instant payment.",
    /* @__PURE__ */ jsx(SouthExtensionPartIPage, {}),
    areaSchemas("South Extension Part I", "gold-buyer-in-south-extension-part-1", areaFaqs("South Extension Part I")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-lajpat-nagar",
    "Gold Buyer in Lajpat Nagar | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Lajpat Nagar at Bharat Gold Buyer — minutes away in South Extension, one metro stop on the Pink Line. Karat Meter testing & instant payment.",
    /* @__PURE__ */ jsx(LajpatNagarPage, {}),
    areaSchemas("Lajpat Nagar", "gold-buyer-in-lajpat-nagar", areaFaqs("Lajpat Nagar")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-greater-kailash",
    "Gold Buyer in Greater Kailash | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Greater Kailash at Bharat Gold Buyer, South Extension — a short drive via Ring Road. Machine-tested valuation & instant payment.",
    /* @__PURE__ */ jsx(GreaterKailashPage, {}),
    areaSchemas("Greater Kailash", "gold-buyer-in-greater-kailash", areaFaqs("Greater Kailash")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-defence-colony",
    "Gold Buyer in Defence Colony | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Defence Colony at Bharat Gold Buyer — minutes away at Wazir Nagar, South Extension. Free Karat Meter testing & instant payment.",
    /* @__PURE__ */ jsx(DefenceColonyPage, {}),
    areaSchemas("Defence Colony", "gold-buyer-in-defence-colony", areaFaqs("Defence Colony")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-saket",
    "Gold Buyer in Saket | Sell Gold — Bharat Gold Buyer (South Extension Branch)",
    "Sell gold near Saket at Bharat Gold Buyer, South Extension — by road via Malviya Nagar or metro to South Extension station. Tested valuation & instant payment.",
    /* @__PURE__ */ jsx(SaketPage, {}),
    areaSchemas("Saket", "gold-buyer-in-saket", areaFaqs("Saket")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-kotla-mubarakpur",
    "Gold Buyer in Kotla Mubarakpur | Bharat Gold Buyer, Wazir Nagar",
    "Gold buyer in Kotla Mubarakpur — our branch is in Kotla itself, at Wazir Nagar, South Extension Part I. Walk in for free purity testing & instant payment.",
    /* @__PURE__ */ jsx(KotlaMubarakpurPage, {}),
    areaSchemas("Kotla Mubarakpur", "gold-buyer-in-kotla-mubarakpur", areaFaqs("Kotla Mubarakpur")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-hauz-khas",
    "Gold Buyer in Hauz Khas | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Hauz Khas at Bharat Gold Buyer, South Extension — a short drive across South Delhi. Karat Meter testing, the day's rate, instant payment.",
    /* @__PURE__ */ jsx(HauzKhasPage, {}),
    areaSchemas("Hauz Khas", "gold-buyer-in-hauz-khas", areaFaqs("Hauz Khas")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-nehru-place",
    "Gold Buyer in Nehru Place | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Nehru Place at Bharat Gold Buyer, South Extension — open until 8 PM, all 7 days. Machine-tested valuation & instant payment.",
    /* @__PURE__ */ jsx(NehruPlacePage, {}),
    areaSchemas("Nehru Place", "gold-buyer-in-nehru-place", areaFaqs("Nehru Place")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-kalkaji",
    "Gold Buyer in Kalkaji | Sell Gold — Bharat Gold Buyer (South Extension Branch)",
    "Sell gold near Kalkaji at Bharat Gold Buyer, South Extension — via Lajpat Nagar by road or metro. Free purity testing & payment in one visit.",
    /* @__PURE__ */ jsx(KalkajiPage, {}),
    areaSchemas("Kalkaji", "gold-buyer-in-kalkaji", areaFaqs("Kalkaji")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-malviya-nagar",
    "Gold Buyer in Malviya Nagar | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Malviya Nagar at Bharat Gold Buyer, South Extension — via Hauz Khas by road or metro to South Extension station. Tested valuation & instant payment.",
    /* @__PURE__ */ jsx(MalviyaNagarPage, {}),
    areaSchemas("Malviya Nagar", "gold-buyer-in-malviya-nagar", areaFaqs("Malviya Nagar")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-cr-park",
    "Gold Buyer in CR Park | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near CR Park (Chittaranjan Park) at Bharat Gold Buyer, South Extension — a short drive via GK-II or metro via Nehru Enclave. Karat Meter testing & instant payment.",
    /* @__PURE__ */ jsx(CrParkPage, {}),
    areaSchemas("CR Park", "gold-buyer-in-cr-park", areaFaqs("CR Park")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-green-park",
    "Gold Buyer in Green Park | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Green Park at Bharat Gold Buyer, South Extension — a short drive via AIIMS or metro via Green Park & INA stations. Tested valuation & instant payment.",
    /* @__PURE__ */ jsx(GreenParkPage, {}),
    areaSchemas("Green Park", "gold-buyer-in-green-park", areaFaqs("Green Park")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-sarita-vihar",
    "Gold Buyer in Sarita Vihar | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Sarita Vihar at Bharat Gold Buyer, South Extension — via Mathura Road & Ashram, or Violet Line metro to Lajpat Nagar. Free purity testing & instant payment.",
    /* @__PURE__ */ jsx(SaritaViharPage, {}),
    areaSchemas("Sarita Vihar", "gold-buyer-in-sarita-vihar", areaFaqs("Sarita Vihar")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-okhla",
    "Gold Buyer in Okhla | Sell Gold — Bharat Gold Buyer (South Extension Branch)",
    "Sell gold near Okhla at Bharat Gold Buyer, South Extension — via Mathura Road & Ashram, or Magenta Line metro via Kalkaji Mandir. Machine-tested valuation & instant payment.",
    /* @__PURE__ */ jsx(OkhlaPage, {}),
    areaSchemas("Okhla", "gold-buyer-in-okhla", areaFaqs("Okhla")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-jasola",
    "Gold Buyer in Jasola | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Jasola at Bharat Gold Buyer, South Extension — Jasola Apollo metro (Violet Line) to Lajpat Nagar, then one Pink Line stop. Free testing & instant payment.",
    /* @__PURE__ */ jsx(JasolaPage, {}),
    areaSchemas("Jasola", "gold-buyer-in-jasola", areaFaqs("Jasola")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-badarpur",
    "Gold Buyer in Badarpur | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Badarpur at Bharat Gold Buyer, South Extension — Badarpur Border metro (Violet Line) to Lajpat Nagar, or Mathura Road via Ashram. Tested valuation & instant payment.",
    /* @__PURE__ */ jsx(BadarpurPage, {}),
    areaSchemas("Badarpur", "gold-buyer-in-badarpur", areaFaqs("Badarpur")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-khanpur",
    "Gold Buyer in Khanpur | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Khanpur at Bharat Gold Buyer, South Extension — via MB Road, Saket & Malviya Nagar, or metro from Malviya Nagar station. Free purity testing & instant payment.",
    /* @__PURE__ */ jsx(KhanpurPage, {}),
    areaSchemas("Khanpur", "gold-buyer-in-khanpur", areaFaqs("Khanpur")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-sangam-vihar",
    "Gold Buyer in Sangam Vihar | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Sangam Vihar at Bharat Gold Buyer, South Extension — via MB Road, Khanpur & Saket, or metro from Saket/Malviya Nagar. Karat Meter testing & instant payment.",
    /* @__PURE__ */ jsx(SangamViharPage, {}),
    areaSchemas("Sangam Vihar", "gold-buyer-in-sangam-vihar", areaFaqs("Sangam Vihar")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-chirag-delhi",
    "Gold Buyer in Chirag Delhi | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Chirag Delhi at Bharat Gold Buyer, South Extension — Chirag Delhi metro (Magenta Line) via Kalkaji Mandir, or Outer Ring Road via Lajpat Nagar. Tested valuation & instant payment.",
    /* @__PURE__ */ jsx(ChiragDelhiPage, {}),
    areaSchemas("Chirag Delhi", "gold-buyer-in-chirag-delhi", areaFaqs("Chirag Delhi")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-sheikh-sarai",
    "Gold Buyer in Sheikh Sarai | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Sheikh Sarai at Bharat Gold Buyer, South Extension — via Press Enclave Road & Hauz Khas, or metro from Malviya Nagar/Chirag Delhi. Free testing & instant payment.",
    /* @__PURE__ */ jsx(SheikhSaraiPage, {}),
    areaSchemas("Sheikh Sarai", "gold-buyer-in-sheikh-sarai", areaFaqs("Sheikh Sarai")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-panchsheel-park",
    "Gold Buyer in Panchsheel Park | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Panchsheel Park at Bharat Gold Buyer, South Extension — a short drive via Siri Fort Road & Aurobindo Marg, or metro via Green Park & INA. Tested valuation & instant payment.",
    /* @__PURE__ */ jsx(PanchsheelParkPage, {}),
    areaSchemas("Panchsheel Park", "gold-buyer-in-panchsheel-park", areaFaqs("Panchsheel Park")),
    { priority: "0.8" }
  ),
  R(
    "/gold-buyer-in-vasant-kunj",
    "Gold Buyer in Vasant Kunj | Sell Gold — Bharat Gold Buyer (South Extension)",
    "Sell gold near Vasant Kunj at Bharat Gold Buyer, South Extension — via Nelson Mandela Marg & Ring Road, or Chhatarpur metro to INA. Machine-tested valuation & instant payment.",
    /* @__PURE__ */ jsx(VasantKunjPage, {}),
    areaSchemas("Vasant Kunj", "gold-buyer-in-vasant-kunj", areaFaqs("Vasant Kunj")),
    { priority: "0.8" }
  ),
  // ----- blog -----
  R(
    "/blog",
    "Blog | Gold Selling Tips & Guides, Delhi — Bharat Gold Buyer",
    "Guides on selling gold, silver & diamonds in Delhi: how price is calculated, documents needed, questions to ask, Karat Meter vs touchstone, and why rates are high.",
    /* @__PURE__ */ jsx(BlogIndexPage, {}),
    [bc([["Home", ""], ["Blog", "blog"]])]
  ),
  ...BLOGS.map(
    (b) => R("/" + b.slug, b.title, b.desc, /* @__PURE__ */ jsx(BlogPostPage, { blog: b }), blogPostSchemas(b), { ogtype: "article" })
  ),
  // ----- legal -----
  R(
    "/privacy-policy",
    "Privacy Policy | Bharat Gold Buyer",
    "How Bharat Gold Buyer collects, uses and protects your personal information when you sell gold or enquire on bharatgoldbuyer.com.",
    /* @__PURE__ */ jsx(PrivacyPage, {}),
    [bc([["Home", ""], ["Privacy Policy", "privacy-policy"]])]
  ),
  R(
    "/terms-and-conditions",
    "Terms & Conditions | Bharat Gold Buyer",
    "Terms governing gold, silver, diamond and coin buying services of Bharat Gold Buyer, South Extension, New Delhi.",
    /* @__PURE__ */ jsx(TermsPage, {}),
    [bc([["Home", ""], ["Terms & Conditions", "terms-and-conditions"]])]
  ),
  R(
    "/sitemap",
    "Sitemap | Bharat Gold Buyer",
    "Every page on bharatgoldbuyer.com — services, areas served, guides and legal pages of Bharat Gold Buyer, South Extension, New Delhi.",
    /* @__PURE__ */ jsx(SitemapPage, {}),
    [bc([["Home", ""], ["Sitemap", "sitemap"]])],
    { priority: "0.3" }
  )
];
const NOT_FOUND_ROUTE = {
  path: "/404",
  file: "404.html",
  head: {
    title: "Page Not Found | Bharat Gold Buyer",
    desc: "This page could not be found. Visit Bharat Gold Buyer, South Extension — sell gold, silver & diamonds with free German Karat Meter testing.",
    path: "/404",
    ogtype: "website",
    schemas: [bc([["Home", ""]])]
  },
  element: /* @__PURE__ */ jsx(NotFoundPage, {}),
  popup: false
};
const byPath = new Map(ROUTES.map((r) => [r.path, r]));
function normalizePath(raw) {
  let p = raw || "/";
  if (p === "/index.html" || p === "/index") p = "/";
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}
function getRoute(rawPath) {
  const p = normalizePath(rawPath);
  return byPath.get(p) || NOT_FOUND_ROUTE;
}
function allRoutes() {
  return [...ROUTES, NOT_FOUND_ROUTE];
}
const ANSWERS = [
  [/without bill|no bill|bill nahi/i, "Yes, you can sell gold without the original bill at our South Extension branch. Bring one valid government photo ID (Aadhaar, PAN, driving licence or passport). Purity is decided by the free German Karat Meter test, not the paperwork."],
  [/document|id proof|aadhaar|pan card/i, "You need one valid government photo ID — Aadhaar, PAN, driving licence or passport. A PAN card is needed if the transaction is ₹2 lakh or above. Original bills are helpful if you have them, but not compulsory."],
  [/rate|price|bhav|kitna milega|value/i, "Gold rates change every day, so we don't print a rate on the website — it would be stale within hours. Call or WhatsApp us on " + PHONE_D + " for today's buying rate, or use the Gold Value Calculator on this page with the rate we share. Your final valuation is calculated in front of you at the counter."],
  [/silver|chandi/i, "Yes, we buy silver jewellery, utensils, pooja articles and coins. They are weighed in front of you and valued by weight and purity. Walk in any day, 10 AM–8 PM — no appointment needed."],
  [/diamond|heera/i, "Yes, we buy diamond jewellery — rings, solitaires, earrings and sets. Diamonds are assessed alongside the gold or platinum setting by our trained staff, and the figures are explained before you decide."],
  [/pledged|loan|girvi/i, "Yes, we offer pledged gold release assistance. We help you settle the loan, release the gold and keep the difference. Call us on " + PHONE_D + " with your loan details and we'll guide you."],
  [/coin/i, "Yes, we buy gold and silver coins — bank, investment, temple and commemorative coins and bars — valued by weight and purity at the day's rate."],
  [/broken|damaged|toota/i, "Broken or damaged gold is welcome — broken chains, single earrings, dented bangles. Condition does not matter; the metal and its tested purity decide the value."],
  [/branch|address|location|where|kahan|direction|metro/i, "Our only branch: 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Nearest metro: South Extension (Pink Line). Open all 7 days, 10:00 AM – 8:00 PM."],
  [/time|open|hour|timing|kab/i, "We are open all 7 days, Monday to Sunday, 10:00 AM – 8:00 PM. No appointment is needed — just walk in."],
  [/payment|pay|cash|bank|cheque/i, "Once you accept our offer, payment is made in the same visit by cash, cheque or bank transfer, with a proper invoice. If you don't accept, you take your items back — free, no obligation."],
  [/test|purity|karat|machine/i, "Purity is tested free on a German Karat Meter (XRF) — completely non-destructive, no acid, no scratching. The measured purity is shown on screen in front of you."],
  [/sell|bechna|gold/i, "Selling is simple: visit our South Extension branch with your items and one photo ID, get free German Karat Meter testing and a transparent valuation, and receive payment in the same visit if you accept. No obligation to sell."],
  [/human|team|call|phone|talk|speak/i, "You can speak to our team directly — call " + PHONE_D + " or tap the WhatsApp button below. Open all 7 days, 10 AM–8 PM."]
];
const FALLBACK = "I can help with selling gold, silver and diamonds, documents, testing, payment and reaching our branch. For anything else, call us on " + PHONE_D + " — open all 7 days, 10 AM–8 PM.";
const CHIPS = ["Sell My Gold", "Check Gold Value", "Sell Silver", "Sell Diamonds", "Sell Gold Without Bill", "Required Documents", "Today's Gold Buying Rate", "Locate Our Branch", "Speak to Our Team"];
function answerFor(text) {
  for (const [re, a] of ANSWERS) if (re.test(text)) return a;
  return FALLBACK;
}
function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Namaste! I'm the Bharat Gold Buyer assistant. Ask me about selling gold, silver or diamonds, documents, testing or reaching our South Extension branch." }
  ]);
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs, open]);
  const ask = (text) => {
    const q = (text || "").trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "bot", text: answerFor(q) }]);
    setInput("");
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    open ? /* @__PURE__ */ jsxs("div", { className: "ai-panel", role: "dialog", "aria-label": "Bharat Gold Buyer AI Assistant", children: [
      /* @__PURE__ */ jsxs("div", { className: "ai-head", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Bharat Gold Buyer AI Assistant" }),
          /* @__PURE__ */ jsx("span", { children: "Instant answers · Open all 7 days, 10 AM–8 PM" })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "ai-close", "aria-label": "Close assistant", onClick: () => setOpen(false), children: "×" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ai-body", ref: bodyRef, children: [
        msgs.map((m, i) => /* @__PURE__ */ jsx("div", { className: "ai-msg " + m.from, children: m.text }, i)),
        /* @__PURE__ */ jsx("div", { className: "ai-chips", children: CHIPS.map((c) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => ask(c), children: c }, c)) })
      ] }),
      /* @__PURE__ */ jsxs("form", { className: "ai-input-row", onSubmit: (e) => {
        e.preventDefault();
        ask(input);
      }, children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            value: input,
            onChange: (e) => setInput(e.target.value),
            placeholder: "Ask about selling gold, documents...",
            "aria-label": "Ask the assistant"
          }
        ),
        /* @__PURE__ */ jsx("button", { type: "submit", className: "ai-send", children: "Send" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ai-actions", children: [
        /* @__PURE__ */ jsxs("a", { className: "ai-call", href: `tel:${PHONE}`, children: [
          "Call ",
          PHONE_D
        ] }),
        /* @__PURE__ */ jsx("a", { className: "ai-wa", href: WA, target: "_blank", rel: "noreferrer", children: "WhatsApp" })
      ] }),
      /* @__PURE__ */ jsx("a", { className: "ai-dir", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "Get Directions to Our Branch →" })
    ] }) : null,
    /* @__PURE__ */ jsx("button", { type: "button", className: "ai-pill", "aria-expanded": open, onClick: () => setOpen(!open), children: "✦ AI Assistant" })
  ] });
}
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "topbar", children: /* @__PURE__ */ jsxs("div", { className: "topbar-inner", children: [
      /* @__PURE__ */ jsx("span", { className: "topbar-addr", children: "South Extension, New Delhi" }),
      /* @__PURE__ */ jsxs("span", { children: [
        "Open All 7 Days · ",
        HOURS_D
      ] }),
      /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
      /* @__PURE__ */ jsx("a", { href: "tel:+919821598950", children: PHONE2_D }),
      /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL })
    ] }) }),
    /* @__PURE__ */ jsxs("nav", { className: "site-nav", children: [
      /* @__PURE__ */ jsxs("div", { className: "nav-inner", children: [
        /* @__PURE__ */ jsxs("a", { className: "logo", href: "/", "aria-label": "Bharat Gold Buyer — home", children: [
          /* @__PURE__ */ jsx("img", { src: "/images/logo.png", alt: "Bharat Gold Buyer logo", width: "44", height: "44", style: { borderRadius: "50%" } }),
          /* @__PURE__ */ jsxs("span", { className: "logo-text", children: [
            "Bharat Gold Buyer",
            /* @__PURE__ */ jsx("small", { children: "Sona Lao, Paise Pao" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("ul", { className: "nav-links", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/about", children: "About Us" }) }),
          /* @__PURE__ */ jsxs("li", { className: "dropdown", children: [
            /* @__PURE__ */ jsx("a", { href: "/what-we-buy", children: "Our Services ▾" }),
            /* @__PURE__ */ jsxs("div", { className: "dropdown-menu", children: [
              /* @__PURE__ */ jsx("a", { href: "/sell-gold", children: "Cash Against Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/cash-for-gold", children: "Cash for Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-old-gold", children: "Sell Old Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-broken-gold", children: "Sell Broken Gold Jewellery" }),
              /* @__PURE__ */ jsx("a", { href: "/scrap-gold-buyer", children: "Scrap Gold Buyer" }),
              /* @__PURE__ */ jsx("a", { href: "/gold-purity-testing", children: "Gold Purity Testing" }),
              /* @__PURE__ */ jsx("a", { href: "/gold-valuation", children: "Gold Valuation" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-coins", children: "Sell Gold & Silver Coins" }),
              /* @__PURE__ */ jsx("a", { href: "/release-pledged-gold", children: "Release Pledged Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/best-gold-buyer-in-delhi", children: "Best Gold Buyer in Delhi" }),
              /* @__PURE__ */ jsx("a", { href: "/gold-rate-today", children: "Gold Rate Today" }),
              /* @__PURE__ */ jsx("a", { href: "/where-to-sell-gold", children: "How & Where to Sell Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/safe-place-to-sell-gold", children: "Safe Place to Sell Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/old-gold-buyer-in-delhi", children: "Old Gold Buyer in Delhi" }),
              /* @__PURE__ */ jsx("a", { href: "/cash-for-gold-in-south-delhi", children: "Cash for Gold in South Delhi" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-gold-jewellery-in-south-delhi", children: "Sell Gold Jewellery in South Delhi" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-silver", children: "Cash for Silver" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-diamonds", children: "Cash for Diamond" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "dropdown", children: [
            /* @__PURE__ */ jsx("a", { href: "/our-locations", children: "Our Locations ▾" }),
            /* @__PURE__ */ jsxs("div", { className: "dropdown-menu", children: [
              /* @__PURE__ */ jsx("a", { className: "dd-all", href: "/our-locations", children: "All Locations & Branch" }),
              AREAS.slice(0, 13).map(([u, n]) => /* @__PURE__ */ jsxs("a", { href: "/" + u, children: [
                "Gold Buyer in ",
                n
              ] }, u))
            ] })
          ] }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/why-choose-us", children: "Why Choose Us" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/blog", children: "Blog" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/contact", children: "Contact Us" }) })
        ] }),
        /* @__PURE__ */ jsx("a", { className: "nav-phone nav-phone-desktop", href: "/contact", children: "Get a Free Quote" }),
        /* @__PURE__ */ jsx("button", { className: "hamburger", "aria-expanded": menuOpen, "aria-label": "Toggle menu", onClick: () => setMenuOpen(!menuOpen), children: "☰" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mobile-menu" + (menuOpen ? " open" : ""), onClick: () => setMenuOpen(false), children: [
        /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }),
        /* @__PURE__ */ jsx("a", { href: "/about", children: "About Us" }),
        /* @__PURE__ */ jsx("a", { href: "/what-we-buy", children: "What We Buy" }),
        /* @__PURE__ */ jsx("a", { href: "/sell-gold", children: "Cash Against Gold" }),
        /* @__PURE__ */ jsx("a", { href: "/sell-silver", children: "Cash For Silver" }),
        /* @__PURE__ */ jsx("a", { href: "/sell-diamonds", children: "Cash For Diamond" }),
        /* @__PURE__ */ jsx("a", { href: "/sell-coins", children: "Sell Gold & Silver Coins" }),
        /* @__PURE__ */ jsx("a", { href: "/gold-buyer-near-me", children: "Gold Buyer Near Me" }),
        /* @__PURE__ */ jsx("a", { href: "/instant-cash-for-gold", children: "Instant Cash for Gold" }),
        /* @__PURE__ */ jsx("a", { href: "/release-pledged-gold", children: "Release Pledged Gold" }),
        /* @__PURE__ */ jsx("a", { href: "/gold-rate-today", children: "Gold Rate Today" }),
        /* @__PURE__ */ jsx("a", { href: "/process", children: "How It Works" }),
        /* @__PURE__ */ jsx("a", { href: "/our-locations", children: "Our Locations" }),
        /* @__PURE__ */ jsx("span", { className: "mm-label", children: "Areas We Serve" }),
        AREAS.map(([u, n]) => /* @__PURE__ */ jsxs("a", { href: "/" + u, children: [
          "Gold Buyer in ",
          n
        ] }, u)),
        /* @__PURE__ */ jsx("a", { href: "/why-choose-us", children: "Why Choose Us" }),
        /* @__PURE__ */ jsx("a", { href: "/gallery", children: "Gallery" }),
        /* @__PURE__ */ jsx("a", { href: "/faq", children: "FAQs" }),
        /* @__PURE__ */ jsx("a", { href: "/blog", children: "Blog" }),
        /* @__PURE__ */ jsx("a", { href: "/contact", children: "Contact Us" })
      ] })
    ] })
  ] });
}
function LeadPopup() {
  const [status, setStatus] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let shown = false;
    try {
      shown = !!sessionStorage.getItem("bgb_popup_shown");
    } catch (e) {
    }
    if (shown) return void 0;
    const t = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem("bgb_popup_shown", "1");
      } catch (e) {
      }
    }, 5e3);
    return () => clearTimeout(t);
  }, []);
  const close = () => setOpen(false);
  const onSubmit = makeSubmitHandler(
    (form) => "Free Gold Valuation Request — wants to sell: " + (form.item && form.item.value || "Gold Jewellery"),
    setStatus,
    () => setTimeout(close, 1500)
  );
  const scrollToForm = () => {
    close();
    setTimeout(() => {
      const el = document.getElementById("enquire");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "popup-overlay" + (open ? " open" : ""),
      id: "lead-popup",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "popup-title",
      onClick: (e) => {
        if (e.target === e.currentTarget) close();
      },
      children: /* @__PURE__ */ jsxs("div", { className: "popup-modal", children: [
        /* @__PURE__ */ jsx("button", { className: "popup-close", "aria-label": "Close popup", onClick: close, children: "×" }),
        /* @__PURE__ */ jsx("div", { className: "popup-media", children: /* @__PURE__ */ jsx("img", { src: IMG.popup, alt: "Gold jewellery and cash — sell your old gold, silver and diamonds at Bharat Gold Buyer, South Extension, Delhi", loading: "lazy" }) }),
        /* @__PURE__ */ jsxs("div", { className: "popup-panel", children: [
          /* @__PURE__ */ jsx("div", { className: "popup-eyebrow", children: "Bharat Gold Buyer · South Extension" }),
          /* @__PURE__ */ jsx("h3", { id: "popup-title", children: "Sell Your Old Gold, Silver & Diamonds" }),
          /* @__PURE__ */ jsx("p", { className: "pop-sub", children: "Free German Karat Meter purity testing, transparent valuation and instant payment at our South Extension branch. No obligation to sell." }),
          /* @__PURE__ */ jsxs("div", { className: "popup-chips", children: [
            /* @__PURE__ */ jsx("span", { children: "🏆 5+ Years" }),
            /* @__PURE__ */ jsx("span", { children: "👥 2000+ Customers" }),
            /* @__PURE__ */ jsx("span", { children: "📅 Open All 7 Days" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "popup-actions", children: [
            /* @__PURE__ */ jsx("button", { type: "button", className: "btn-gold", onClick: scrollToForm, children: "Get Free Valuation" }),
            /* @__PURE__ */ jsxs("div", { className: "popup-2btns", children: [
              /* @__PURE__ */ jsx("a", { className: "btn-outline", href: `tel:${PHONE}`, children: "📞 Call Now" }),
              /* @__PURE__ */ jsx("a", { className: "btn-wa", href: WA, target: "_blank", rel: "noreferrer", children: "💬 WhatsApp" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "popup-body", children: [
            /* @__PURE__ */ jsx("div", { className: "pop-form-title", children: "Or Request a Callback" }),
            /* @__PURE__ */ jsxs("form", { id: "lead-popup-form", onSubmit, children: [
              /* @__PURE__ */ jsx("input", { type: "text", name: "name", placeholder: "Your Full Name", required: true }),
              /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", placeholder: "Mobile Number", required: true, pattern: "[0-9]{10}", maxLength: "10" }),
              /* @__PURE__ */ jsxs("select", { name: "item", defaultValue: "Gold Jewellery", "aria-label": "What do you want to sell?", children: [
                /* @__PURE__ */ jsx("option", { children: "Gold Jewellery" }),
                /* @__PURE__ */ jsx("option", { children: "Silver Items" }),
                /* @__PURE__ */ jsx("option", { children: "Diamond Jewellery" }),
                /* @__PURE__ */ jsx("option", { children: "Gold / Silver Coins" }),
                /* @__PURE__ */ jsx("option", { children: "Other" })
              ] }),
              /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold", children: "Request a Callback" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "popup-note", id: "popup-status", children: /* @__PURE__ */ jsx(EnquiryStatus, { status, defaultText: "We'll call you back — no spam, ever." }) })
          ] })
        ] })
      ] })
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("section", { className: "cta-band", id: "contact-cta", children: [
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", style: { maxWidth: "640px" }, children: "Ready to Sell Your Old Gold?" }),
      /* @__PURE__ */ jsxs("p", { className: "cta-sub", children: [
        "Walk in to our South Extension branch or call now. Free German Karat Meter valuation, no obligation, convenient payment when you accept. Open all 7 days, ",
        HOURS_D,
        "."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cta-btns", children: [
        /* @__PURE__ */ jsx("a", { className: "btn-gold", href: "/#enquire", children: "Get Free Valuation" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline-light", href: `tel:${PHONE}`, children: "Call Now" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline-light", href: WA, target: "_blank", rel: "noreferrer", children: "WhatsApp Us" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline-light", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "Get Directions" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("footer", { children: [
      /* @__PURE__ */ jsxs("div", { className: "footer-grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "footer-logo-row", children: [
            /* @__PURE__ */ jsx("img", { src: "/images/logo.png", alt: "Bharat Gold Buyer logo", width: "46", height: "46", style: { borderRadius: "50%" } }),
            /* @__PURE__ */ jsxs("div", { className: "footer-brand", children: [
              "Bharat Gold Buyer",
              /* @__PURE__ */ jsx("small", { children: "Sona Lao, Paise Pao" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "footer-desc", children: "Sona Lao, Paise Pao. We buy gold, silver, diamonds and coins with free German Karat Meter purity testing, transparent valuation and convenient payment at our South Extension branch in New Delhi." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Quick Links" }),
          /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }),
          /* @__PURE__ */ jsx("a", { href: "/about", children: "About Us" }),
          /* @__PURE__ */ jsx("a", { href: "/what-we-buy", children: "What We Buy" }),
          /* @__PURE__ */ jsx("a", { href: "/process", children: "How It Works" }),
          /* @__PURE__ */ jsx("a", { href: "/why-choose-us", children: "Why Choose Us" }),
          /* @__PURE__ */ jsx("a", { href: "/gallery", children: "Gallery" }),
          /* @__PURE__ */ jsx("a", { href: "/blog", children: "Blog" }),
          /* @__PURE__ */ jsx("a", { href: "/faq", children: "FAQs" }),
          /* @__PURE__ */ jsx("a", { href: "/contact", children: "Contact Us" }),
          /* @__PURE__ */ jsx("a", { href: "/sitemap", children: "Sitemap" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Our Services" }),
          /* @__PURE__ */ jsx("a", { href: "/sell-gold", children: "Cash Against Gold" }),
          /* @__PURE__ */ jsx("a", { href: "/cash-for-gold", children: "Cash for Gold" }),
          /* @__PURE__ */ jsx("a", { href: "/sell-old-gold", children: "Sell Old Gold" }),
          /* @__PURE__ */ jsx("a", { href: "/sell-broken-gold", children: "Sell Broken Gold Jewellery" }),
          /* @__PURE__ */ jsx("a", { href: "/scrap-gold-buyer", children: "Scrap Gold Buyer" }),
          /* @__PURE__ */ jsx("a", { href: "/gold-purity-testing", children: "Gold Purity Testing" }),
          /* @__PURE__ */ jsx("a", { href: "/gold-valuation", children: "Gold Valuation" }),
          /* @__PURE__ */ jsx("a", { href: "/gold-exchange", children: "Gold Exchange Service" }),
          /* @__PURE__ */ jsx("a", { href: "/instant-cash-for-gold", children: "Instant Cash for Gold" }),
          /* @__PURE__ */ jsx("a", { href: "/gold-buyer-near-me", children: "Gold Buyer Near Me" }),
          /* @__PURE__ */ jsx("a", { href: "/sell-silver", children: "Cash for Silver" }),
          /* @__PURE__ */ jsx("a", { href: "/sell-diamonds", children: "Cash for Diamond" }),
          /* @__PURE__ */ jsx("a", { href: "/sell-coins", children: "Sell Gold & Silver Coins" }),
          /* @__PURE__ */ jsx("a", { href: "/release-pledged-gold", children: "Release Pledged Gold" }),
          /* @__PURE__ */ jsx("a", { href: "/best-gold-buyer-in-delhi", children: "Best Gold Buyer in Delhi" }),
          /* @__PURE__ */ jsx("a", { href: "/gold-rate-today", children: "Gold Rate Today" }),
          /* @__PURE__ */ jsx("a", { href: "/where-to-sell-gold", children: "How & Where to Sell Gold" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Areas We Serve" }),
          AREAS.slice(0, 13).map(([u, n]) => /* @__PURE__ */ jsxs("a", { href: "/" + u, children: [
            "Gold Buyer in ",
            n
          ] }, u)),
          /* @__PURE__ */ jsx("a", { href: "/our-locations", children: "All Areas & Branch →" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Latest Blogs" }),
          [...BLOGS].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 4).map((b) => /* @__PURE__ */ jsx("a", { href: "/" + b.slug, children: b.h1 }, b.slug)),
          /* @__PURE__ */ jsx("a", { href: "/blog", children: "All Articles →" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Contact & Hours" }),
          /* @__PURE__ */ jsx("p", { className: "footer-desc", children: ADDRESS_LINE }),
          /* @__PURE__ */ jsxs("p", { className: "footer-desc", children: [
            /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("a", { href: "tel:+919821598950", children: PHONE2_D }),
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }),
            /* @__PURE__ */ jsx("br", {}),
            "Open All 7 Days: ",
            HOURS_D,
            /* @__PURE__ */ jsx("br", {}),
            "Nearest Metro: South Extension (Pink Line)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "footer-bottom", children: /* @__PURE__ */ jsxs("span", { children: [
        "© 2026 Bharat Gold Buyer. All Rights Reserved. | ",
        ADDRESS_LINE
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(AiAssistant, {}),
    /* @__PURE__ */ jsxs("div", { className: "sticky-call", children: [
      /* @__PURE__ */ jsxs("a", { href: `tel:${PHONE}`, className: "sc-call", children: [
        "📞 Call ",
        PHONE_D
      ] }),
      /* @__PURE__ */ jsx("a", { href: WA, target: "_blank", rel: "noreferrer", className: "sc-wa", children: "💬 WhatsApp" })
    ] })
  ] });
}
function Layout({ children, popup = false }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsxs("main", { id: "main", children: [
      popup ? /* @__PURE__ */ jsx(LeadPopup, {}) : null,
      children
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function App({ path }) {
  const route = getRoute(path);
  return /* @__PURE__ */ jsx(Layout, { popup: route.popup, children: route.element });
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function buildHead({ title, desc, path, ogtype = "website", schemas = [] }) {
  const url = DOMAIN + path;
  const ld = JSON.stringify(graphLd(schemas), null, 1);
  const gtmScript = "";
  const verifyMeta = "";
  return `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{'analytics_storage':'denied','ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied'});<\/script>
${gtmScript}<meta charset="UTF-8">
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
<meta property="og:image" content="${DOMAIN}/images/og-image.jpg">
<meta property="og:site_name" content="${NAME}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${DOMAIN}/images/og-image.jpg">
<link rel="icon" href="/images/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="/images/icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/images/icon-512.png">
<link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#2E1A0C">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
${verifyMeta}<script type="application/ld+json">
${ld}
<\/script>`;
}
function render(path) {
  const route = getRoute(path);
  const html = renderToString(/* @__PURE__ */ jsx(App, { path }));
  return { head: buildHead(route.head), file: route.file, html, route };
}
export {
  allRoutes,
  getRoute,
  render
};
