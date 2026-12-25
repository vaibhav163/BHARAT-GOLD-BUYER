import React, { useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL, MAP_EMBED } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// Shared area-page template (2026-12-25) for the 9 new area pages ordered
// by the owner (South Extension Part II, Andrews Ganj, Jangpura, Amar
// Colony, East of Kailash, Safdarjung Enclave, Kailash Colony, Sarojini
// Nagar, New Friends Colony). Same recreated dl- design system as the
// Lajpat Nagar / Delhi pages — real coded sections, working callback form
// (Bharat's own EmailJS), real Google Map embed, FAQ accordion whose
// questions/answers are exported per area so routes.jsx FAQ schema matches
// the visible accordion exactly. These pages are intentionally NOT added
// to the navbar, footer or AREAS config (owner order) — routes + sitemap
// only. One-branch honesty throughout: the only branch is South Extension.

const PinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);
const PhoneIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" />
  </svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="#25D366" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z" />
  </svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" /></svg>
);
const CalcIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01" /></svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8" /></svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 2.5v5c0 4.8-3 8.4-7 10.5C8 18.9 5 15.3 5 10.5v-5L12 3z" /><path d="M8.8 11.8l2.2 2.2 4.2-4.4" /></svg>
);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h16M7 20v-5M12 20V9M17 20v-8M6 10l5-4 4 3 4.5-4.5M15.5 4.5h4v4" /></svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01" /></svg>
);
const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z" /><path d="M8.5 12h.01M12.5 12h.01M16.5 12h.01" strokeWidth="2.6" /></svg>
);
const MetroIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3" /><path d="M5 10.5h14M8.5 20l1.8-4M15.5 20l-1.8-4M8.5 13.5h.01M15.5 13.5h.01" strokeWidth="2" /></svg>
);

function focusCallback(e) {
  e.preventDefault();
  const input = document.getElementById("dl-callback-name");
  if (!input) return;
  input.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus({ preventScroll: true }), 450);
}

const ValuationBtn = ({ className = "dl-btn-gold" }) => (
  <a className={className} href="#dl-callback" onClick={focusCallback}>Get Free Valuation</a>
);
const WaBtn = ({ className = "dl-btn-wa" }) => (
  <a className={className} href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
);

function CallbackBar({ area }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(() => `Gold (${area} page callback)`, setStatus);
  return (
    <section className="dl-callback" id="dl-callback">
      <div className="dl-container dl-callback-grid">
        <div className="dl-callback-copy">
          <h2>Request a Callback</h2>
          <p>Our team will get in touch.</p>
        </div>
        <form className="dl-callback-form" onSubmit={onSubmit} id="area-callback-form">
          <label>Your Name
            <input id="dl-callback-name" type="text" name="name" placeholder="Enter your name" autoComplete="name" required />
          </label>
          <label>Mobile Number
            <input type="tel" name="phone" placeholder="Enter your mobile number" autoComplete="tel-national"
              inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
          </label>
          <button type="submit" className="dl-btn-gold dl-callback-btn">Request Callback</button>
          <p className="dl-callback-status">
            <EnquiryStatus status={status} defaultText="" />
          </p>
        </form>
      </div>
    </section>
  );
}

const ITEM_DEFS = [
  { key: "item-old", alt: "Old gold necklace, bangles and ring on cream silk", title: "Old Gold Jewellery", sub: "Chains, rings, bangles and earrings", href: "/sell-old-gold" },
  { key: "item-broken", alt: "Broken gold chain and a single gold jhumka earring on maroon velvet", title: "Broken & Damaged Gold", sub: "Damaged or incomplete ornaments", href: "/sell-broken-gold" },
  { key: "item-inherited", alt: "Traditional inherited gold pendant and bangles in a wooden box", title: "Inherited Jewellery", sub: "Traditional family jewellery", href: "/sell-inherited-gold" },
  { key: "item-coins", alt: "Gold bars and gold coins on a wooden table", title: "Gold Coins & Bars", sub: "Gold coins and investment bars", href: "/sell-coins" },
  { key: "item-scrap", alt: "Scrap gold pieces, clasps and chain fragments in a stone tray", title: "Scrap Gold", sub: "Unused gold pieces and fragments", href: "/scrap-gold-buyer" },
];

