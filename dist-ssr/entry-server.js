import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import React, { useState, useRef, useEffect, useCallback } from "react";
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
  about: "/images/about-gold.webp",
  gold: "/images/photo-gold2.webp",
  silver: "/images/photo-silver.webp",
  diamond: "/images/photo-diamond.webp",
  coins: "/images/photo-coins.webp",
  testing: "/images/feat-testing.webp",
  chart: "/images/gold-rate-chart.webp",
  store: "/images/store-front.webp"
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
    "/images/blog-1.webp",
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
    "/images/blog-2.webp",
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
  return /* @__PURE__ */ jsxs("div", { className: "hero-form-card", id: "hero-form-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "hf-head", children: [
      /* @__PURE__ */ jsx("h2", { children: "Get a Free Quote" }),
      /* @__PURE__ */ jsx("p", { children: "Tell us what you're selling — we'll call you back with today's rate." })
    ] }),
    /* @__PURE__ */ jsxs("form", { className: "hero-form", id: "hero-form", onSubmit, children: [
      /* @__PURE__ */ jsx("input", { type: "text", name: "name", placeholder: "Your Full Name", required: true }),
      /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", placeholder: "Mobile Number", required: true, pattern: "[0-9]{10}", maxLength: "10" }),
      /* @__PURE__ */ jsxs("select", { name: "item", required: true, defaultValue: "", children: [
        /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "What do you want to sell?" }),
        opts.map((o) => /* @__PURE__ */ jsx("option", { value: o, children: o }, o))
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold", style: { width: "100%" }, children: "Get Free Quote" }),
      /* @__PURE__ */ jsx("p", { className: "form-note", id: "hero-form-status", children: /* @__PURE__ */ jsx(EnquiryStatus, { status, defaultText: "No spam — we'll only call about your enquiry." }) })
    ] })
  ] });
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
function ServiceHero({ h1, intro, bullets, formOptions }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "hero", id: "hero", children: /* @__PURE__ */ jsxs("div", { className: "hero-inner", children: [
      /* @__PURE__ */ jsxs("div", { className: "hero-left", children: [
        /* @__PURE__ */ jsx("div", { className: "hero-tag", children: "📍 South Extension, New Delhi" }),
        /* @__PURE__ */ jsx("h1", { className: "hero-title", style: { fontSize: "42px", lineHeight: "1.15" }, children: h1 }),
        /* @__PURE__ */ jsx("p", { className: "hero-subtitle", children: intro }),
        /* @__PURE__ */ jsx("ul", { className: "hero-bullets", children: bullets.slice(0, 3).map((b, i) => /* @__PURE__ */ jsx("li", { children: b }, i)) }),
        /* @__PURE__ */ jsxs("div", { className: "hero-btns", children: [
          /* @__PURE__ */ jsxs("a", { className: "btn-gold", href: `tel:${PHONE}`, children: [
            "📞 Call ",
            PHONE_D
          ] }),
          /* @__PURE__ */ jsx("a", { className: "btn-outline", href: WA, target: "_blank", rel: "noreferrer", children: "💬 WhatsApp Us" })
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
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-nongold", children: "Non-gold component weight (grams)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-nongold",
            type: "number",
            min: "0",
            step: "0.01",
            inputMode: "decimal",
            placeholder: "Stones, enamel etc. — e.g. 1.5",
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
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-custom", children: "Custom purity % (optional override)" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "calc-custom",
            type: "number",
            min: "0",
            max: "100",
            step: "0.1",
            inputMode: "decimal",
            placeholder: "e.g. 91.6",
            value: custom,
            onChange: (e) => setCustom(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calc-field", children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-rate", children: "Pure-gold (24K) buying rate per gram (₹)" }),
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
        /* @__PURE__ */ jsx("label", { htmlFor: "calc-deduct", children: "Disclosed deductions (₹, optional)" }),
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
        /* @__PURE__ */ jsx("span", { children: "Less: disclosed deductions" }),
        /* @__PURE__ */ jsx("span", { children: valid ? inr(d) : dash })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bd-total", children: [
        /* @__PURE__ */ jsx("span", { children: "Estimated Net Value" }),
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
        /* @__PURE__ */ jsx("input", { type: "text", name: "name", placeholder: "Full Name", required: true }),
        /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", placeholder: "Mobile Number (10-digit)", required: true, pattern: "[0-9]{10}", maxLength: "10" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "form-2col", children: [
        /* @__PURE__ */ jsxs("select", { name: "item", required: true, defaultValue: "", children: [
          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Item type" }),
          /* @__PURE__ */ jsx("option", { children: "Gold Jewellery" }),
          /* @__PURE__ */ jsx("option", { children: "Silver Items" }),
          /* @__PURE__ */ jsx("option", { children: "Diamond Jewellery" }),
          /* @__PURE__ */ jsx("option", { children: "Gold / Silver Coins" }),
          /* @__PURE__ */ jsx("option", { children: "Pledged Gold Release" }),
          /* @__PURE__ */ jsx("option", { children: "Other" })
        ] }),
        /* @__PURE__ */ jsx("input", { type: "number", name: "weight", min: "0", step: "0.01", inputMode: "decimal", placeholder: "Approximate weight (grams, optional)" })
      ] }),
      /* @__PURE__ */ jsxs("select", { name: "contactMethod", defaultValue: "Phone Call", "aria-label": "Preferred contact method", children: [
        /* @__PURE__ */ jsx("option", { children: "Phone Call" }),
        /* @__PURE__ */ jsx("option", { children: "WhatsApp" }),
        /* @__PURE__ */ jsx("option", { children: "Email" })
      ] }),
      /* @__PURE__ */ jsx("textarea", { name: "message", placeholder: "Message (optional)", rows: "3" }),
      /* @__PURE__ */ jsxs("label", { className: "consent-row", children: [
        /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
        /* @__PURE__ */ jsx("span", { children: "I agree to be contacted by Bharat Gold Buyer about my enquiry by phone, WhatsApp or email." })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold", style: { width: "100%" }, children: "Request Free Valuation" }),
      /* @__PURE__ */ jsx("p", { className: "form-note", id: "valuation-form-status", children: /* @__PURE__ */ jsx(EnquiryStatus, { status, defaultText: "No spam — we'll only contact you about your enquiry." }) })
    ] })
  ] });
}
const FEATURES6 = [
  ["🔬", "German Karat Meter Testing"],
  ["🧮", "Free Gold Valuation"],
  ["🏷️", "Transparent Pricing"],
  ["🛡️", "Non-Destructive Testing"],
  ["📅", "Open All 7 Days"],
  ["🤝", "No Obligation to Sell"]
];
const STATS6 = [
  ["13", "Areas Served", "Across Delhi — all served from our one South Extension branch"],
  ["21", "Services", "Cash for gold, silver, diamonds, coins & pledged gold release"],
  ["7 Days", "Open Every Week", "Mon–Sun, 10 AM–8 PM"],
  ["3", "Precious Metals We Buy", "Gold · Silver · Diamond"],
  ["5+", "Years of Experience", "Buying gold, silver & diamonds in Delhi"],
  ["2000+", "Customers Served", "At our South Extension branch"]
];
const BUY6 = [
  [IMG.gold, "Gold Jewellery", "Rings, chains, bangles, necklaces and earrings — valued by tested purity at the day's rate.", "/sell-gold", "Sell Gold Jewellery →"],
  [IMG.silver, "Silver Jewellery & Articles", "Silver jewellery, utensils, pooja articles and ornaments, weighed in front of you.", "/sell-silver", "Sell Silver Items →"],
  [IMG.diamond, "Diamond Jewellery", "Diamond rings, solitaires, earrings and set jewellery, evaluated carefully by trained staff.", "/sell-diamonds", "Sell Diamond Jewellery →"],
  [IMG.coins, "Gold & Silver Coins", "Bank, investment, temple and commemorative coins and bars, valued by weight and purity.", "/sell-coins", "Sell Coins →"],
  [IMG.about, "Broken or Damaged Gold", "Broken chains, single earrings, dented bangles — condition does not matter, the metal does.", "/sell-broken-gold", "Sell Broken Gold →"],
  [IMG.store, "Pledged Gold Release Assistance", "Gold pledged against a loan? We help you settle, release it and keep the difference.", "/release-pledged-gold", "Release Pledged Gold →"]
];
const WHY8 = [
  ["🧮", "Professional Valuation", "Weight, purity and the day's rate — calculated in front of you."],
  ["🛡️", "Transparent Process", "Testing to pricing, explained clearly before you decide."],
  ["🔬", "Free Testing", "German Karat Meter purity test — free, always."],
  ["👨‍💼", "Experienced Staff", "Evaluations by certified, trained professionals."],
  ["⚡", "Convenient Payment", "Cash, cheque or bank transfer — in the same visit, once you accept."],
  ["📍", "Physical Store in South Delhi", "A fixed branch at Wazir Nagar, South Extension — walk in any day."],
  ["🤝", "Customer-Friendly Service", "No pressure, no hurry — decide at your own pace."],
  ["↩️", "No Obligation", "Don't like the offer? Take your items back, free of charge."]
];
const GALLERY6 = [
  [IMG.hero, "Gold jewellery and cash — what we buy at Bharat Gold Buyer"],
  [IMG.gold, "Gold jewellery we buy — necklaces, bangles and earrings"],
  [IMG.silver, "Silver items we buy — utensils, bangles and articles"],
  [IMG.diamond, "Diamond jewellery we buy — rings and solitaires"],
  [IMG.coins, "Gold and silver coins we buy"],
  [IMG.testing, "German Karat Meter purity testing at our counter"]
];
function HomePage() {
  const latestBlogs = [...BLOGS].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 4);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "hero", id: "hero", children: /* @__PURE__ */ jsxs("div", { className: "hero-inner", children: [
      /* @__PURE__ */ jsxs("div", { className: "hero-left", children: [
        /* @__PURE__ */ jsx("div", { className: "hero-tag", children: "Trusted Gold Buyer in Delhi" }),
        /* @__PURE__ */ jsxs("h1", { className: "hero-title", children: [
          "Cash Against ",
          /* @__PURE__ */ jsx("span", { className: "gold", children: "Gold" }),
          ", ",
          /* @__PURE__ */ jsx("span", { className: "gold", children: "Silver" }),
          " & ",
          /* @__PURE__ */ jsx("span", { className: "gold", children: "Diamonds" }),
          " in Delhi"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "hero-subtitle", children: "Get a fair value for your gold, silver, diamonds and coins with free German Karat Meter purity testing, transparent valuation and instant payment at our South Extension branch. Sona Lao, Paise Pao." }),
        /* @__PURE__ */ jsxs("div", { className: "hero-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn-gold", href: "#enquire", children: "Get Free Valuation" }),
          /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "📍 Locate Our Branch" }),
          /* @__PURE__ */ jsx("a", { className: "btn-ghost", href: `tel:${PHONE}`, children: "📞 Call Now" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hero-checks", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Free Purity Testing"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Transparent Valuation"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Convenient Payment"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " No Obligation to Sell"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hero-right", children: /* @__PURE__ */ jsx("div", { className: "hero-arch", children: /* @__PURE__ */ jsx("img", { src: IMG.hero, alt: "Cash paid over gold bars and jewellery — sell gold, silver and diamonds at Bharat Gold Buyer, South Extension, Delhi", width: "600", height: "700", fetchpriority: "high" }) }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", style: { paddingTop: "44px", paddingBottom: "10px" }, children: /* @__PURE__ */ jsx("div", { className: "ctr", children: /* @__PURE__ */ jsx("div", { className: "feat-strip", children: FEATURES6.map(([icon, t], i) => /* @__PURE__ */ jsxs("div", { className: "feat-card", children: [
      /* @__PURE__ */ jsx("div", { className: "feat-icon", children: icon }),
      /* @__PURE__ */ jsx("div", { className: "feat-title", children: t })
    ] }, i)) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", style: { paddingTop: "26px", paddingBottom: "54px" }, children: /* @__PURE__ */ jsx("div", { className: "ctr", children: /* @__PURE__ */ jsx("div", { className: "stats-grid", children: STATS6.map(([num, lbl, sub], i) => /* @__PURE__ */ jsxs("div", { className: "stat-card", children: [
      /* @__PURE__ */ jsx("div", { className: "stat-num", children: num }),
      /* @__PURE__ */ jsx("div", { className: "stat-lbl", children: lbl }),
      /* @__PURE__ */ jsx("div", { className: "stat-sub", children: sub })
    ] }, i)) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", style: { paddingTop: "54px" }, children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Our Gold Buying Services" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "What We Buy" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto" }, children: "We purchase a wide range of valuable items and offer a fair, transparent price for each." }),
      /* @__PURE__ */ jsx("div", { className: "buy-cards cols-3", children: BUY6.map(([img, t, d, u, link], i) => /* @__PURE__ */ jsxs("div", { className: "buy-card stack", children: [
        /* @__PURE__ */ jsx("div", { className: "bc-media", children: /* @__PURE__ */ jsx(SkeletonImg, { src: img, alt: t + " — Bharat Gold Buyer, Delhi", className: "skel-fill" }) }),
        /* @__PURE__ */ jsxs("div", { className: "bc-body", children: [
          /* @__PURE__ */ jsx("h3", { children: t }),
          /* @__PURE__ */ jsx("p", { children: d }),
          /* @__PURE__ */ jsx("a", { href: u, children: link })
        ] })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Watch" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Bharat Gold Buyer in Action" }),
      /* @__PURE__ */ jsxs("div", { className: "watch-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "film-card", children: [
          /* @__PURE__ */ jsx("div", { className: "film-media", children: /* @__PURE__ */ jsx("video", { controls: true, preload: "none", poster: IMG.hero, "aria-label": "Sona Lao, Paise Pao — Bharat Gold Buyer promotional film", children: /* @__PURE__ */ jsx("source", { src: "/videos/sona-lao-paise-pao.mp4", type: "video/mp4" }) }) }),
          /* @__PURE__ */ jsxs("div", { className: "film-body", children: [
            /* @__PURE__ */ jsx("h3", { children: "Sona Lao, Paise Pao" }),
            /* @__PURE__ */ jsx("p", { children: "Turn unused gold lying in the locker into money that works for you — old jewellery, coins and broken pieces, valued transparently at our counter." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "film-card", children: [
          /* @__PURE__ */ jsx("div", { className: "film-media", children: /* @__PURE__ */ jsxs("a", { className: "film-poster", href: "/process", "aria-label": "How selling works — 3 simple steps", children: [
            /* @__PURE__ */ jsx("img", { src: IMG.testing, alt: "How selling gold works at Bharat Gold Buyer — German Karat Meter testing, valuation and instant payment", loading: "lazy" }),
            /* @__PURE__ */ jsx("span", { className: "film-tag", children: "3 Steps" }),
            /* @__PURE__ */ jsx("span", { className: "play-badge", children: "▶" })
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "film-body", children: [
            /* @__PURE__ */ jsx("h3", { children: "How Selling Works — 3 Simple Steps" }),
            /* @__PURE__ */ jsx("p", { children: "Visit our branch, get your gold evaluated on the German Karat Meter in front of you, and receive instant payment when you accept. See the full process →" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "film-note", children: "Promotional films with illustrative imagery — not footage of our branch. Visit us in South Extension to see the real process." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", id: "about", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "About Bharat Gold Buyer" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Best Gold, Silver & Diamond Buyer in Delhi NCR" }),
      /* @__PURE__ */ jsxs("div", { className: "sell-now-wrap", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "img-box", children: /* @__PURE__ */ jsx(SkeletonImg, { className: "skel-fill", src: IMG.about, alt: "Gold bangle and diamond ring — Bharat Gold Buyer, South Extension, Delhi", width: "500", height: "375" }) }),
          /* @__PURE__ */ jsx("p", { style: { marginTop: "12px", fontSize: "13px", color: "var(--gray)" }, children: "⭐⭐⭐⭐⭐ Rated by customers on Google — visit us and judge the process yourself." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { style: { fontSize: "15px", color: "var(--gray)", lineHeight: "1.8" }, children: [
            /* @__PURE__ */ jsx("strong", { children: "Sona Lao, Paise Pao — Trusted Gold Buyers Near You." }),
            " Looking to sell gold for instant cash? Bharat Gold Buyer is a trusted gold, silver and diamond buyer in Delhi NCR, offering fair market value for your gold, silver and diamonds. If you are searching for cash for gold near me, or a reliable place to sell gold in South Delhi, we make the process quick, secure and transparent."
          ] }),
          /* @__PURE__ */ jsx("p", { style: { fontSize: "15px", color: "var(--gray)", lineHeight: "1.8", marginTop: "12px" }, children: "Our single branch at Wazir Nagar, South Extension, provides professional evaluation, instant payouts and complete transparency in every transaction — with no hidden charges. Customers travel to us from across South Delhi and Delhi NCR." }),
          /* @__PURE__ */ jsxs("ul", { className: "sell-bullets", style: { marginTop: "16px" }, children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              /* @__PURE__ */ jsx("strong", { children: "Fair & Transparent Valuation" }),
              " — get the right price for your jewellery, calculated in front of you."
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              /* @__PURE__ */ jsx("strong", { children: "Certified Testing" }),
              " — purity checked on a German Karat Meter machine, without damaging your jewellery."
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "dot" }),
              /* @__PURE__ */ jsx("strong", { children: "Instant Payment" }),
              " — receive cash, cheque or bank transfer in the same visit, once you accept."
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { marginTop: "26px", display: "flex", gap: "12px", flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsx("a", { className: "btn-gold", href: "/about", children: "Learn More About Us" }),
            /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "📍 Find Our Branch" })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", id: "calculator", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Gold Value Calculator" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Estimate What Your Gold Is Worth" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto" }, children: "The same maths we use at the counter: net metal weight × purity × the day's buying rate. Try it with your own numbers." }),
      /* @__PURE__ */ jsx(GoldCalculator, {})
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "How It Works" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "How to Sell Your Gold in 3 Easy Steps" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto" }, children: "A simple, transparent and secure process to get a fair value for your gold, silver or diamonds." }),
      /* @__PURE__ */ jsx(ProcessSteps, {}),
      /* @__PURE__ */ jsxs("div", { style: { textAlign: "center", marginTop: "26px", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, children: "📞 Call Now" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "📍 Get Directions" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Purity Testing" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "German Karat Meter vs the Old Touchstone Test" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto" }, children: "Before price comes purity — and the method that produces the purity figure decides what you get paid." }),
      /* @__PURE__ */ jsxs("table", { className: "compare-table", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", {}),
          /* @__PURE__ */ jsx("th", { children: "German Karat Meter (XRF)" }),
          /* @__PURE__ */ jsx("th", { children: "Traditional Touchstone" })
        ] }) }),
        /* @__PURE__ */ jsxs("tbody", { children: [
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "How it works" }),
            /* @__PURE__ */ jsx("td", { children: "X-ray fluorescence (XRF): the machine analyses the reflected signal and measures the exact metal composition of your item." }),
            /* @__PURE__ */ jsx("td", { children: "The item is rubbed on a black touchstone to leave a metal streak, acids of known strength are applied, and the reaction is judged by eye." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Effect on jewellery" }),
            /* @__PURE__ */ jsx("td", { children: "Completely non-destructive — nothing is rubbed, scratched, cut, heated or dissolved. Your jewellery comes off the machine exactly as it went on." }),
            /* @__PURE__ */ jsx("td", { children: "Physically scratches the piece and uses acid — the item is marked during the test itself." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Reading" }),
            /* @__PURE__ */ jsx("td", { children: "A measured percentage shown on screen in front of you — for example 22K, 91.6% — which you can see, photograph and compare at another counter." }),
            /* @__PURE__ */ jsx("td", { children: "An approximate karat, estimated by the tester's eye. It reads only the surface, and two testers can read the same streak differently." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Good to know" }),
            /* @__PURE__ */ jsx("td", { children: "Because purity is measured and displayed, the rest is simple, checkable maths: pure-gold weight = item weight × measured purity, payout = pure-gold weight × the day's rate." }),
            /* @__PURE__ */ jsx("td", { children: "When purity is estimated, the estimate protects the buyer — an uncertain piece is priced at the lower figure, and the difference comes out of your payout." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("p", { style: { textAlign: "center", marginTop: "22px" }, children: /* @__PURE__ */ jsx("a", { href: "/gold-purity-testing", children: "See how our purity testing works →" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Why Choose Us" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Why Sellers Choose Bharat Gold Buyer" }),
      /* @__PURE__ */ jsx("div", { className: "why-grid", children: WHY8.map(([icon, t, s], i) => /* @__PURE__ */ jsxs("div", { className: "feat-card", style: { width: "auto", textAlign: "left" }, children: [
        /* @__PURE__ */ jsx("div", { className: "feat-icon", children: icon }),
        /* @__PURE__ */ jsx("div", { className: "feat-title", children: t }),
        /* @__PURE__ */ jsx("div", { className: "feat-sub", children: s })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsx("div", { className: "ctr", children: /* @__PURE__ */ jsxs("div", { className: "rate-band", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Today's Gold Rate" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Contact Us for Today's Buying Rate" }),
      /* @__PURE__ */ jsx("p", { children: "Gold rates change every day. The rate you see in the news is a market reference rate — it is not a buying rate, and any number printed on a website would be stale within hours. We share today's actual buying rate directly when you call or message us, and your valuation at the counter is calculated with that day's rate, in front of you." }),
      /* @__PURE__ */ jsxs("div", { className: "cta-btns", children: [
        /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, children: "📞 Call for Today's Rate" }),
        /* @__PURE__ */ jsx("a", { className: "btn-wa", href: WA, target: "_blank", rel: "noreferrer", children: "💬 WhatsApp Us" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: "/gold-rate-today", children: "How the Rate Works →" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", style: { textAlign: "center" }, children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Customer Reviews" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "See What Our Customers Say" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto 26px" }, children: "Read genuine customer reviews on our Google Business listing — we link you straight to the source rather than copying testimonials here." }),
      /* @__PURE__ */ jsx("a", { className: "btn-gold", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "⭐ View Reviews on Google" })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Gallery" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "What We Buy, Up Close" }),
      /* @__PURE__ */ jsx("div", { className: "gallery-grid", children: GALLERY6.map(([src, cap], i) => /* @__PURE__ */ jsxs("figure", { className: "gallery-item", children: [
        /* @__PURE__ */ jsx("div", { className: "g-img", children: /* @__PURE__ */ jsx(SkeletonImg, { src, alt: cap + " — Bharat Gold Buyer, South Extension, Delhi", className: "skel-fill" }) }),
        /* @__PURE__ */ jsxs("figcaption", { children: [
          cap,
          " · Illustrative image"
        ] })
      ] }, i)) }),
      /* @__PURE__ */ jsx("p", { style: { textAlign: "center", marginTop: "22px" }, children: /* @__PURE__ */ jsx("a", { href: "/gallery", children: "View the full gallery →" }) })
    ] }) }),
    /* @__PURE__ */ jsx(
      AreasSection,
      {
        title: "One Branch in South Extension — Serving All of Delhi",
        desc: /* @__PURE__ */ jsxs(Fragment, { children: [
          "Bharat Gold Buyer has a ",
          /* @__PURE__ */ jsx("strong", { children: "single physical branch" }),
          " — in South Extension. The areas below are ",
          /* @__PURE__ */ jsx("strong", { children: "areas we serve, not separate branches" }),
          ": customers travel from across Delhi to our one branch for German Karat Meter testing, a transparent valuation and instant payment."
        ] })
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow", children: "Find Our Shop" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title", children: "Our Branch — Find Us in South Extension, Delhi" }),
      /* @__PURE__ */ jsxs("div", { className: "location-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "loc-info", children: [
          /* @__PURE__ */ jsx("p", { style: { fontSize: "15px", color: "var(--gray)", lineHeight: "1.8", marginBottom: "16px" }, children: "Our Delhi branch sits at Wazir Nagar, on the South Extension–Kotla Mubarakpur border — an easy walk-in for customers from South Extension, Kotla Mubarakpur, Wazir Nagar and nearby Lajpat Nagar looking for a trusted local gold buyer in South Delhi. This is our only branch." }),
          /* @__PURE__ */ jsxs("div", { className: "loc-rows", children: [
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "📍 Delhi Branch" }),
              /* @__PURE__ */ jsx("span", { children: ADDRESS_LINE })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "📞 Phone / WhatsApp" }),
              /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "✉️ Email" }),
              /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "🕐 Branch Timings" }),
              /* @__PURE__ */ jsxs("span", { children: [
                "Open all 7 days — ",
                HOURS_D
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "loc-row", children: [
              /* @__PURE__ */ jsx("strong", { children: "🚇 Metro" }),
              /* @__PURE__ */ jsx("span", { children: "South Extension metro station (Pink Line) is the nearest station." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "loc-btns", children: [
            /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, children: "Call Now" }),
            /* @__PURE__ */ jsx("a", { className: "btn-wa", href: WA, target: "_blank", rel: "noreferrer", children: "💬 WhatsApp" }),
            /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", children: "Get Directions" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "map-box", children: /* @__PURE__ */ jsx("iframe", { title: "Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi", src: MAP_EMBED, loading: "lazy", style: { border: 0, width: "100%", height: "100%", minHeight: "320px" }, allowFullScreen: true, referrerPolicy: "no-referrer-when-downgrade" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "From Our Blog" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Latest Articles" }),
      /* @__PURE__ */ jsx("div", { className: "blog-grid cols-4", children: latestBlogs.map((b) => /* @__PURE__ */ jsxs("a", { className: "blog-card", href: "/" + b.slug, children: [
        /* @__PURE__ */ jsx(SkeletonImg, { className: "blog-thumb", src: b.img, alt: b.h1 }),
        /* @__PURE__ */ jsxs("div", { className: "blog-cat", children: [
          b.cat,
          " · ",
          b.date
        ] }),
        /* @__PURE__ */ jsx("h3", { children: b.h1 }),
        /* @__PURE__ */ jsx("p", { children: b.desc }),
        /* @__PURE__ */ jsx("span", { className: "read-more", children: "Read More →" })
      ] }, b.slug)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec sec-dark", children: /* @__PURE__ */ jsxs("div", { className: "ctr", children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "FAQs" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Frequently Asked Questions" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto" }, children: "Quick answers to common queries about selling gold, silver and diamonds at Bharat Gold Buyer." }),
      /* @__PURE__ */ jsx(FaqBlock, { faqs: HOME_FAQS, prefix: "home" }),
      /* @__PURE__ */ jsx("p", { style: { textAlign: "center", marginTop: "22px" }, children: /* @__PURE__ */ jsx("a", { href: "/faq", children: "Read all FAQs →" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "sec", id: "enquire", children: /* @__PURE__ */ jsxs("div", { className: "ctr", style: { maxWidth: "680px" }, children: [
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Free Valuation" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", children: "Request a Free Valuation" }),
      /* @__PURE__ */ jsx("p", { className: "sec-desc center", style: { margin: "0 auto 26px" }, children: "Tell us what you want to sell — we'll call you back with today's rate. No spam, no obligation." }),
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
  formOptions
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(ServiceHero, { h1, intro, bullets, formOptions }),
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
const KEY = "bgb-consent";
function readStored() {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
function applyConsent(c) {
  const analytics = c.analytics ? "granted" : "denied";
  const marketing = c.marketing ? "granted" : "denied";
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: analytics,
      ad_storage: marketing,
      ad_user_data: marketing,
      ad_personalization: marketing
    });
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_update",
    consent_analytics: c.analytics ? "granted" : "denied",
    consent_marketing: c.marketing ? "granted" : "denied"
  });
}
function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  useEffect(() => {
    const stored = readStored();
    if (stored) {
      applyConsent(stored);
      setAnalytics(!!stored.analytics);
      setMarketing(!!stored.marketing);
    } else {
      const t = setTimeout(() => setBanner(true), 600);
      return () => clearTimeout(t);
    }
  }, []);
  const openPrefs = useCallback(() => {
    const stored = readStored();
    if (stored) {
      setAnalytics(!!stored.analytics);
      setMarketing(!!stored.marketing);
    }
    setBanner(false);
    setPrefsOpen(true);
  }, []);
  useEffect(() => {
    window.addEventListener("bgb-cookie-settings", openPrefs);
    return () => window.removeEventListener("bgb-cookie-settings", openPrefs);
  }, [openPrefs]);
  const save = (choice) => {
    const c = { necessary: true, analytics: !!choice.analytics, marketing: !!choice.marketing, ts: Date.now() };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(c));
    } catch (e) {
    }
    applyConsent(c);
    setBanner(false);
    setPrefsOpen(false);
    showToast("Cookie preferences saved.", "success");
  };
  if (!banner && !prefsOpen) return null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    banner ? /* @__PURE__ */ jsxs("div", { className: "cookie-banner", role: "dialog", "aria-label": "Cookie consent", "aria-live": "polite", children: [
      /* @__PURE__ */ jsxs("p", { className: "cookie-text", children: [
        "🍪 We use cookies to improve this site and measure visits. Analytics and marketing cookies run only if you allow them. Read our ",
        /* @__PURE__ */ jsx("a", { href: "/privacy-policy", children: "Privacy Policy" }),
        "."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cookie-btns", children: [
        /* @__PURE__ */ jsx("button", { type: "button", className: "btn-gold cookie-btn", onClick: () => save({ analytics: true, marketing: true }), children: "Accept All" }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "btn-outline cookie-btn", onClick: () => save({ analytics: false, marketing: false }), children: "Reject" }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "cookie-customise", onClick: openPrefs, children: "Customise" })
      ] })
    ] }) : null,
    prefsOpen ? /* @__PURE__ */ jsx("div", { className: "cookie-overlay", role: "dialog", "aria-modal": "true", "aria-labelledby": "cookie-prefs-title", children: /* @__PURE__ */ jsxs("div", { className: "cookie-panel", children: [
      /* @__PURE__ */ jsx("button", { type: "button", className: "cookie-close", "aria-label": "Close cookie settings", onClick: () => setPrefsOpen(false), children: "×" }),
      /* @__PURE__ */ jsx("h3", { id: "cookie-prefs-title", children: "Cookie Preferences" }),
      /* @__PURE__ */ jsx("p", { className: "cookie-panel-desc", children: "Choose what this site may store. Essential cookies are always on — they keep the site working." }),
      /* @__PURE__ */ jsxs("div", { className: "cookie-row", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Essential" }),
          /* @__PURE__ */ jsx("p", { children: "Security, load balancing and remembering this very choice." })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "cookie-always", children: "Always on" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cookie-row", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Analytics" }),
          /* @__PURE__ */ jsx("p", { children: "Google Tag Manager / Analytics — helps us see which pages help sellers most." })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "cookie-switch", children: [
          /* @__PURE__ */ jsx("input", { type: "checkbox", checked: analytics, onChange: (e) => setAnalytics(e.target.checked) }),
          /* @__PURE__ */ jsx("span", { className: "cookie-slider", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "cookie-switch-lbl", children: analytics ? "On" : "Off" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cookie-row", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Marketing" }),
          /* @__PURE__ */ jsx("p", { children: "Advertising cookies used to measure and improve our campaigns." })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "cookie-switch", children: [
          /* @__PURE__ */ jsx("input", { type: "checkbox", checked: marketing, onChange: (e) => setMarketing(e.target.checked) }),
          /* @__PURE__ */ jsx("span", { className: "cookie-slider", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "cookie-switch-lbl", children: marketing ? "On" : "Off" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cookie-btns cookie-panel-btns", children: [
        /* @__PURE__ */ jsx("button", { type: "button", className: "btn-gold cookie-btn", onClick: () => save({ analytics, marketing }), children: "Save Preferences" }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "btn-outline cookie-btn", onClick: () => save({ analytics: true, marketing: true }), children: "Accept All" })
      ] })
    ] }) }) : null
  ] });
}
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "topbar", children: /* @__PURE__ */ jsxs("div", { className: "topbar-inner", children: [
      /* @__PURE__ */ jsx("span", { className: "topbar-addr", children: "📍 South Extension, New Delhi – 110003" }),
      /* @__PURE__ */ jsxs("span", { children: [
        "🕐 Open All 7 Days | ",
        HOURS_D
      ] }),
      /* @__PURE__ */ jsxs("a", { href: WA, target: "_blank", rel: "noreferrer", children: [
        "💬 ",
        PHONE_D
      ] }),
      /* @__PURE__ */ jsxs("a", { href: `tel:${PHONE}`, children: [
        "📞 ",
        PHONE2_D
      ] }),
      /* @__PURE__ */ jsxs("a", { href: `mailto:${EMAIL}`, children: [
        "✉️ ",
        EMAIL
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("nav", { className: "site-nav", children: [
      /* @__PURE__ */ jsxs("div", { className: "nav-inner", children: [
        /* @__PURE__ */ jsxs("a", { className: "logo", href: "/", "aria-label": "Bharat Gold Buyer — home", children: [
          /* @__PURE__ */ jsx("img", { src: "/images/logo.png", alt: "Bharat Gold Buyer logo", width: "44", height: "44", style: { borderRadius: "50%" } }),
          /* @__PURE__ */ jsxs("span", { className: "logo-text", children: [
            "Bharat ",
            /* @__PURE__ */ jsx("span", { children: "Gold Buyer" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("ul", { className: "nav-links", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/about", children: "About Us" }) }),
          /* @__PURE__ */ jsxs("li", { className: "dropdown", children: [
            /* @__PURE__ */ jsx("a", { href: "/what-we-buy", children: "Our Services ▾" }),
            /* @__PURE__ */ jsxs("div", { className: "dropdown-menu", children: [
              /* @__PURE__ */ jsx("a", { href: "/sell-gold", children: "🥇 Cash Against Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-silver", children: "🥈 Cash For Silver" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-diamonds", children: "💎 Cash For Diamond" }),
              /* @__PURE__ */ jsx("a", { href: "/sell-coins", children: "🪙 Sell Gold & Silver Coins" }),
              /* @__PURE__ */ jsx("a", { href: "/release-pledged-gold", children: "Release Pledged Gold" }),
              /* @__PURE__ */ jsx("a", { href: "/gold-rate-today", children: "Gold Rate Today" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "dropdown", children: [
            /* @__PURE__ */ jsx("a", { href: "/our-locations", children: "Our Locations ▾" }),
            /* @__PURE__ */ jsxs("div", { className: "dropdown-menu", children: [
              AREAS.map(([u, n]) => /* @__PURE__ */ jsxs("a", { href: "/" + u, children: [
                "Gold Buyer in ",
                n
              ] }, u)),
              /* @__PURE__ */ jsx("a", { className: "dd-all", href: "/our-locations", children: "All Locations & Branch" })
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
      /* @__PURE__ */ jsx("div", { className: "eyebrow center", children: "Get In Touch" }),
      /* @__PURE__ */ jsx("h2", { className: "sec-title center", style: { maxWidth: "640px" }, children: "Ready to Sell Your Old Gold?" }),
      /* @__PURE__ */ jsx("p", { style: { fontSize: "16px", color: "var(--gray)", marginBottom: "28px", maxWidth: "520px", marginLeft: "auto", marginRight: "auto" }, children: "Walk in to our South Extension branch or call now. Free German Karat Meter valuation, no obligation, instant payment when you accept." }),
      /* @__PURE__ */ jsxs("div", { className: "cta-phone", children: [
        "📞 ",
        PHONE_D
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cta-phone-label", children: [
        "Call or WhatsApp — open all 7 days, ",
        HOURS_D
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "cta-btns", children: [
        /* @__PURE__ */ jsx("a", { className: "btn-gold", href: `tel:${PHONE}`, style: { fontSize: "16px", padding: "15px 40px" }, children: "Call Now" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: WA, target: "_blank", rel: "noreferrer", style: { fontSize: "16px", padding: "14px 40px" }, children: "💬 WhatsApp Us" }),
        /* @__PURE__ */ jsx("a", { className: "btn-outline", href: MAPS_URL, target: "_blank", rel: "noreferrer", style: { fontSize: "16px", padding: "14px 40px" }, children: "📍 Get Directions" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("footer", { children: [
      /* @__PURE__ */ jsxs("div", { className: "footer-grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "footer-brand", children: [
            "BHARAT ",
            /* @__PURE__ */ jsx("span", { children: "GOLD BUYER" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "footer-desc", children: "Sell gold, silver, diamonds and coins with transparent German Karat Meter valuation and instant payment at our South Extension, Delhi branch. Sona Lao, Paise Pao." }),
          /* @__PURE__ */ jsxs("p", { className: "footer-desc", children: [
            "🛡️ Transparent Process  ·  🔬 Purity Testing",
            /* @__PURE__ */ jsx("br", {}),
            "⚡ Instant Payment  ·  👨‍💼 Trusted Buyers"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Quick Links" }),
          /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }),
          /* @__PURE__ */ jsx("a", { href: "/about", children: "About Us" }),
          /* @__PURE__ */ jsx("a", { href: "/blog", children: "Our Blog" }),
          /* @__PURE__ */ jsx("a", { href: "/contact", children: "Contact Us" }),
          /* @__PURE__ */ jsx("a", { href: "/faq", children: "FAQs" }),
          /* @__PURE__ */ jsx("a", { href: "/sitemap", children: "Sitemap" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Our Services" }),
          SERVICES.slice(0, 4).map(([u, n]) => /* @__PURE__ */ jsx("a", { href: "/" + u, children: n }, u)),
          /* @__PURE__ */ jsx("a", { href: "/what-we-buy", children: "What We Buy" }),
          /* @__PURE__ */ jsx("a", { href: "/process", children: "How It Works" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "f-col", children: [
          /* @__PURE__ */ jsx("h4", { children: "Areas We Serve" }),
          AREAS.slice(0, 8).map(([u, n]) => /* @__PURE__ */ jsxs("a", { href: "/" + u, children: [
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
          /* @__PURE__ */ jsxs("p", { className: "footer-desc", children: [
            "📍 Our Branch (South Extension)",
            /* @__PURE__ */ jsx("br", {}),
            ADDRESS_LINE
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "footer-desc", children: [
            "📞 ",
            /* @__PURE__ */ jsx("a", { href: `tel:${PHONE}`, children: PHONE_D }),
            /* @__PURE__ */ jsx("br", {}),
            "📞 ",
            /* @__PURE__ */ jsx("a", { href: "tel:+919821598950", children: PHONE2_D }),
            /* @__PURE__ */ jsx("br", {}),
            "✉️ ",
            /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }),
            /* @__PURE__ */ jsx("br", {}),
            "🕐 Open Daily: ",
            HOURS_D
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "footer-bottom", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© 2026 Bharat Gold Buyer. All Rights Reserved. | ",
          ADDRESS_LINE
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "cookie-settings-link",
            onClick: () => window.dispatchEvent(new CustomEvent("bgb-cookie-settings")),
            children: "🍪 Cookie Settings"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "floating", children: [
      /* @__PURE__ */ jsx("a", { className: "fab fab-wa", href: WA, target: "_blank", rel: "noreferrer", "aria-label": "Chat on WhatsApp", children: "💬" }),
      /* @__PURE__ */ jsx("a", { className: "fab fab-ph", href: `tel:${PHONE}`, "aria-label": "Call us", children: "📞" })
    ] }),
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
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(CookieConsent, {})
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
