import React, { useState } from "react";
import { WA, PHONE, PHONE_D, STREET, CITY, PIN, MAPS_URL, MAP_EMBED } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /sell-gold-in-south-delhi recreated from the owner's 8 design-reference
// images (2026-12-27): REAL coded sections — real text/cards/buttons/form/
// accordion, photos only cropped photo areas from the references (no
// baked-in text; KARAT METER / Cube machine branding only). Reuses the dl-
// design system from DelhiGoldBuyer.jsx; page-specific bits are sd- classes
// (css-south-delhi.css fragment, coordinator appends to style.css).
// Callback form submits through the existing enquiry path (Bharat's own
// EmailJS). SOUTH_DELHI_FAQS is exported so routes.jsx FAQ schema matches
// the visible accordion exactly. One branch only, in South Extension Part I.
export const SOUTH_DELHI_FAQS = [
  [
    "Where can I sell old gold in South Delhi?",
    "Visit Bharat Gold Buyer at 1515, Wazir Nagar, South Extension Part I, near South Extension Metro Station. Free gold valuation is available.",
  ],
  [
    "How can I get the best value for my old gold in South Delhi?",
    "Compare buyers on tested purity, net gold weight and the applicable buying rate — not on advertised rates alone. At our South Extension branch the purity and weight are checked in your presence and the calculation is explained before you decide, so you can judge the offer clearly.",
  ],
  [
    "Can I sell gold jewellery without the original purchase bill?",
    "Yes. You do not need the original purchase bill to sell your gold jewellery. Carry a valid government-issued photo ID; we may ask for a simple ownership declaration, and additional documentation may be requested for identity and ownership verification.",
  ],
  [
    "Is gold purity testing free at your South Extension branch?",
    "Yes, gold purity testing and valuation at our South Extension Part I branch are free, with no obligation to sell. You can observe the evaluation and take your jewellery back if you do not accept the offer.",
  ],
  [
    "How quickly will I receive payment after selling gold?",
    "Payment is made after verification and once you accept our offer. You can choose from the available payment options at the branch, subject to applicable rules, and you receive a receipt for the sale.",
  ],
  [
    "Do you buy broken or inherited gold jewellery?",
    "Yes. We buy broken and damaged gold, inherited and traditional family ornaments, old jewellery, gold coins and scrap gold. The value is based on the tested purity and net weight of the gold, not on the condition or design of the piece.",
  ],
  [
    "Can I visit from Lajpat Nagar, Greater Kailash or Saket?",
    "Yes. Our one branch is in South Extension Part I, near South Extension Metro Station (Pink Line), and welcomes customers from Lajpat Nagar, Greater Kailash, Saket, Defence Colony, Hauz Khas, Green Park and nearby areas across South Delhi.",
  ],
];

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
const BarsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2.5v2M5.5 4.5l1.4 1.4M18.5 4.5l-1.4 1.4M8 11h8l1.8 4H6.2L8 11zM4.5 19h15l-1.8-4H6.3l-1.8 4z" /></svg>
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
const MetroIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3" /><path d="M5 10h14M9 20l-2 2M15 20l2 2M8.5 13.5h.01M15.5 13.5h.01" /></svg>
);
const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z" /><path d="M8.5 12h.01M12.5 12h.01M16.5 12h.01" strokeWidth="2.6" /></svg>
);

function focusCallback(e) {
  e.preventDefault();
  const input = document.getElementById("sd-callback-name");
  if (!input) return;
  input.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus({ preventScroll: true }), 450);
}

const ValuationBtn = ({ className = "dl-btn-gold" }) => (
  <a className={className} href="#sd-callback" onClick={focusCallback}>Get Free Valuation</a>
);
const WaBtn = ({ className = "dl-btn-wa" }) => (
  <a className={className} href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
);

function CallbackBar() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(() => "Gold (South Delhi page callback)", setStatus);
  return (
    <section className="dl-callback" id="sd-callback">
      <div className="dl-container dl-callback-grid">
        <div className="dl-callback-copy">
          <h2>Request a Callback</h2>
          <p>Our team will get in touch.</p>
        </div>
        <form className="dl-callback-form" onSubmit={onSubmit} id="south-delhi-callback-form">
          <label>Your Name
            <input id="sd-callback-name" type="text" name="name" placeholder="Enter your name" autoComplete="name" required />
          </label>
          <label>Mobile Number
            <input type="tel" name="phone" placeholder="Enter your mobile number" autoComplete="tel-national"
              inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
          </label>
          <button type="submit" className="dl-btn-gold dl-callback-btn">Request Callback</button>
          <label className="sd-consent">
            <input type="checkbox" name="consent" required />
            <span>I agree to be contacted about my enquiry.</span>
          </label>
          <p className="dl-callback-status">
            <EnquiryStatus status={status} defaultText="" />
          </p>
        </form>
      </div>
    </section>
  );
}