const STEP_DEFS = [
  { key: "step1", alt: "Customer handing gold jewellery to the Bharat Gold Buyer team at the counter", title: "Visit Our Branch", sub: "Bring your jewellery and valid photo ID." },
  { key: "step2", alt: "Gold bangle inside a German Karat Meter testing machine with purity graph", title: "Get Your Gold Tested", sub: "Observe the purity and weight assessment." },
  { key: "step3", alt: "Bharat Gold Buyer team explaining the valuation amount to a customer", title: "Review Your Valuation", sub: "Understand the amount before accepting." },
  { key: "step4", alt: "Customer receiving payment confirmation on her phone", title: "Receive Payment", sub: "Choose an available payment option after verification." },
];

// Photo sets rotate between the Delhi and Lajpat reference crops so the
// nine pages do not all look identical.
const SETS = {
  a: { hero: "/images/delhi-hero.webp", trusted: "/images/lajpat-trusted.webp", xrf: "/images/delhi-xrf.webp", necklace: "/images/lajpat-necklace.webp", cta: "/images/delhi-cta.webp", items: "lajpat", steps: "delhi", silver: "/images/delhi-silver-band.webp" },
  b: { hero: "/images/lajpat-hero.webp", trusted: "/images/delhi-weighing.webp", xrf: "/images/lajpat-xrf.webp", necklace: "/images/delhi-necklace.webp", cta: "/images/lajpat-cta.webp", items: "delhi", steps: "lajpat", silver: "/images/lajpat-silver-band.webp" },
};

export function areaPageFaqs(a) {
  return [
    [
      `Do you have a branch in ${a.name}?`,
      `Our only branch is in South Extension Part I, New Delhi. Customers from ${a.name} are welcome to visit for free gold evaluation — we never claim a branch we do not have.`,
    ],
    [
      `How do I reach your branch from ${a.name}?`,
      `${a.reachFaq} Our branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, New Delhi – 110003, open all 7 days from 10 AM to 8 PM. Call ${PHONE_D} if you would like help planning your visit.`,
    ],
    [
      "Can I get a gold value estimate before visiting?",
      "Yes, we can give you an indicative estimate over the phone based on the approximate weight and karat you share. It is only an estimate — the final offer is confirmed after free purity testing and weighing at our South Extension branch, before you decide to sell.",
    ],
    [
      "Can I sell old gold jewellery without a purchase bill?",
      "Yes. You do not need the original purchase bill to sell old gold jewellery. Carry a valid government-issued photo ID; we may ask for a simple ownership declaration, and additional documentation may be requested for identity and ownership verification. The evaluation is the same — tested purity and net weight decide the offer.",
    ],
    [
      "Is gold purity testing free at your branch?",
      "Yes. Purity testing with the German Karat Meter and the full valuation are completely free, and there is no obligation to sell. You can understand your offer first and decide later.",
    ],
    [
      "Can I receive payment during the same visit?",
      "Yes. Payment is made in the same visit, after verification and once you accept our offer. You can choose cash, cheque or bank transfer, subject to applicable rules, and you receive a receipt for the sale.",
    ],
  ];
}

