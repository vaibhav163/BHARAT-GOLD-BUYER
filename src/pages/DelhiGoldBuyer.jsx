import React, { useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL, MAP_EMBED } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /sell-gold-in-delhi recreated from the owner's 9 design-reference images
// (2026-12-24): REAL coded sections — real text/cards/buttons/form/accordion,
// photos only cropped photo areas from the references (no baked-in text).
// Callback form submits through the existing enquiry path (Bharat's own
// EmailJS). DELHI_FAQS is exported so routes.jsx FAQ schema matches the
// visible accordion exactly.
export const DELHI_FAQS = [
  [
    "What documents are required to sell gold in Delhi?",
    "Carry a valid government-issued photo ID and your jewellery purchase invoice, if available. Additional documentation may be requested for identity and ownership verification.",
  ],
  [
    "Can I sell inherited gold jewellery without the original purchase bill?",
    "Yes. You do not need the original purchase bill to sell inherited gold jewellery. Carry a valid government-issued photo ID; we may ask for a simple ownership declaration, and additional documentation may be requested for identity and ownership verification. The evaluation is the same — tested purity and net weight decide the offer.",
  ],
  [
    "Can I get an estimated gold value over the phone before visiting?",
    "Yes, we can give you an indicative estimate over the phone based on the approximate weight and karat you share. It is only an estimate — the final offer is confirmed after free purity testing and weighing at our South Extension branch, before you decide to sell.",
  ],
  [
    "How quickly will I receive payment after selling my gold?",
    "Payment is made in the same visit, after verification and once you accept our offer. You can choose cash, cheque or bank transfer, subject to applicable rules, and you receive a receipt for the sale.",
  ],
  [
    "Will I receive a different price for my gold in Delhi compared to Noida or Gurgaon?",
    "Your offer depends on the tested purity of your gold, its net weight and the applicable buying rate on the day — not on the city you travel from. We have one branch, in South Extension, New Delhi, and the same evaluation process applies to every customer.",
  ],
  [
    "What happens if I do not accept the gold buyer's offer?",
    "Nothing happens — there is no obligation to sell. The evaluation is free, and you simply take your jewellery back with you. You are welcome to return another day if you change your mind.",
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
const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z" /><path d="M8.5 12h.01M12.5 12h.01M16.5 12h.01" strokeWidth="2.6" /></svg>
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

function CallbackBar() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(() => "Gold (Delhi page callback)", setStatus);
  return (
    <section className="dl-callback" id="dl-callback">
      <div className="dl-container dl-callback-grid">
        <div className="dl-callback-copy">
          <h2>Request a Callback</h2>
          <p>Our team will get in touch.</p>
        </div>
        <form className="dl-callback-form" onSubmit={onSubmit} id="delhi-callback-form">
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

const ITEMS = [
  { img: "/images/delhi-item-old.webp", alt: "Old gold necklace, bangles, jhumka earrings and rings on maroon velvet", title: "Old Gold Jewellery", sub: "Necklaces, rings, bangles & earrings", href: "/sell-old-gold" },
  { img: "/images/delhi-item-broken.webp", alt: "Broken gold chain and a single gold jhumka earring on stone", title: "Broken & Damaged Gold", sub: "Broken chains and damaged pieces", href: "/sell-broken-gold" },
  { img: "/images/delhi-item-inherited.webp", alt: "Traditional inherited gold pendant and bangles", title: "Inherited Jewellery", sub: "Traditional family ornaments", href: "/sell-inherited-gold" },
  { img: "/images/delhi-item-coins.webp", alt: "Gold bars and gold coins on a wooden table", title: "Gold Coins & Bars", sub: "Investment gold and coins", href: "/sell-coins" },
  { img: "/images/delhi-item-scrap.webp", alt: "Scrap gold pieces, clasps and chain fragments in a velvet tray", title: "Scrap Gold", sub: "Unused gold pieces and fragments", href: "/scrap-gold-buyer" },
];

const STEPS = [
  { img: "/images/delhi-step1.webp", alt: "Customer showing gold jewellery at the Bharat Gold Buyer counter", title: "Visit Our Branch", sub: "Bring your gold jewellery and valid ID." },
  { img: "/images/delhi-step2.webp", alt: "Gold bangle being tested in a German Karat Meter machine", title: "Purity & Weight Testing", sub: "Observe the professional evaluation." },
  { img: "/images/delhi-step3.webp", alt: "Bharat Gold Buyer team explaining the valuation offer to a customer", title: "Review Your Valuation", sub: "Understand the offer before deciding." },
  { img: "/images/delhi-step4.webp", alt: "Customer receiving payment confirmation on her phone", title: "Receive Payment", sub: "Choose an available payment option after verification." },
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
      {DELHI_FAQS.map(([q, a], i) => (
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

export default function DelhiGoldBuyerPage() {
  return (
    <div className="dl-page">
      {/* 1. HERO */}
      <section className="dl-hero">
        <img className="dl-hero-photo" src="/images/delhi-hero.webp" width="705" height="745"
          alt="Gold bangles on a velvet tray with a Delhi tomb monument behind"
          fetchpriority="high" />
        <div className="dl-hero-shade" aria-hidden="true"></div>
        <div className="dl-container dl-hero-inner">
          <nav className="dl-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/our-locations">Our Locations</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">Delhi</span>
          </nav>
          <p className="dl-hero-loc"><PinIcon /> South Extension Part I, New Delhi</p>
          <h1 className="dl-hero-title">Gold Buyer in <span>Delhi</span></h1>
          <p className="dl-hero-brand">Bharat Gold Buyer</p>
          <p className="dl-hero-text">
            Sell your old jewellery, unwanted ornaments and gold coins with professional
            purity testing, transparent valuation and convenient payment options at our
            South Extension branch.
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

      {/* 2. TRUSTED SPLIT */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <div className="dl-split">
            <img className="dl-split-photo" src="/images/delhi-weighing.webp" width="665" height="667" loading="lazy"
              alt="Gold bangles being weighed on a counter scale in front of the customer" />
            <div className="dl-split-copy">
              <h2 className="dl-h2">A <span className="dl-gold">Trusted Gold Buyer</span> in Delhi for Your Valuable Jewellery</h2>
              <p>
                Selling gold is an important financial decision, especially when your
                jewellery holds personal or sentimental value. Choosing a buyer who
                explains the evaluation clearly can make a difference.
              </p>
              <p>
                At Bharat Gold Buyer, you can observe the testing and weighing
                process, understand the purity of your jewellery and review the offered
                amount before deciding to sell.
              </p>
              <p>
                If you are searching for the <strong>best gold buyer in Delhi</strong>, consider
                professional testing equipment, <strong>transparent pricing</strong> and a clearly
                explained purchase offer rather than advertised rates alone.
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
          <h2 className="dl-h2 dl-center">Sell Old Gold Jewellery, Coins and Unwanted Ornaments</h2>
          <p className="dl-intro">
            Gold jewellery does not need to be new or in perfect condition to retain its value. As an{" "}
            <a className="dl-inline-link" href="/old-gold-buyer-in-delhi">old gold buyer in Delhi</a>,
            Bharat Gold Buyer evaluates a wide range of gold items.
          </p>
          <div className="dl-items-grid">
            {ITEMS.map((it) => (
              <a key={it.title} className="dl-item-card" href={it.href}>
                <img src={it.img} alt={it.alt} width="303" height="300" loading="lazy" />
                <span className="dl-item-body">
                  <span className="dl-item-title">{it.title}</span>
                  <span className="dl-item-sub">{it.sub}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="dl-silver-band">
            <img src="/images/delhi-silver-band.webp" width="578" height="150" loading="lazy"
              alt="Silver bowl and diamond ring on maroon velvet" />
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
        <img className="dl-purity-photo" src="/images/delhi-xrf.webp" width="805" height="645" loading="lazy"
          alt="German Karat Meter purity testing machine with a gold bangle and result screen" />
        <div className="dl-purity-shade" aria-hidden="true"></div>
        <div className="dl-container dl-purity-inner">
          <div className="dl-purity-copy">
            <h2 className="dl-h2 dl-h2-light">
              Professional Gold Purity Testing and <span className="dl-gold-bright">Transparent Valuation</span>
            </h2>
            <p>
              Understanding the purity of your jewellery is essential when
              selling gold. Its resale value depends on tested purity, net gold
              weight and the applicable buying rate.
            </p>
            <p>
              At Bharat Gold Buyer, we use <strong className="dl-gold-bright">German Karat Meter</strong> technology
              for <a className="dl-inline-link-light" href="/gold-purity-testing">gold purity testing</a>.
              Customers can observe the evaluation and understand how the purchase offer is calculated.
            </p>
            <p>
              The final purchase amount is confirmed after physical
              assessment and any applicable deductions.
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
          <h2 className="dl-h2 dl-center">A Simple and Convenient Gold Selling Experience</h2>
          <p className="dl-intro">
            Finding a reliable place to{" "}
            <a className="dl-inline-link" href="/cash-for-gold">sell gold for cash</a>{" "}
            should not involve unnecessary complications. Our process helps you complete
            your transaction comfortably.
          </p>
          <div className="dl-steps-grid">
            {STEPS.map((s, i) => (
              <div key={s.title} className="dl-step">
                <div className="dl-step-photo">
                  <img src={s.img} alt={s.alt} width="295" height="312" loading="lazy" />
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

      {/* 6. LOCAL */}
      <section className="dl-section dl-local-sec">
        <div className="dl-container">
          <h2 className="dl-h2">
            Your Local <span className="dl-underline-maroon">Gold Buyer in</span>{" "}
            <span className="dl-gold dl-underline-gold">South Delhi</span>
          </h2>
          <p className="dl-local-text">
            Located in South Extension Part I, Bharat Gold Buyer welcomes customers from Lajpat Nagar, Defence Colony,
            Greater Kailash, Hauz Khas, Saket, Green Park and nearby neighbourhoods.
          </p>
          <p className="dl-local-text">
            Customers travelling from Central, North, East and West Delhi can also visit our South Extension branch for professional gold evaluation.
          </p>
          <div className="dl-local-grid">
            <div className="dl-map-card">
              <iframe title="Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi" src={MAP_EMBED} loading="lazy" style={{ border: 0, width: "100%", height: "100%", minHeight: "400px", display: "block" }} allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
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
          <h3 className="dl-areas-title">Areas We Serve</h3>
          <div className="dl-chips">
            {AREAS.map(([name, href]) => (
              <a key={name} className="dl-chip" href={href}>{name}</a>
            ))}
          </div>
          <p className="dl-view-areas">
            <a className="dl-gold-link" href="/our-locations">View All Service Areas <span aria-hidden="true">→</span></a>
          </p>
          <p className="dl-one-branch">One branch in South Extension, serving customers across Delhi NCR.</p>
        </div>
      </section>

      {/* 7. NCR SERVICES */}
      <section className="dl-section dl-cream dl-ncr-sec">
        <div className="dl-container">
          <div className="dl-split dl-split-ncr">
            <div className="dl-split-copy">
              <h2 className="dl-h2">Gold Buying Services for Customers Across Delhi NCR</h2>
              <p>
                If you are searching for a <strong>gold buyer in Delhi NCR</strong>, Bharat
                Gold Buyer welcomes you to its South Extension branch for
                professional evaluation.
              </p>
              <p>
                Whether you want to sell unwanted jewellery or understand
                the current value of your gold, our team is available to assist you.
              </p>
              <p>
                Visit Bharat Gold Buyer for a{" "}
                <a className="dl-inline-link" href="/gold-valuation">free gold valuation</a>{" "}
                and make an informed selling decision.
              </p>
              <p className="dl-tagline">Bharat Gold Buyer – Sona Lao, Paise Pao.</p>
              <p className="dl-ncr-contact">
                Call or WhatsApp: <a href={`tel:${PHONE}`}>{PHONE_D}</a>
              </p>
            </div>
            <img className="dl-split-photo" src="/images/delhi-necklace.webp" width="675" height="665" loading="lazy"
              alt="Gold necklace, bangles and ring beside a wooden jewellery box" />
          </div>
        </div>
        <div className="dl-explore-strip">
          <div className="dl-container dl-explore-grid">
            <span className="dl-explore-title">Explore our services</span>
            <a href="/sell-gold">Cash Against Gold <span aria-hidden="true">→</span></a>
            <a href="/gold-purity-testing">Gold Purity Testing <span aria-hidden="true">→</span></a>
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
              <p>Everything you need to know before selling your gold in Delhi.</p>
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

      {/* 9. FINAL CTA */}
      <section className="dl-section dl-cta-sec">
        <div className="dl-container">
          <div className="dl-cta-banner">
            <img className="dl-cta-photo" src="/images/delhi-cta.webp" width="625" height="570" loading="lazy"
              alt="Gold bangles, chain and a gold ring in a velvet box" />
            <div className="dl-cta-shade" aria-hidden="true"></div>
            <div className="dl-cta-copy">
              <h2 className="dl-h2 dl-h2-light">
                Ready to Know the <span className="dl-gold-bright">True Value</span> of Your Gold?
              </h2>
              <p>
                Visit Bharat Gold Buyer in South Extension, New Delhi for a
                free gold valuation. Understand your offer before deciding to sell.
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