const ITEMS = [
  { img: "/images/sd-item-old.webp", alt: "Old gold necklace, bangles, jhumka earrings and rings on maroon velvet", title: "Old Gold Jewellery", sub: "Necklaces, bangles, rings & earrings", href: "/sell-old-gold" },
  { img: "/images/sd-item-broken.webp", alt: "Broken gold chain and a single gold earring on stone", title: "Broken & Damaged Gold", sub: "Broken chains and damaged ornaments", href: "/sell-broken-gold" },
  { img: "/images/sd-item-inherited.webp", alt: "Traditional inherited gold pendant, bangle and ring", title: "Inherited Jewellery", sub: "Traditional and family ornaments", href: "/sell-inherited-gold" },
  { img: "/images/sd-item-coins.webp", alt: "Gold bars and gold coins on a wooden table", title: "Gold Coins & Bars", sub: "Investment gold and coins", href: "/sell-coins" },
  { img: "/images/sd-item-scrap.webp", alt: "Scrap gold chain fragments and clasps on maroon velvet", title: "Scrap Gold", sub: "Unused gold pieces and fragments", href: "/scrap-gold-buyer" },
];

const STEPS = [
  { img: "/images/sd-step1.webp", alt: "Customer showing gold bangles and necklace at the Bharat Gold Buyer counter", title: "Visit Our Branch", sub: "Bring your gold jewellery and valid ID." },
  { img: "/images/sd-step2.webp", alt: "Gold bangle being tested in a German Karat Meter machine beside a weighing scale", title: "Purity & Weight Testing", sub: "Observe the professional evaluation." },
  { img: "/images/sd-step3.webp", alt: "Bharat Gold Buyer team explaining the valuation offer to a customer", title: "Review Your Valuation", sub: "Understand the offer before deciding." },
  { img: "/images/sd-step4.webp", alt: "Customer receiving payment confirmation on her phone", title: "Receive Payment", sub: "Choose an available payment option after verification." },
];

