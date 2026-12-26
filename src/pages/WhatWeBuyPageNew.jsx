import React, { useState } from "react";
import { WA, PHONE, PHONE_D } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /what-we-buy recreated from the owner's 10 design-reference images
// (2026-12-26): REAL coded sections — real text/cards/buttons/form/accordion,
// photos only cropped photo areas from the references (wb-*.webp, no baked-in
// text). Callback form submits through the existing enquiry path (Bharat's
// own EmailJS). WHATWEBUY_FAQS is exported so routes.jsx FAQ schema matches
// the visible accordion exactly.
export const WHATWEBUY_FAQS = [
  [
    "What types of jewellery does Bharat Gold Buyer buy?",
    "We evaluate old, broken and unused gold jewellery, silver articles, diamond jewellery and eligible precious metal coins.",
  ],
  [
    "Can I sell broken or damaged gold jewellery?",
    "Yes. Broken chains, damaged ornaments and unmatched earrings can be brought for evaluation. The offer is based on the tested purity and net weight of the gold, not on the condition or design of the piece.",
  ],
  [
    "Do you buy gold without a hallmark or original bill?",
    "Yes. Unhallmarked gold is evaluated through professional purity testing, and the original purchase bill is not required. Please carry a valid government-issued photo ID; additional documentation may be requested for identity and ownership verification.",
  ],
  [
    "Can I sell old silver utensils and pooja articles?",
    "Yes. Old silver glasses, bowls, plates, pooja items and other household silver articles can be brought for a transparent evaluation based on purity and weight.",
  ],
  [
    "Do you buy diamond jewellery without a certificate?",
    "Yes. Certified or uncertified diamond jewellery can be brought for evaluation. We assess your pieces carefully and explain the valuation before you decide to sell.",
  ],
  [
    "Can I bring gold and silver coins for evaluation?",
    "Yes. Gold and silver coins can be brought to our South Extension branch for evaluation. Final eligibility and value are confirmed after assessment, based on purity, weight and the applicable buying rate.",
  ],
  [
    "Can I get my jewellery valued without selling it?",
    "Yes. The valuation is free and there is no obligation to sell. We explain the tested purity, weight and applicable rate, and the final decision is always yours.",
  ],
];

const PinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="#25D366" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.2" /><path d="m8.2 12.4 2.6 2.6 5-5.4" /></svg>
);
const LockIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
);
// line icons (stroke=currentColor), sized by CSS
const NecklaceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 4c.6 6.5 3.8 10.5 8 10.5S19.4 10.5 20 4" /><circle cx="12" cy="17.6" r="1.7" /><circle cx="7.6" cy="15.4" r="1.1" /><circle cx="16.4" cy="15.4" r="1.1" /><circle cx="5.2" cy="11.6" r="1" /><circle cx="18.8" cy="11.6" r="1" /></svg>
);
const BowlIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M3 9.5h18a9 6.8 0 0 1-18 0z" /><path d="M8.5 19.5h7M6 13c1.4 1 2.6-1 4 0s2.6-1 4 0 2.6-1 4 0" /></svg>
);
const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="M7 3.5h10L21 9l-9 11.5L3 9l4-5.5z" /><path d="M3 9h18M12 20.5 8.5 9l2-5.5M12 20.5 15.5 9l-2-5.5" /></svg>
);
const CoinsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><ellipse cx="9" cy="17.5" rx="6" ry="2.6" /><path d="M3 14.8v2.7M15 14.8v2.7M3 12.2c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6" /><ellipse cx="15.5" cy="8.6" rx="5.5" ry="2.4" /><path d="M10 6.2v2.4c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V6.2" /></svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" /></svg>
);
const TesterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h9l5 4.5-2.4 2.4L12 9.5V20a1.6 1.6 0 0 1-1.6 1.6H7A1.6 1.6 0 0 1 5.4 20v-6.4H4V5z" /><path d="M18.6 3.6 20 2.2M20.4 6.4h2M19.2 9.6l1.6 1" /></svg>
);
const ReceiptIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21V3z" /><path d="M9 8h6M9 12h6" /></svg>
);
const ShieldHandIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2.8 18 5v5.2c0 4-2.6 6.6-6 8-3.4-1.4-6-4-6-8V5l6-2.2z" /><path d="m9.2 10.4 2 2 3.8-4" /><path d="M3 20.5c3-1 5.5-.6 9 .4 3 .8 6 .8 9-.2" /></svg>
);
const BankIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.8" y="5" width="18.4" height="14" rx="2" /><path d="M2.8 9.5h18.4M6 15.5h4M14.5 15.5h3.5" /></svg>
);
const LotusIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5c1.8 2.2 1.8 5.4 0 7.6C10.2 10.4 10.2 7.2 12 5z" /><path d="M4.5 8.5c2.8.2 5.2 1.8 6.3 4.4-2.8.2-5.4-1.5-6.3-4.4zM19.5 8.5c-.9 2.9-3.5 4.6-6.3 4.4 1.1-2.6 3.5-4.2 6.3-4.4z" /><path d="M3.5 15.5c2.2 2.4 5.2 3.6 8.5 3.6s6.3-1.2 8.5-3.6" /></svg>
);