export const NEW_AREAS = [
  {
    slug: "gold-buyer-in-south-extension-part-2", name: "South Extension Part II", set: "a",
    metro: "South Extension → South Extension • Pink Line",
    reachFaq: "South Extension Part II is right across from Part I — the nearest metro is South Extension on the Pink Line, and our Wazir Nagar branch is in the same market area.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near South Extension Part II? Our branch is just across in South Extension Part I — visit for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "South Extension Part II is known for its jewellery showrooms, so comparing offers before you sell is easy — and worthwhile. If you are planning to <strong>sell gold in South Extension Part II</strong>, first understand your jewellery's purity, weight and resale value.",
      "At Bharat Gold Buyer in neighbouring Part I, customers from Part II get a <strong>free gold valuation</strong> with German Karat Meter testing done in front of them. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near South Extension Part II</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from South Extension Part II, Masjid Moth and Kidwai Nagar can walk across to our South Extension Part I branch for professional gold evaluation. The nearest metro is South Extension on the Pink Line.",
    chips: ["South Extension Part II", "Masjid Moth", "Kidwai Nagar", "South Extension Part I", "Kotla Mubarakpur"],
    confidence: "Many families in South Extension Part II keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near South Extension Part II</strong>, our Part I branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-andrews-ganj", name: "Andrews Ganj", set: "b",
    metro: "South Extension • Pink Line (nearest metro)",
    reachFaq: "The nearest metro to Andrews Ganj for our branch is South Extension on the Pink Line; from there our Wazir Nagar branch is in the South Extension Part I market.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near Andrews Ganj? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "Andrews Ganj families often hold jewellery bought decades ago, sometimes without bills or hallmarks. If you are planning to <strong>sell gold in Andrews Ganj</strong>, take time to understand its purity, weight and resale value first.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from Andrews Ganj for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near Andrews Ganj</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from Andrews Ganj, Defence Colony and Lajpat Nagar can visit our South Extension Part I branch for professional gold evaluation. The nearest metro is South Extension on the Pink Line — call ahead if you would like help planning your visit.",
    chips: ["Andrews Ganj", "Defence Colony", "Lajpat Nagar", "South Extension", "Kotla Mubarakpur"],
    confidence: "Many people in Andrews Ganj keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near Andrews Ganj</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-jangpura", name: "Jangpura", set: "a",
    metro: "Jangpura • Violet Line (nearest metro)",
    reachFaq: "Jangpura has its own station on the Violet Line; our branch is in South Extension Part I, whose nearest metro is South Extension on the Pink Line.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near Jangpura? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "Jangpura's old colony homes often hold inherited jewellery passed down through generations. If you are planning to <strong>sell gold in Jangpura</strong>, take time to understand its purity, weight and resale value before parting with it.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from Jangpura and Bhogal for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near Jangpura</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from Jangpura, Bhogal and Nizamuddin can visit our South Extension Part I branch for professional gold evaluation. Jangpura station is on the Violet Line; our branch's nearest metro is South Extension on the Pink Line.",
    chips: ["Jangpura", "Bhogal", "Nizamuddin", "Lajpat Nagar", "Defence Colony"],
    confidence: "Many families in Jangpura keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near Jangpura</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-amar-colony", name: "Amar Colony", set: "b",
    metro: "Lajpat Nagar • Pink / Violet Line (nearest metro)",
    reachFaq: "The nearest metro for Amar Colony is Lajpat Nagar on the Pink and Violet Lines; our branch is in South Extension Part I, nearest metro South Extension on the Pink Line.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near Amar Colony? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "Amar Colony's market lanes are full of small jewellers, which makes comparing offers important. If you are planning to <strong>sell gold in Amar Colony</strong>, first understand your jewellery's purity, weight and resale value.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from Amar Colony and Lajpat Nagar for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near Amar Colony</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from Amar Colony, Lajpat Nagar and East of Kailash can visit our South Extension Part I branch for professional gold evaluation. The nearest metro is Lajpat Nagar on the Pink and Violet Lines — call ahead if you would like help planning your visit.",
    chips: ["Amar Colony", "Lajpat Nagar", "East of Kailash", "Defence Colony", "Andrews Ganj"],
    confidence: "Many people in Amar Colony keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near Amar Colony</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-east-of-kailash", name: "East of Kailash", set: "a",
    metro: "Kailash Colony • Violet Line (nearest metro)",
    reachFaq: "The nearest metro for East of Kailash is Kailash Colony on the Violet Line; our branch is in South Extension Part I, nearest metro South Extension on the Pink Line.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near East of Kailash? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "East of Kailash households often hold a mix of wedding sets, coins and broken pieces. If you are planning to <strong>sell gold in East of Kailash</strong>, take time to understand each item's purity, weight and resale value.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from East of Kailash and Kailash Colony for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near East of Kailash</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from East of Kailash, Kailash Colony and Amar Colony can visit our South Extension Part I branch for professional gold evaluation. The nearest metro is Kailash Colony on the Violet Line.",
    chips: ["East of Kailash", "Kailash Colony", "Amar Colony", "Lajpat Nagar", "Greater Kailash"],
    confidence: "Many families in East of Kailash keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near East of Kailash</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-safdarjung-enclave", name: "Safdarjung Enclave", set: "b",
    metro: "AIIMS • Yellow Line (nearest metro)",
    reachFaq: "The nearest metro for Safdarjung Enclave is AIIMS on the Yellow Line; our branch is in South Extension Part I, nearest metro South Extension on the Pink Line.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near Safdarjung Enclave? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "Safdarjung Enclave is one of South Delhi's established residential colonies, and many homes here hold jewellery bought over decades. If you are planning to <strong>sell gold in Safdarjung Enclave</strong>, first understand its purity, weight and resale value.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from Safdarjung Enclave and Green Park for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near Safdarjung Enclave</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from Safdarjung Enclave, Green Park and Hauz Khas can visit our South Extension Part I branch for professional gold evaluation. The nearest metro is AIIMS on the Yellow Line — call ahead if you would like help planning your visit.",
    chips: ["Safdarjung Enclave", "Green Park", "Hauz Khas", "AIIMS", "South Extension"],
    confidence: "Many people in Safdarjung Enclave keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near Safdarjung Enclave</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-kailash-colony", name: "Kailash Colony", set: "a",
    metro: "Kailash Colony • Violet Line (nearest metro)",
    reachFaq: "Kailash Colony has its own station on the Violet Line; our branch is in South Extension Part I, whose nearest metro is South Extension on the Pink Line.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near Kailash Colony? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "Kailash Colony sits between Lajpat Nagar and Greater Kailash, with plenty of jewellers nearby — which makes a transparent comparison worthwhile. If you are planning to <strong>sell gold in Kailash Colony</strong>, first understand your jewellery's purity, weight and resale value.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from Kailash Colony and East of Kailash for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near Kailash Colony</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from Kailash Colony, East of Kailash and Greater Kailash can visit our South Extension Part I branch for professional gold evaluation. Kailash Colony station is on the Violet Line.",
    chips: ["Kailash Colony", "East of Kailash", "Greater Kailash", "Amar Colony", "Lajpat Nagar"],
    confidence: "Many families in Kailash Colony keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near Kailash Colony</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-sarojini-nagar", name: "Sarojini Nagar", set: "b",
    metro: "Sarojini Nagar • Pink Line (nearest metro)",
    reachFaq: "Sarojini Nagar has its own station on the Pink Line — the same line as South Extension, our branch's nearest metro.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near Sarojini Nagar? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "Sarojini Nagar is famous for its market, but selling gold needs more care than buying clothes. If you are planning to <strong>sell gold in Sarojini Nagar</strong>, take time to understand your jewellery's purity, weight and resale value first.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from Sarojini Nagar and Netaji Nagar for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near Sarojini Nagar</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from Sarojini Nagar, Netaji Nagar and Laxmibai Nagar can visit our South Extension Part I branch for professional gold evaluation. Sarojini Nagar and South Extension are both on the Pink Line.",
    chips: ["Sarojini Nagar", "Netaji Nagar", "Laxmibai Nagar", "South Extension", "AIIMS"],
    confidence: "Many people in Sarojini Nagar keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near Sarojini Nagar</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
  {
    slug: "gold-buyer-in-new-friends-colony", name: "New Friends Colony", set: "a",
    metro: "Sukhdev Vihar • Violet Line (nearest metro)",
    reachFaq: "The nearest metro for New Friends Colony is Sukhdev Vihar on the Violet Line; our branch is in South Extension Part I, nearest metro South Extension on the Pink Line.",
    heroText: "Looking to sell your old gold, unwanted jewellery or gold coins near New Friends Colony? Visit our South Extension branch for free purity testing, transparent valuation and convenient payment options.",
    trusted: [
      "New Friends Colony homes often hold substantial family jewellery, including inherited sets. If you are planning to <strong>sell gold in New Friends Colony</strong>, take time to understand its purity, weight and resale value before deciding.",
      "At Bharat Gold Buyer, our South Extension branch welcomes customers from New Friends Colony and Sukhdev Vihar for <strong>free gold valuation</strong>. Our team explains the evaluation and purchase offer before you decide to sell.",
      "When comparing the <strong>best gold buyers near New Friends Colony</strong>, look for clear pricing, professional purity testing and a buyer who allows you to make an informed decision.",
    ],
    reach: "Customers from New Friends Colony, Sukhdev Vihar and Jasola can visit our South Extension Part I branch for professional gold evaluation. The nearest metro is Sukhdev Vihar on the Violet Line — call ahead if you would like help planning your visit.",
    chips: ["New Friends Colony", "Sukhdev Vihar", "Jasola", "Okhla", "Sarita Vihar"],
    confidence: "Many families in New Friends Colony keep unused wedding jewellery, old bangles or broken chains at home without knowing their current value. If you are looking for <strong>cash for gold near New Friends Colony</strong>, our South Extension branch offers professional evaluation without any obligation to sell.",
  },
];

function FaqAccordion({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="dl-faq-list">
      {faqs.map(([q, a], i) => (
        <div key={q} className={"dl-faq-item" + (open === i ? " open" : "")}>
          <h3>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{q}</span>
              <span className="dl-faq-sign" aria-hidden="true">{open === i ? "−" : "+"}</span>
            </button>
          </h3>
          <div className="dl-faq-answer" hidden={open !== i}>
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AreaGoldBuyerPage({ area }) {
  const a = area;
  const photos = SETS[a.set];
  const faqs = areaPageFaqs(a);
  return (
    <div className="dl-page">
      {/* 1. HERO */}
      <section className="dl-hero">
        <img className="dl-hero-photo" src={photos.hero} width="776" height="745"
          alt={`Gold bangles on a velvet tray — sell gold near ${a.name} at Bharat Gold Buyer, South Extension`}
          fetchpriority="high" />
        <div className="dl-hero-shade" aria-hidden="true"></div>
        <div className="dl-container dl-hero-inner">
          <nav className="dl-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/our-locations">Our Locations</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{a.name}</span>
          </nav>
          <p className="dl-hero-loc"><PinIcon /> Serving {a.name} • Branch in South Extension</p>
          <h1 className="dl-hero-title">Gold Buyer in <span>{a.name}</span></h1>
          <p className="dl-hero-brand">Bharat Gold Buyer</p>
          <p className="dl-hero-text">{a.heroText}</p>
          <div className="dl-actions">
            <ValuationBtn />
            <WaBtn />
          </div>
          <p className="dl-call"><PhoneIcon /> Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>

          <aside className="dl-hero-branch">
            <h2><PinIcon size={19} /> Visit Our South Extension Branch</h2>
            <p>1515, Wazir Nagar, South Extension Part I, New Delhi</p>
            <p>Open all 7 days • 10 AM – 8 PM</p>
            <a className="dl-directions" href={MAPS_URL} target="_blank" rel="noreferrer">
              Get Directions <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </section>

      <CallbackBar area={a.name} />

      {/* 2. TRUSTED SPLIT */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <div className="dl-split">
            <img className="dl-split-photo" src={photos.trusted} width="670" height="693" loading="lazy"
              alt="Bharat Gold Buyer team explaining a gold valuation to a customer" />
            <div className="dl-split-copy">
              <h2 className="dl-h2">A <span className="dl-gold">Trusted Gold Buyer</span> Near {a.name}</h2>
              {a.trusted.map((p, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              <a className="dl-gold-link" href="/gold-purity-testing">
                Explore Our Gold Purity Testing <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="dl-trust-row">
            <div><ScaleIcon /> Testing in Your Presence</div>
            <div><CalcIcon /> Clear Valuation Breakdown</div>
            <div><HandshakeIcon /> No Pressure to Sell</div>
          </div>
        </div>
      </section>

      {/* 3. ITEMS */}
      <section className="dl-section dl-items-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">What Type of Gold Can You Sell Near {a.name}?</h2>
          <p className="dl-intro">
            From old wedding ornaments to broken chains and inherited jewellery, your gold may still hold value.
            Customers looking for an{" "}
            <a className="dl-inline-link" href="/old-gold-buyer-in-delhi">old gold buyer near {a.name}</a>{" "}
            can visit our South Extension branch for evaluation.
          </p>
          <div className="dl-items-grid">
            {ITEM_DEFS.map((it) => (
              <a key={it.title} className="dl-item-card" href={it.href}>
                <img src={`/images/${photos.items}-${it.key}.webp`} alt={it.alt} width="296" height="256" loading="lazy" />
                <span className="dl-item-body">
                  <span className="dl-item-title">{it.title}</span>
                  <span className="dl-item-sub">{it.sub}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="dl-silver-band">
            <img src={photos.silver} width="519" height="144" loading="lazy"
              alt="Silver bowl, silver glass and diamond ring on maroon velvet" />
            <div className="dl-silver-copy">
              <p>We also evaluate silver articles and diamond jewellery.</p>
              <p className="dl-silver-links">
                <a href="/sell-silver">Sell Silver</a> <span aria-hidden="true">|</span>{" "}
                <a href="/sell-diamonds">Sell Diamonds</a>
              </p>
            </div>
            <ValuationBtn />
          </div>
        </div>
      </section>

      {/* 4. PURITY */}
      <section className="dl-section dl-purity">
        <img className="dl-purity-photo lj-purity-photo" src={photos.xrf} width="675" height="632" loading="lazy"
          alt="German Karat Meter purity testing machine with a gold bangle and result screen" />
        <div className="dl-purity-shade" aria-hidden="true"></div>
        <div className="dl-container dl-purity-inner">
          <div className="dl-purity-copy">
            <h2 className="dl-h2 dl-h2-light">
              Gold Purity Testing and <span className="dl-gold-bright">Transparent Valuation</span> Near {a.name}
            </h2>
            <p>
              The resale value of old jewellery depends on its{" "}
              <strong className="dl-gold-bright">tested purity</strong>,
              net gold weight and applicable buying rate, not just its age or design.
            </p>
            <p>
              Customers visiting from {a.name} can have their jewellery
              assessed at our South Extension branch using{" "}
              <strong className="dl-gold-bright">German Karat Meter</strong> technology.
              Our team explains the testing results and how the purchase offer is calculated.
            </p>
            <p>
              The final offer is confirmed after physical evaluation and any
              applicable deductions.
            </p>
          </div>
          <div className="dl-formula-card">
            <div className="dl-formula-row">
              <div className="dl-formula-item"><ShieldIcon /><span>Tested Gold Purity</span></div>
              <span className="dl-plus" aria-hidden="true">+</span>
              <div className="dl-formula-item"><ScaleIcon /><span>Net Gold Weight</span></div>
              <span className="dl-plus" aria-hidden="true">+</span>
              <div className="dl-formula-item"><ChartIcon /><span>Applicable Buying Rate</span></div>
            </div>
            <div className="dl-formula-foot">
              <p>Understand how the current market rate affects your gold valuation.</p>
              <a className="dl-btn-gold" href="/gold-rate-today">
                View Gold Rate Today <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">How to Sell Your Gold Near {a.name}</h2>
          <p className="dl-intro">
            Selling old jewellery can be straightforward. Visit our South Extension branch for a{" "}
            <strong>free evaluation</strong> and a clearly explained offer before you decide to sell.
          </p>
          <div className="dl-steps-grid">
            {STEP_DEFS.map((s, i) => (
              <div key={s.title} className="dl-step">
                <div className="dl-step-photo">
                  <img src={`/images/${photos.steps}-${s.key}.webp`} alt={s.alt} width="376" height="279" loading="lazy" />
                  <span className="dl-step-badge" aria-hidden="true">{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="dl-outright-band">
            <div className="dl-outright-copy">
              <p className="dl-outright-title">Sell gold outright, without a repayment agreement.</p>
              <p>No obligation to accept our offer.</p>
            </div>
            <div className="dl-actions">
              <ValuationBtn />
              <WaBtn className="dl-btn-wa dl-btn-wa-light" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. REACH / LOCAL */}
      <section className="dl-section dl-local-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">How to Reach Our South Extension Branch from {a.name}</h2>
          <p className="dl-local-text lj-local-intro">{a.reach}</p>
          <div className="dl-local-grid">
            <div className="dl-map-card lj-map-card">
              <iframe title="Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi" src={MAP_EMBED} loading="lazy" style={{ border: 0, width: "100%", flex: 1, minHeight: "340px", display: "block" }} allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
              <p className="lj-metro-line"><MetroIcon /> {a.metro}</p>
            </div>
            <aside className="dl-branch-card">
              <h3>Visit Our South Extension Branch</h3>
              <ul>
                <li><PinIcon size={20} /><span>1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003.</span></li>
                <li><ClockIcon /><span>Open all 7 days • 10 AM – 8 PM</span></li>
                <li><PhoneIcon size={19} /><span><a href={`tel:${PHONE}`}>{PHONE_D}</a></span></li>
              </ul>
              <div className="dl-actions">
                <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
                <a className="dl-btn-outline-light" href={`tel:${PHONE}`}>Call Now</a>
              </div>
            </aside>
          </div>
          <h3 className="dl-areas-title lj-center">Areas We Serve Around {a.name}</h3>
          <div className="dl-chips lj-chips-center">
            {a.chips.map((name) => (
              <span key={name} className="dl-chip lj-chip-plain">{name}</span>
            ))}
          </div>
          <p className="dl-one-branch lj-one-branch">
            One branch in South Extension, serving customers across {a.name}.
          </p>
        </div>
      </section>

      {/* 7. SELL OLD GOLD */}
      <section className="dl-section dl-cream dl-ncr-sec">
        <div className="dl-container">
          <div className="dl-split dl-split-ncr">
            <div className="dl-split-copy">
              <h2 className="dl-h2">Sell Old Gold Near {a.name} with Confidence</h2>
              <p dangerouslySetInnerHTML={{ __html: a.confidence }} />
              <p>
                Compare the final value offered for your jewellery, rather than the
                advertised rate alone. At Bharat Gold Buyer, we help you understand
                the assessment before you make your decision.
              </p>
              <p>
                Contact us for a{" "}
                <a className="dl-inline-link" href="/gold-valuation">free gold valuation</a>{" "}
                and plan your visit from {a.name}.
              </p>
              <p className="dl-tagline">Bharat Gold Buyer – Sona Lao, Paise Pao.</p>
              <p className="dl-ncr-contact">
                Call or WhatsApp: <a href={`tel:${PHONE}`}>{PHONE_D}</a>
              </p>
            </div>
            <img className="dl-split-photo" src={photos.necklace} width="674" height="744" loading="lazy"
              alt="Gold necklace, bangles and ring beside a velvet jewellery box" />
          </div>
        </div>
        <div className="dl-explore-strip">
          <div className="dl-container dl-explore-grid">
            <span className="dl-explore-title">Explore our services</span>
            <a href="/cash-for-gold">Cash for Gold <span aria-hidden="true">→</span></a>
            <a href="/sell-old-gold">Sell Old Gold <span aria-hidden="true">→</span></a>
            <a href="/gold-rate-today">Gold Rate Today <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="dl-section dl-faq-sec">
        <div className="dl-container dl-faq-frame">
          <div className="dl-faq-grid">
            <div className="dl-faq-side">
              <h2 className="dl-h2 dl-faq-title">Frequently Asked Questions</h2>
              <p>Planning to sell gold near {a.name}?</p>
              <div className="dl-faq-card">
                <span className="dl-faq-card-icon"><ChatIcon /></span>
                <p className="dl-faq-card-title">Still have a question?</p>
                <a className="dl-btn-gold dl-faq-call" href={`tel:${PHONE}`}>
                  <PhoneIcon size={17} /> Call {PHONE_D}
                </a>
                <WaBtn className="dl-btn-wa dl-btn-wa-light dl-faq-wa" />
              </div>
            </div>
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="dl-section dl-cta-sec">
        <div className="dl-container">
          <div className="dl-cta-banner">
            <img className="dl-cta-photo" src={photos.cta} width="622" height="554" loading="lazy"
              alt="Gold necklace and bangles in a velvet jewellery box" />
            <div className="dl-cta-shade" aria-hidden="true"></div>
            <div className="dl-cta-copy">
              <h2 className="dl-h2 dl-h2-light">
                Looking to Sell Gold Near <span className="dl-gold-bright">{a.name}?</span>
              </h2>
              <p>
                Visit our South Extension branch for a free gold valuation
                and understand what your jewellery is worth before deciding
                to sell.
              </p>
              <div className="dl-actions">
                <ValuationBtn />
                <WaBtn />
                <a className="dl-btn-cream" href={MAPS_URL} target="_blank" rel="noreferrer">
                  <PinIcon size={18} /> Get Directions
                </a>
              </div>
              <p className="dl-call"><PhoneIcon /> Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
            </div>
          </div>
          <div className="dl-final-trust">
            <div><ScaleIcon /> Free Evaluation</div>
            <div><HandshakeIcon /> No Obligation to Sell</div>
            <div><CalendarIcon /> Open All 7 Days</div>
          </div>
        </div>
      </section>
    </div>
  );
}