const AREAS = [
  ["Lajpat Nagar", "/gold-buyer-in-lajpat-nagar"],
  ["Defence Colony", "/gold-buyer-in-defence-colony"],
  ["Greater Kailash", "/gold-buyer-in-greater-kailash"],
  ["Hauz Khas", "/gold-buyer-in-hauz-khas"],
  ["Saket", "/gold-buyer-in-saket"],
  ["Green Park", "/gold-buyer-in-green-park"],
];

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="dl-faq-list">
      {SOUTH_DELHI_FAQS.map(([q, a], i) => (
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

export default function SouthDelhiPageNew() {
  return (
    <div className="dl-page sd-page">
      {/* 1. HERO */}
      <section className="dl-hero">
        <img className="dl-hero-photo sd-hero-photo" src="/images/sd-hero.webp" width="940" height="548"
          alt="Gold bangles and chain on maroon velvet with Safdarjung Tomb, South Delhi behind"
          fetchpriority="high" />
        <div className="dl-hero-shade" aria-hidden="true"></div>
        <div className="dl-container dl-hero-inner">
          <nav className="dl-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/our-locations">Our Locations</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">South Delhi</span>
          </nav>
          <p className="dl-hero-loc"><PinIcon /> South Extension Part I, New Delhi</p>
          <h1 className="dl-hero-title">Gold Buyer in <span>South Delhi</span></h1>
          <p className="dl-hero-brand">Bharat Gold Buyer</p>
          <p className="dl-hero-text">
            Looking to sell old gold in South Delhi? Visit our South Extension branch
            for free purity testing, transparent valuation and convenient payment
            options for your jewellery, coins and unwanted gold.
          </p>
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

      <CallbackBar />

      {/* 2. CONFIDENCE SPLIT */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <div className="dl-split">
            <img className="dl-split-photo sd-split-photo" src="/images/sd-weighing.webp" width="704" height="536" loading="lazy"
              alt="Gold bangles being weighed on a counter scale in front of the customer" />
            <div className="dl-split-copy">
              <h2 className="dl-h2">Sell Your Old Gold in <span className="dl-gold">South Delhi</span> with Confidence</h2>
              <p>
                If you are looking for a <strong>trusted gold buyer in South Delhi</strong>, Bharat
                Gold Buyer welcomes you to its South Extension Part I branch for a
                professional and straightforward selling experience.
              </p>
              <p>
                Whether you have an unused necklace, broken bangles or inherited
                jewellery, our team assesses its <strong>purity and weight</strong> in your presence
                and explains the offered value before you decide.
              </p>
              <p>
                When comparing <strong>old gold buyers in South Delhi</strong>, look for transparent
                calculations, professional testing and the freedom to decline an offer
                without pressure.
              </p>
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
          <h2 className="dl-h2 dl-center">Sell Old Gold Jewellery, Coins &amp; Unwanted Ornaments</h2>
          <p className="dl-intro">
            Looking to <strong>sell old gold in South Delhi</strong>? We evaluate everything from everyday jewellery to
            inherited ornaments, damaged pieces and gold coins at our South Extension branch.
          </p>
          <div className="dl-items-grid">
            {ITEMS.map((it) => (
              <a key={it.title} className="dl-item-card" href={it.href}>
                <img src={it.img} alt={it.alt} width="298" height="212" loading="lazy" />
                <span className="dl-item-body">
                  <span className="dl-item-title">{it.title}</span>
                  <span className="dl-item-sub">{it.sub}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="dl-silver-band">
            <img src="/images/sd-silver-band.webp" width="438" height="122" loading="lazy"
              alt="Silver bowl, silver glass and diamond ring on maroon velvet" />
            <div className="dl-silver-copy">
              <p>We also buy silver articles and diamond jewellery.</p>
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
        <img className="dl-purity-photo sd-purity-photo" src="/images/sd-karat.webp" width="615" height="524" loading="lazy"
          alt="German Karat Meter Cube purity testing machine with a gold bangle inside" />
        <div className="dl-purity-shade" aria-hidden="true"></div>
        <div className="dl-container dl-purity-inner">
          <div className="dl-purity-copy">
            <h2 className="dl-h2 dl-h2-light">
              Professional Gold Purity Testing &amp; <span className="dl-gold-bright">Transparent Valuation</span> in South Delhi
            </h2>
            <p>
              The value of your old jewellery depends on its tested purity,
              net gold-bearing weight and the applicable buying rate.
            </p>
            <p>
              At our South Extension branch, Bharat Gold Buyer uses{" "}
              <strong className="dl-gold-bright">German Karat Meter</strong> technology for{" "}
              <a className="dl-inline-link-light" href="/gold-purity-testing">gold purity testing</a>.
              You can observe the evaluation and understand how the offer is calculated.
            </p>
            <p>
              Your final purchase offer is confirmed after physical
              assessment and any applicable deductions are explained.
            </p>
          </div>
          <div className="dl-formula-card">
            <div className="dl-formula-row">
              <div className="dl-formula-item"><BarsIcon /><span>Tested Gold Purity</span></div>
              <span className="dl-plus" aria-hidden="true">+</span>
              <div className="dl-formula-item"><ScaleIcon /><span>Net Gold Weight</span></div>
              <span className="dl-plus" aria-hidden="true">+</span>
              <div className="dl-formula-item"><ChartIcon /><span>Applicable Buying Rate</span></div>
            </div>
            <div className="dl-formula-foot">
              <p>Understand how market rates influence your gold valuation.</p>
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
          <h2 className="dl-h2 dl-center">How to Sell Gold in South Delhi – 4 Simple Steps</h2>
          <p className="dl-intro">
            Looking for <strong>cash for gold in South Delhi</strong>? Visit Bharat Gold Buyer for a simple, transparent
            selling process with no obligation to accept the offer.
          </p>
          <div className="dl-steps-grid">
            {STEPS.map((s, i) => (
              <div key={s.title} className="dl-step">
                <div className="dl-step-photo">
                  <img src={s.img} alt={s.alt} width="310" height="270" loading="lazy" />
                  <span className="dl-step-badge" aria-hidden="true">{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="dl-outright-band">
            <div className="dl-outright-copy">
              <p className="dl-outright-title">An outright gold sale, not a gold loan.</p>
              <p>No repayment agreement. No obligation to accept our offer.</p>
            </div>
            <div className="dl-actions">
              <ValuationBtn />
              <WaBtn className="dl-btn-wa dl-btn-wa-light" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. BRANCH / MAP / AREAS */}
      <section className="dl-section dl-local-sec">
        <div className="dl-container">
          <h2 className="dl-h2">
            Visit Our Gold Buying Branch in <span className="dl-gold">South Delhi</span>
          </h2>
          <p className="dl-local-text">
            Looking for a <strong>gold buyer near you in South Delhi</strong>? Our South Extension Part I branch welcomes
            customers from Lajpat Nagar, Defence Colony, Greater Kailash, Hauz Khas, Saket, Green Park and nearby areas.
          </p>
          <p className="dl-local-text">
            Visit us for professional gold evaluation, convenient payment options and a clear explanation of your offer.
          </p>
          <div className="dl-local-grid">
            <div className="sd-map-wrap">
              <div className="dl-map-card sd-map-card">
                <iframe title="Bharat Gold Buyer location — Wazir Nagar, South Extension Part I, New Delhi"
                  src={MAP_EMBED} loading="lazy" className="sd-map-frame"
                  allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
              <p className="sd-map-open">
                <a className="dl-gold-link" href={MAPS_URL} target="_blank" rel="noreferrer">
                  Open in Maps <span aria-hidden="true">→</span>
                </a>
              </p>
            </div>
            <aside className="dl-branch-card">
              <h3>Visit Our South Extension Branch</h3>
              <ul>
                <li><PinIcon size={20} /><span>{STREET}, {CITY} – {PIN}</span></li>
                <li><MetroIcon /><span>Near South Extension Metro Station (Pink Line)</span></li>
                <li><ClockIcon /><span>Open all 7 days • 10 AM – 8 PM</span></li>
                <li><PhoneIcon size={19} /><span><a href={`tel:${PHONE}`}>{PHONE_D}</a></span></li>
              </ul>
              <div className="dl-actions">
                <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
                <a className="dl-btn-outline-light" href={`tel:${PHONE}`}>Call Now</a>
              </div>
            </aside>
          </div>
          <h3 className="dl-areas-title">Areas We Serve in South Delhi</h3>
          <div className="dl-chips">
            {AREAS.map(([name, href]) => (
              <a key={name} className="dl-chip" href={href}>{name}</a>
            ))}
          </div>
          <p className="dl-view-areas">
            <a className="dl-gold-link" href="/our-locations">View All Service Areas <span aria-hidden="true">→</span></a>
          </p>
          <p className="dl-one-branch">One branch in South Extension, serving customers across South Delhi.</p>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="dl-section dl-faq-sec">
        <div className="dl-container dl-faq-frame">
          <div className="dl-faq-grid">
            <div className="dl-faq-side">
              <h2 className="dl-h2 dl-faq-title">Frequently Asked Questions</h2>
              <p>Everything you need to know before selling gold in South Delhi.</p>
              <div className="dl-faq-card">
                <span className="dl-faq-card-icon"><ChatIcon /></span>
                <p className="dl-faq-card-title">Still have a question?</p>
                <a className="dl-btn-gold dl-faq-call" href={`tel:${PHONE}`}>
                  <PhoneIcon size={17} /> Call {PHONE_D}
                </a>
                <WaBtn className="dl-btn-wa dl-btn-wa-light dl-faq-wa" />
              </div>
            </div>
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="dl-section dl-cta-sec">
        <div className="dl-container">
          <div className="dl-cta-banner">
            <img className="dl-cta-photo sd-cta-photo" src="/images/sd-cta.webp" width="704" height="486" loading="lazy"
              alt="Gold bangles, chain and a gold ring in a maroon velvet box" />
            <div className="dl-cta-shade" aria-hidden="true"></div>
            <div className="dl-cta-copy">
              <h2 className="dl-h2 dl-h2-light">
                Ready to Know the <span className="dl-gold-bright">True Value</span> of Your Gold?
              </h2>
              <p>
                Visit Bharat Gold Buyer in South Extension, South Delhi for a
                free gold valuation. Understand your jewellery&rsquo;s value before
                deciding to sell.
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