function focusCallback(e) {
  e.preventDefault();
  const input = document.getElementById("wb-callback-name");
  if (!input) return;
  input.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus({ preventScroll: true }), 450);
}

const GOLD_CARDS = [
  ["Old Gold Jewellery", "Necklaces, rings, bangles and earrings.", "/sell-old-gold", "/images/wb-gold-old.webp", "Old gold necklace, bangles, jhumka earrings and ring on maroon velvet"],
  ["Broken Gold Jewellery", "Damaged chains and unmatched earrings.", "/sell-broken-gold", "/images/wb-gold-broken.webp", "Broken gold chain with separated clasp"],
  ["Scrap Gold", "Gold fragments and unwanted pieces.", "/scrap-gold-buyer", "/images/wb-gold-scrap.webp", "Small scrap gold fragments and broken pieces"],
  ["Inherited Gold", "Traditional family ornaments.", "/sell-inherited-gold", "/images/wb-gold-inherited.webp", "Traditional inherited gold temple necklace"],
  ["Unhallmarked Gold", "Evaluated through professional purity testing.", "/gold-purity-testing", "/images/wb-gold-unhallmarked.webp", "Plain unhallmarked gold bangle"],
  ["Unused Gold Jewellery", "Jewellery you no longer wear.", "/sell-gold", "/images/wb-gold-unused.webp", "Unused gold necklace set with earrings"],
];
const SILVER_CARDS = [
  ["Silver Jewellery", "Anklets, rings, chains and bracelets.", "/images/wb-silver-jewellery.webp", "Silver anklets, bangle and toe rings"],
  ["Silver Utensils", "Glasses, bowls, plates and other utensils.", "/images/wb-silver-utensils.webp", "Silver glass, bowl and plate"],
  ["Silver Pooja Items", "Traditional silver worship articles.", "/images/wb-silver-pooja.webp", "Silver pooja lamp on an engraved plate"],
  ["Silver Articles", "Gift items and decorative silver pieces.", "/images/wb-silver-articles.webp", "Decorative silver box, elephants and bowl"],
];
const DIAMOND_CARDS = [
  ["Diamond Rings", "Solitaire rings and diamond bands.", "/images/wb-diamond-rings.webp", "Solitaire diamond ring and diamond band"],
  ["Diamond Earrings", "Studs, drops and other diamond earrings.", "/images/wb-diamond-earrings.webp", "Pair of solitaire diamond stud earrings"],
  ["Diamond Pendants", "Solitaire and diamond-set pendants.", "/images/wb-diamond-pendants.webp", "Solitaire diamond pendant on a chain"],
  ["Diamond Jewellery Sets", "Necklaces and matching diamond ornaments.", "/images/wb-diamond-sets.webp", "Diamond necklace set with matching earrings"],
];
const COIN_CARDS = [
  ["Gold Coins", "Investment, gift and commemorative gold coins.", "/images/wb-gold-coins.webp", "Gold coins with lotus design"],
  ["Gold Bars", "Enquire about eligible gold bullion bars.", "/images/wb-gold-bars.webp", "Two gold bullion bars"],
  ["Silver Coins", "Silver investment and commemorative coins.", "/images/wb-silver-coins.webp", "Silver coins with lotus design"],
  ["Silver Bars", "Enquire about eligible silver bullion bars.", "/images/wb-silver-bars.webp", "Two silver bullion bars"],
];
const EVAL_STEPS = [
  ["Purity Testing", "We assess the metal purity using professional testing methods.", "/images/wb-eval-purity.webp", "Professional gold purity testing machine with a gold bangle"],
  ["Accurate Weighing", "We measure the relevant weight and explain non-metal deductions.", "/images/wb-eval-weighing.webp", "Gold bangles on a digital weighing scale"],
  ["Transparent Valuation", "We explain the offer using tested purity, weight and applicable rates.", "/images/wb-eval-valuation.webp", "Valuation explained to a customer at the counter"],
  ["Payment on Acceptance", "Choose from available payment options after accepting the offer and completing verification.", "/images/wb-eval-payment.webp", "Payment handed to a customer after accepting the offer"],
];
const WHY_CARDS = [
  ["Free Gold Valuation", "Understand the value before selling.", ScaleIcon],
  ["Professional Purity Testing", "Get your gold assessed using suitable testing methods.", TesterIcon],
  ["Transparent Pricing", "Know the weight, purity and applicable rate.", ReceiptIcon],
  ["No Obligation to Sell", "The final decision is always yours.", ShieldHandIcon],
  ["Convenient Payment Options", "Payment after acceptance and verification.", BankIcon],
  ["South Extension Branch", "Visit us in South Extension Part I, New Delhi.", PinIcon],
];

function SectionHead({ title, copy, linkText, href }) {
  return (
    <div className="wb-head">
      <div className="wb-head-copy">
        <h2 className="dl-h2 wb-h2">{title}</h2>
        <p>{copy}</p>
      </div>
      <a className="wb-explore" href={href}>{linkText} <span aria-hidden="true">→</span></a>
    </div>
  );
}

function PhotoCards({ cards, href }) {
  return (
    <div className="wb-card-grid">
      {cards.map(([title, sub, img, alt]) => (
        <a key={title} className="wb-photo-card" href={href}>
          <img src={img} alt={alt} loading="lazy" />
          <span className="wb-photo-body">
            <span className="wb-photo-title">{title} <span className="wb-arrow" aria-hidden="true">→</span></span>
            <span className="wb-photo-sub">{sub}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="dl-faq-list">
      {WHATWEBUY_FAQS.map(([q, a], i) => (
        <div key={q} className={"dl-faq-item" + (open === i ? " open" : "")}>
          <h3>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {q}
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

function CallbackForm() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(
    (form) => (form.category.value || "Jewellery") + " (What We Buy page callback)",
    setStatus
  );
  return (
    <form className="wb-form" onSubmit={onSubmit} id="wb-callback">
      <h3 className="wb-form-title">Request a Free Valuation</h3>
      <p className="wb-form-sub">Leave your details and we&rsquo;ll call you back.</p>
      <label className="wb-field">Full Name
        <input id="wb-callback-name" type="text" name="name" autoComplete="name" required />
      </label>
      <label className="wb-field">Mobile Number
        <input type="tel" name="phone" autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
      </label>
      <label className="wb-field">What would you like to sell?
        <select name="category" required defaultValue="">
          <option value="" disabled>Select jewellery category</option>
          <option>Gold Jewellery</option>
          <option>Silver Articles</option>
          <option>Diamond Jewellery</option>
          <option>Gold &amp; Silver Coins</option>
          <option>Other</option>
        </select>
      </label>
      <label className="wb-consent">
        <input type="checkbox" required />
        <span>I agree to be contacted about my enquiry.</span>
      </label>
      <button type="submit" className="dl-btn-gold wb-form-btn">Request a Callback</button>
      <p className="wb-form-note"><LockIcon /> We&rsquo;ll only contact you about your enquiry.</p>
      <p className="wb-form-status">
        <EnquiryStatus status={status} defaultText="" />
      </p>
    </form>
  );
}

export default function WhatWeBuyPageNew() {
  return (
    <div className="dl-page wb-page">
      {/* 1 — hero */}
      <section className="wb-hero">
        <img className="wb-hero-photo" src="/images/wb-hero.webp" alt="Gold necklace and bangles with silver articles, a diamond ring and gold and silver coins" />
        <div className="wb-hero-shade" aria-hidden="true" />
        <div className="dl-container wb-hero-inner">
          <nav className="dl-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">What We Buy</span>
          </nav>
          <p className="wb-eyebrow"><PinIcon size={22} /> South Extension, New Delhi</p>
          <h1 className="wb-h1">What We Buy</h1>
          <p className="wb-hero-sub">Gold, Silver, Diamonds &amp; More</p>
          <p className="wb-hero-text">
            From old jewellery and silver articles to diamond ornaments and precious metal coins,
            get a professional evaluation at Bharat Gold Buyer.
          </p>
          <div className="dl-actions">
            <a className="dl-btn-gold" href="#wb-gold">Explore What We Buy <span aria-hidden="true">↓</span></a>
            <a className="wb-btn-outline-light" href="#wb-callback" onClick={focusCallback}>Get Free Valuation</a>
          </div>
          <p className="wb-trust-line">Free Testing <span aria-hidden="true">•</span> Transparent Valuation <span aria-hidden="true">•</span> No Obligation to Sell</p>
        </div>
        <div className="wb-strip">
          <div className="dl-container wb-strip-grid">
            <a href="#wb-gold"><NecklaceIcon /> Gold Jewellery</a>
            <a href="#wb-silver"><BowlIcon /> Silver Articles</a>
            <a href="#wb-diamond"><DiamondIcon /> Diamond Jewellery</a>
            <a href="#wb-coins"><CoinsIcon /> Gold &amp; Silver Coins</a>
          </div>
        </div>
      </section>

      {/* 2 — gold */}
      <section className="dl-section dl-cream wb-anchor" id="wb-gold">
        <div className="dl-container">
          <SectionHead
            title="Gold Jewellery We Buy"
            copy="From everyday ornaments to inherited pieces, we evaluate your gold based on tested purity, net weight and the applicable buying rate."
            linkText="Explore Gold Buying Services"
            href="/sell-gold"
          />
          <div className="wb-gold-grid">
            {GOLD_CARDS.map(([title, sub, href, img, alt]) => (
              <a key={title} className="wb-gold-card" href={href}>
                <img src={img} alt={alt} loading="lazy" />
                <span className="wb-gold-body">
                  <span className="wb-gold-title">{title}</span>
                  <span className="wb-gold-sub">{sub}</span>
                  <span className="wb-arrow" aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — silver */}
      <section className="dl-section dl-cream wb-anchor wb-sec-tight" id="wb-silver">
        <div className="dl-container">
          <SectionHead
            title="Silver Jewellery & Articles We Buy"
            copy="Bring your old silver jewellery, household utensils and traditional silver articles for a transparent evaluation based on purity and weight."
            linkText="Explore Silver Buying Services"
            href="/sell-silver"
          />
          <PhotoCards cards={SILVER_CARDS} href="/sell-silver" />
        </div>
      </section>

      {/* 4 — diamond */}
      <section className="dl-section dl-cream wb-anchor wb-sec-tight" id="wb-diamond">
        <div className="dl-container">
          <SectionHead
            title="Diamond Jewellery We Buy"
            copy="Whether you have a solitaire ring or an old diamond jewellery set, we assess your pieces carefully and explain the valuation before you decide to sell."
            linkText="Explore Diamond Buying Services"
            href="/sell-diamonds"
          />
          <PhotoCards cards={DIAMOND_CARDS} href="/sell-diamonds" />
          <p className="wb-rule-line"><span>Certified or uncertified jewellery can be brought for evaluation.</span></p>
        </div>
      </section>

      {/* 5 — coins & bars */}
      <section className="dl-section dl-cream wb-anchor wb-sec-tight" id="wb-coins">
        <div className="dl-container">
          <SectionHead
            title="Gold & Silver Coins and Bars"
            copy="Have precious metal coins or bars? Visit our South Extension branch to discuss eligibility and get a valuation based on purity, weight and the applicable buying rate."
            linkText="Explore Coin Buying Services"
            href="/sell-coins"
          />
          <PhotoCards cards={COIN_CARDS} href="/sell-coins" />
          <p className="wb-rule-line wb-italic"><span>Final eligibility and value are confirmed after assessment.</span></p>
        </div>
      </section>

      {/* 6 — pledged gold */}
      <section className="wb-pledged">
        <div className="dl-container wb-pledged-grid">
          <div className="wb-pledged-copy">
            <h2 className="dl-h2 wb-h2-light">Release Your Pledged Gold<br /><span className="dl-gold">Understand Your Options</span></h2>
            <p className="wb-lotus-rule" aria-hidden="true"><LotusIcon /></p>
            <p>
              Is your gold pledged with a bank or finance company? Bharat Gold Buyer can help you
              explore loan settlement and gold release options before deciding whether to sell.
            </p>
            <ul className="wb-checks">
              <li><CheckIcon /> Review your outstanding loan details</li>
              <li><CheckIcon /> Understand the proposed gold valuation</li>
              <li><CheckIcon /> Proceed only after a clear explanation</li>
            </ul>
            <div className="dl-actions">
              <a className="dl-btn-gold" href="/release-pledged-gold">Explore Pledged Gold Services <span aria-hidden="true">→</span></a>
              <a className="wb-btn-outline-light" href="/contact">Talk to Our Team</a>
            </div>
            <p className="wb-footnote">Subject to lender procedures, verification and agreed terms.</p>
          </div>
          <img className="wb-pledged-photo" src="/images/wb-pledged.webp" alt="Pledged gold options explained to a customer with a gold necklace on the counter" loading="lazy" />
        </div>
      </section>

      {/* 7 — evaluation */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <p className="wb-lotus-rule wb-lotus-center" aria-hidden="true"><LotusIcon /></p>
          <h2 className="dl-h2 dl-center wb-h2">How We Evaluate Your Jewellery</h2>
          <p className="wb-eval-sub">A clear evaluation process, so you can make an informed selling decision.</p>
          <div className="wb-steps-line" aria-hidden="true">
            {EVAL_STEPS.map((_, i) => <span key={i} className="wb-step-num">{i + 1}</span>)}
          </div>
          <div className="wb-eval-grid">
            {EVAL_STEPS.map(([title, sub, img, alt]) => (
              <div key={title} className="wb-eval-card">
                <img src={img} alt={alt} loading="lazy" />
                <h3>{title}</h3>
                <p>{sub}</p>
              </div>
            ))}
          </div>
          <p className="dl-center wb-eval-cta">
            <a className="wb-btn-pill" href="/process">Learn More About Our Evaluation Process <span aria-hidden="true">→</span></a>
          </p>
        </div>
      </section>

      {/* 8 — why sell */}
      <section className="dl-section wb-why">
        <div className="dl-container wb-why-grid">
          <div className="wb-why-copy">
            <h2 className="dl-h2 wb-h2-light">Why Sell Your Valuables to <span className="dl-gold">Bharat Gold Buyer?</span></h2>
            <p>
              A transparent buying experience for gold, silver and diamond jewellery at our
              South Extension branch.
            </p>
            <a className="dl-btn-gold" href="/about">Learn More About Us <span aria-hidden="true">→</span></a>
            <img className="wb-why-photo" src="/images/wb-why.webp" alt="Gold bangle and diamond ring on maroon velvet" loading="lazy" />
          </div>
          <div className="wb-why-cards">
            {WHY_CARDS.map(([title, sub, Icon]) => (
              <div key={title} className="wb-why-card">
                <span className="wb-why-icon"><Icon /></span>
                <h3>{title}</h3>
                <p>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — FAQ */}
      <section className="dl-section dl-cream">
        <div className="dl-container wb-faq-grid">
          <div className="wb-faq-side">
            <h2 className="dl-h2 wb-h2">Frequently Asked Questions</h2>
            <p>
              Have questions about the items we buy? Find answers before visiting our South
              Extension branch.
            </p>
            <a className="wb-btn-pill" href="/faq">View All FAQs <span aria-hidden="true">→</span></a>
            <img className="wb-faq-photo" src="/images/wb-faq.webp" alt="Gold bangle, silver bowl and diamond ring" loading="lazy" />
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 10 — final CTA + form */}
      <section className="dl-section dl-cream wb-final-sec">
        <div className="dl-container wb-final-grid">
          <div className="wb-final-copy">
            <h2 className="dl-h2 wb-h2 wb-final-title">Not Sure What Your Jewellery Is Worth?</h2>
            <p>
              Tell us what you would like to sell. Our team will help you understand the evaluation
              process and arrange a visit to our South Extension branch.
            </p>
            <ul className="wb-checks wb-checks-dark">
              <li><CheckIcon /> Free Gold Valuation</li>
              <li><CheckIcon /> Transparent Evaluation</li>
              <li><CheckIcon /> No Obligation to Sell</li>
            </ul>
            <div className="dl-actions">
              <a className="wb-btn-maroon" href={`tel:${PHONE}`}>Call {PHONE_D}</a>
              <a className="wb-btn-wa-outline" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </div>
            <p className="wb-final-line"><PinIcon size={20} /> South Extension Part I, New Delhi</p>
            <p className="wb-final-line"><ClockIcon /> Open All 7 Days · 10 AM – 8 PM</p>
            <img className="wb-final-photo" src="/images/wb-final.webp" alt="Gold necklace and diamond ring" loading="lazy" />
          </div>
          <CallbackForm />
        </div>
      </section>
    </div>
  );
}
