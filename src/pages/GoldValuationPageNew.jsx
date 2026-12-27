import React, { useState } from "react";
import { WA, PHONE, PHONE_D, STREET, CITY, PIN, HOURS_D, MAPS_URL } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /gold-valuation recreated from the owner's 11 design-reference images:
// REAL coded sections — real text/cards/buttons/forms/calculator/accordion,
// photos only cropped photo areas from the references (no baked-in text;
// KARAT METER / Cube / XMasteR machine branding in photos is original).
// Both forms submit through the existing enquiry path (Bharat's own EmailJS).
// VALUATION_FAQS is exported so routes.jsx FAQ schema matches the visible
// accordion exactly. Calculator/example rates are illustrative only.
export const VALUATION_FAQS = [
  [
    "Can I get my gold valued without selling it?",
    "Yes. At our South Extension branch, gold valuation is free and there is no obligation to sell.",
  ],
  [
    "Do I need a purchase bill for gold valuation?",
    "No, a purchase bill is not required to get your jewellery valued. Bring your items to our South Extension branch and we will assess them based on tested purity and net weight. If you later decide to sell, purchase is subject to identity and ownership verification.",
  ],
  [
    "Can you value jewellery without a hallmark?",
    "Yes. A hallmark is only an indication of purity; our non-destructive Karat Meter testing helps determine the actual gold content of your jewellery, and the valuation is based on the tested purity and net weight.",
  ],
  [
    "Is the online gold valuation calculator accurate?",
    "The calculator gives an illustrative estimate based on the weight, purity and reference rate you enter. It is not a live quote or a purchase offer — the final value depends on physical testing, the applicable buying rate and any deductions at our South Extension branch.",
  ],
  [
    "Are making charges included in the resale value?",
    "Resale valuation is based on the gold content of your jewellery — its net weight, tested purity and the applicable buying rate. Making charges paid at the time of purchase are generally not added back in a resale valuation, and our team explains the calculation before you decide.",
  ],
  [
    "How is stone-studded jewellery valued?",
    "The gold and the stones are assessed separately. We consider the net gold-bearing weight and separate non-gold components where applicable, and diamonds and their metal settings are evaluated separately before we explain your valuation.",
  ],
  [
    "How long does a gold valuation take?",
    "It depends on the number of items you bring and the testing each piece needs. Visit our South Extension branch during opening hours — no appointment is needed — and our team will evaluate your jewellery in your presence.",
  ],
];

const PinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
);
const PhoneIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 1 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" /></svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="#25D366" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z" /></svg>
);
const ClockIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
);
const TrainIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3" /><path d="M5 10h14M8.5 20l2-4M15.5 20l-2-4" /><circle cx="9" cy="13.2" r=".6" fill="currentColor" /><circle cx="15" cy="13.2" r=".6" fill="currentColor" /></svg>
);
const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 3h10l4 6-9 12L3 9l4-6zM3 9h18M7 3l5 6 5-6M12 9v12" /></svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5V20M6.5 20h11M12 6.5H4.8m7.2 0h7.2M4.8 6.5 2.3 12.4a3.4 3.4 0 0 0 5 0L4.8 6.5zm14.4 0-2.5 5.9a3.4 3.4 0 0 0 5 0L19.2 6.5z" /></svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8" /></svg>
);
const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3.2" /><path d="M3.5 20c.6-3.2 2.8-5 5.5-5 1.2 0 2.3.4 3.2 1M13 15.5c1.5-1.6 3.4-2.4 5.5-2.4 1 0 2 .2 2.9.6-.5 2.8-2.7 4.8-5.7 4.8-1.6 0-3-.6-4.1-1.6" /><circle cx="17.4" cy="16.2" r="1.1" /></svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
);
const DocIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2.8h8L19 8v13.2H6zM14 2.8V8h5M9 12h6M9 15.5h6" /><circle cx="17.6" cy="17.6" r="3.6" fill="#fdf6e9" /><path d="m16.1 17.7 1.1 1.1 2-2.2" /></svg>
);
const CardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.8" y="5" width="18.4" height="13.5" rx="2.2" /><path d="M2.8 9.5h18.4M6 14.5h4" /></svg>
);
const MicroscopeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10 3 4.5 4.5M8.5 4.5l5 5-2.5 2.5-5-5zM11 12l-3.5 3.5M4 21h16M7 21c0-3 2-5 5-5h3M14.5 16.5h4" /></svg>
);

function focusCallback(e) {
  e.preventDefault();
  const form = document.getElementById("gv-callback");
  const input = document.getElementById("gv-callback-name");
  if (!form || !input) return;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus({ preventScroll: true }), 500);
}

const WaBtn = ({ className = "dl-btn-wa", label = "WhatsApp Us" }) => (
  <a className={className} href={WA} target="_blank" rel="noreferrer"><WaIcon /> {label}</a>
);
const FreeValBtn = ({ label = "Get Free Valuation", className = "dl-btn-gold" }) => (
  <a className={className} href="#gv-callback" onClick={focusCallback}>{label}</a>
);

function QuoteForm({ id, nameId, title, sub, note, selectLabel, selectName, options, defaultValue, getItem, sideBySide }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(getItem, setStatus);
  const nameField = (
    <label className="gv-field">Full Name
      <input id={nameId} type="text" name="name" placeholder="Enter your full name" autoComplete="name" required />
    </label>
  );
  const phoneField = (
    <label className="gv-field">Mobile Number
      <input type="tel" name="phone" placeholder="Enter 10-digit mobile number" autoComplete="tel-national"
        inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
    </label>
  );
  return (
    <form className="gv-form-card" id={id} onSubmit={onSubmit}>
      <h2 className="gv-form-title">{title}</h2>
      <p className="gv-form-sub">{sub}</p>
      {sideBySide ? <div className="gv-form-row">{nameField}{phoneField}</div> : <>{nameField}{phoneField}</>}
      <label className="gv-field">{selectLabel}
        <select name={selectName} defaultValue={defaultValue}>
          {options.map(([value, label]) => (
            <option key={label} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label className="gv-consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted about my enquiry.</span>
      </label>
      <button type="submit" className="dl-btn-gold gv-form-btn">Request a Callback</button>
      <p className="gv-form-note">
        <EnquiryStatus status={status} defaultText={note} />
      </p>
    </form>
  );
}

const INCLUDE = [
  { img: "/images/gv-include-purity.webp", alt: "Cube Karat Meter purity testing machine with monitor", title: "Gold Purity Testing", sub: "Non-destructive Karat Meter testing helps determine the gold content of your jewellery.", link: ["Explore Purity Testing →", "/gold-purity-testing"] },
  { img: "/images/gv-include-weight.webp", alt: "Gold bangles on a digital weighing scale", title: "Accurate Weight Measurement", sub: "We consider the net gold-bearing weight and separate non-gold components where applicable." },
  { img: "/images/gv-include-rate.webp", alt: "Gold coins in a tray beside a laptop", title: "Current Gold Buying Rate", sub: "We explain the applicable buying rate used to calculate your jewellery's value.", link: ["Gold Rate Today →", "/gold-rate-today"] },
  { img: "/images/gv-include-transparent.webp", alt: "Bharat Gold Buyer team member explaining a valuation to a customer", title: "Transparent Valuation", sub: "Understand the calculation and any applicable deductions before accepting an offer." },
];

const ITEMS = [
  { img: "/images/gv-item-old.webp", alt: "Old gold bangles, rings and chain", title: "Old Gold Jewellery", sub: "Know the value of your unused gold ornaments.", link: ["Sell Old Gold →", "/sell-old-gold"] },
  { img: "/images/gv-item-inherited.webp", alt: "Inherited antique gold necklace and bangles on maroon velvet", title: "Inherited & Antique Gold", sub: "Understand the value of family jewellery.", link: ["Cash Against Gold →", "/sell-gold"] },
  { img: "/images/gv-item-broken.webp", alt: "Broken gold chain and earring on a plate", title: "Broken Gold Jewellery", sub: "Damaged jewellery can still retain gold value.", link: ["Sell Broken Gold →", "/sell-broken-gold"] },
  { img: "/images/gv-item-silver.webp", alt: "Silver bowl, glass, anklets and coins", title: "Silver Jewellery & Articles", sub: "Get silver ornaments and utensils evaluated.", link: ["Cash for Silver →", "/sell-silver"] },
  { img: "/images/gv-item-diamond.webp", alt: "Diamond ring, earrings and pendant", title: "Diamond Jewellery", sub: "Diamonds and their metal settings assessed separately.", link: ["Cash for Diamonds →", "/sell-diamonds"] },
  { img: "/images/gv-item-coins.webp", alt: "Gold coins and gold bars", title: "Gold Coins & Bars", sub: "Valuation based on tested purity and weight.", link: ["Sell Gold Coins →", "/sell-coins"] },
];

const STEPS = [
  { img: "/images/gv-step1.webp", alt: "Customer handing a tray of gold jewellery at the branch counter", title: "Visit Our Branch", sub: "Bring your jewellery to our South Extension branch. No appointment needed." },
  { img: "/images/gv-step2.webp", alt: "Gold purity testing on the Cube Karat Meter machine", title: "Purity Testing & Weighing", sub: "Watch non-destructive purity testing and accurate weight measurement." },
  { img: "/images/gv-step3.webp", alt: "Team member explaining the valuation calculation to a customer", title: "Understand Your Valuation", sub: "We explain the applicable rate, purity, weight and any deductions." },
  { img: "/images/gv-step4.webp", alt: "Customer deciding at her convenience with her jewellery tray", title: "Decide at Your Convenience", sub: "Accept the offer and complete verification, or take your jewellery back." },
];

const FEATURES = [
  { Icon: ScaleIcon, title: "Free Gold Valuation", sub: "Understand the value of your jewellery without an evaluation fee." },
  { Icon: MicroscopeIcon, title: "Non-Destructive Testing", sub: "Gold purity is assessed using our Cube Karat Meter." },
  { Icon: DocIcon, title: "Clear Price Breakdown", sub: "Know the rate, tested purity and weight used in the calculation." },
  { Icon: HandshakeIcon, title: "No Obligation to Sell", sub: "You decide whether or not to accept the offer." },
  { Icon: CardIcon, title: "Convenient Payment Options", sub: "If you accept, payment follows the required verification." },
  { Icon: PinIcon, title: "Accessible South Delhi Branch", sub: "Visit our single branch in South Extension Part I." },
];

const AREAS = [
  ["Delhi", "/gold-buyer-in-delhi"],
  ["South Delhi", "/sell-gold-in-south-delhi"],
  ["South Extension", "/gold-buyer-in-south-extension"],
  ["Lajpat Nagar", "/gold-buyer-in-lajpat-nagar"],
  ["Defence Colony", "/gold-buyer-in-defence-colony"],
  ["Greater Kailash", "/gold-buyer-in-greater-kailash"],
];

function Calculator() {
  const [weight, setWeight] = useState("10");
  const [purity, setPurity] = useState("22");
  const [rate, setRate] = useState("10000");
  const [result, setResult] = useState({ value: 10 * (22 / 24) * 10000, weight: 10, purity: 22 });
  const [error, setError] = useState("");

  function calculate() {
    const w = parseFloat(String(weight).replace(/,/g, ""));
    const r = parseFloat(String(rate).replace(/,/g, ""));
    const p = parseFloat(purity);
    if (!Number.isFinite(w) || w <= 0) {
      setError("Please enter a valid net gold weight in grams (more than 0).");
      return;
    }
    if (!Number.isFinite(r) || r <= 0) {
      setError("Please enter a valid 24K reference rate in ₹ per gram (more than 0).");
      return;
    }
    if (!Number.isFinite(p) || p <= 0) {
      setError("Please select the gold purity.");
      return;
    }
    setError("");
    setResult({ value: w * (p / 24) * r, weight: w, purity: p });
  }

  const formatted = result.value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="gv-calc-box">
      <div className="gv-calc-inputs">
        <label className="gv-field">Net Gold Weight (grams)
          <input type="text" inputMode="decimal" value={weight}
            onChange={(e) => { setWeight(e.target.value); setError(""); }} aria-label="Net gold weight in grams" />
        </label>
        <label className="gv-field">Gold Purity
          <select value={purity} onChange={(e) => { setPurity(e.target.value); setError(""); }} aria-label="Gold purity">
            {[24, 23, 22, 20, 18, 14].map((k) => (
              <option key={k} value={k}>{k} Karat ({k}K)</option>
            ))}
          </select>
        </label>
        <label className="gv-field">24K Reference Rate (₹/gram)
          <input type="text" inputMode="decimal" value={rate}
            onChange={(e) => { setRate(e.target.value); setError(""); }} aria-label="24K reference rate in rupees per gram" />
        </label>
        <p className="gv-calc-rate-link"><a href="/gold-rate-today">Check Gold Rate Today →</a></p>
        {error && <p className="gv-calc-error" role="alert">{error}</p>}
        <button type="button" className="dl-btn-gold gv-calc-btn" onClick={calculate}>Calculate Gold Value</button>
      </div>
      <div className="gv-calc-result">
        <img className="gv-calc-photo" src="/images/gv-calc-bangles.webp" width="297" height="316" loading="lazy"
          alt="Gold bangles and ring on maroon velvet" />
        <div className="gv-calc-result-copy">
          <h3>Estimated Gold Value</h3>
          <p className="gv-calc-value">₹{formatted}</p>
          <p className="gv-calc-illus">Illustrative estimate</p>
          <p className="gv-calc-meta">Net weight: {result.weight} g</p>
          <p className="gv-calc-meta">Selected purity: {result.purity}K</p>
          <p className="gv-calc-visit">
            Want an accurate purchase offer? Visit our South Extension branch for free physical testing.
          </p>
          <div className="dl-actions">
            <FreeValBtn />
            <WaBtn />
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="dl-faq-list gv-faq-list">
      {VALUATION_FAQS.map(([q, a], i) => (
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
      <p className="gv-faq-all"><a href="/faq">View All FAQs →</a></p>
    </div>
  );
}

export default function GoldValuationPageNew() {
  return (
    <div className="dl-page gv-page">
      {/* 1. HERO */}
      <section className="gv-hero">
        <img className="gv-hero-bg" src="/images/gv-hero.webp" width="584" height="594"
          alt="Cube Karat Meter purity testing machine with a tray of gold jewellery and a weighing scale"
          fetchpriority="high" />
        <div className="gv-hero-shade" aria-hidden="true"></div>
        <div className="dl-container gv-hero-inner">
          <nav className="dl-breadcrumb gv-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">Gold Valuation</span>
          </nav>
          <div className="gv-hero-grid">
            <div className="gv-hero-copy">
              <p className="gv-eyebrow"><PinIcon size={19} /> South Extension, New Delhi</p>
              <h1 className="gv-hero-title">Gold Valuation in <span>Delhi</span></h1>
              <p className="gv-hero-sub">Know the True Value of Your Gold</p>
              <p className="gv-hero-text">
                Get a free jewellery valuation with professional purity testing, accurate weighing
                and transparent pricing. Know what your gold is worth before you decide to sell.
              </p>
              <div className="dl-actions">
                <FreeValBtn />
                <WaBtn />
              </div>
              <p className="dl-call"><PhoneIcon /> Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
            </div>
            <QuoteForm
              id="gv-hero-form"
              title="Get a Free Quote"
              sub="Tell us what you want to get valued."
              note="We'll contact you about your enquiry."
              selectLabel="Select Service"
              selectName="service"
              defaultValue="Gold Valuation"
              options={[
                ["Gold Valuation", "Gold Valuation"],
                ["Cash Against Gold", "Cash Against Gold"],
                ["Gold Purity Testing", "Gold Purity Testing"],
                ["Cash for Silver", "Cash for Silver"],
                ["Cash for Diamonds", "Cash for Diamonds"],
                ["Sell Gold Coins", "Sell Gold Coins"],
                ["Release Pledged Gold", "Release Pledged Gold"],
              ]}
              getItem={(form) => form.service.value}
            />
          </div>
          <div className="gv-trust-row">
            <span><DiamondIcon /> Free Purity Testing</span>
            <span><ScaleIcon /> Transparent Valuation</span>
            <span><HandshakeIcon /> No Obligation to Sell</span>
          </div>
        </div>
      </section>

      {/* 2. KNOW THE TRUE VALUE */}
      <section className="dl-section dl-cream">
        <div className="dl-container gv-split">
          <img className="gv-split-photo" src="/images/gv-know.webp" width="704" height="618" loading="lazy"
            alt="Team member explaining a gold bangle to a customer, Karat Meter machine behind" />
          <div className="gv-split-copy">
            <h2 className="dl-h2">Know the True Value of Your Gold</h2>
            <span className="gv-rule" aria-hidden="true"></span>
            <p>
              Whether you have inherited jewellery, old ornaments or gold coins, knowing their
              current value can help you make an informed decision. At Bharat Gold Buyer, we
              provide <strong>free gold valuation in Delhi</strong> at our South Extension branch.
            </p>
            <p>
              Our team explains the <strong>tested purity, net weight and applicable buying
              rate</strong> before you decide what to do with your jewellery. You can get your
              items evaluated even if you are not ready to sell.
            </p>
            <div className="gv-icon-row">
              <span><HandshakeIcon /> No Obligation to Sell</span>
              <span><EyeIcon /> Valuation in Your Presence</span>
            </div>
            <div className="dl-actions gv-split-actions">
              <FreeValBtn label="Book a Free Valuation" />
              <a className="gv-text-link" href="/gold-purity-testing">Explore Gold Purity Testing →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT IS INCLUDED */}
      <section className="dl-section gv-sec-alt">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">What Does Our Free Gold Valuation Include?</h2>
          <span className="gv-rule gv-rule-center" aria-hidden="true"></span>
          <p className="gv-subtext dl-center">
            Understand every part of your jewellery's valuation before making a decision.
          </p>
          <div className="gv-include-grid">
            {INCLUDE.map((c) => (
              <article key={c.title} className="gv-card">
                <img src={c.img} alt={c.alt} width="350" height="190" loading="lazy" />
                <div className="gv-card-body">
                  <h3>{c.title}</h3>
                  <p>{c.sub}</p>
                  {c.link && <a className="gv-card-link" href={c.link[1]}>{c.link[0]}</a>}
                </div>
              </article>
            ))}
          </div>
          <div className="gv-band">
            <p>Free valuation. Clear calculations. No pressure to sell.</p>
            <FreeValBtn />
          </div>
        </div>
      </section>

      {/* 4. WHAT CAN YOU GET VALUED */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center gv-ruled-title"><span>What Jewellery Can You Get Valued?</span></h2>
          <p className="gv-subtext dl-center">
            From everyday ornaments to inherited valuables, bring your items for a professional
            evaluation at our South Extension branch.
          </p>
          <div className="gv-items-grid">
            {ITEMS.map((c) => (
              <article key={c.title} className="gv-item-card">
                <img src={c.img} alt={c.alt} width="262" height="250" loading="lazy" />
                <div className="gv-item-body">
                  <h3>{c.title}</h3>
                  <p>{c.sub}</p>
                  <a className="gv-card-link" href={c.link[1]}>{c.link[0]}</a>
                </div>
              </article>
            ))}
          </div>
          <p className="gv-explore-all">
            <a href="/what-we-buy">Explore Everything We Buy →</a>
          </p>
        </div>
      </section>

      {/* 5. HOW VALUE IS CALCULATED */}
      <section className="dl-section gv-formula-sec">
        <div className="dl-container">
          <div className="gv-formula-panel">
            <h2 className="dl-h2 dl-h2-light dl-center">How Is Your Gold Value Calculated?</h2>
            <span className="gv-rule gv-rule-center" aria-hidden="true"></span>
            <p className="gv-formula-sub">
              Your jewellery's intrinsic gold value depends on its net weight, tested purity and
              the applicable 24K reference rate.
            </p>
            <div className="gv-formula-row">
              <div className="gv-formula-item">
                <img src="/images/gv-formula-scale.webp" width="264" height="180" loading="lazy"
                  alt="Gold bangle on a digital weighing scale" />
                <h3>Net Gold Weight (g)</h3>
                <p>Exclude non-gold components.</p>
              </div>
              <span className="gv-op" aria-hidden="true">×</span>
              <div className="gv-formula-item">
                <img src="/images/gv-formula-machine.webp" width="314" height="190" loading="lazy"
                  alt="Cube Karat Meter purity testing machine" />
                <h3>Tested Purity</h3>
                <p>Karat ÷ 24 (or purity fraction).</p>
              </div>
              <span className="gv-op" aria-hidden="true">×</span>
              <div className="gv-formula-item">
                <img src="/images/gv-formula-bars.webp" width="280" height="180" loading="lazy"
                  alt="Gold bar and gold coins" />
                <h3>24K Reference Rate</h3>
                <p>Applicable rate per gram.</p>
              </div>
              <span className="gv-op" aria-hidden="true">=</span>
              <div className="gv-formula-result">
                <p>Indicative<br />Gold Value</p>
              </div>
            </div>
            <div className="gv-example-grid">
              <div className="gv-example">
                <h3>Example Calculation</h3>
                <span className="gv-rule" aria-hidden="true"></span>
                <p>Net weight: 10 g • Purity: 22K • Illustrative 24K rate: ₹10,000/g</p>
                <p className="gv-example-math">10 × (22 ÷ 24) × ₹10,000 = ₹91,666.67</p>
              </div>
              <div className="gv-example gv-example-right">
                <h3>Understand Your Final Offer</h3>
                <span className="gv-rule" aria-hidden="true"></span>
                <p>
                  The example is for illustration, not today's gold rate. Final purchase offer
                  depends on physical testing, the applicable buying rate and any deductions.
                </p>
                <a className="gv-gold-link" href="/gold-rate-today">Check Gold Rate Today →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALCULATOR */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Gold Valuation Calculator</h2>
          <p className="gv-subtext dl-center">
            Estimate the value of your gold using its weight, purity and reference rate.
          </p>
          <Calculator />
          <p className="gv-calc-footnote">
            Example rate only, not a live quote. Final value depends on physical testing,
            applicable buying rate and deductions.
          </p>
        </div>
      </section>

      {/* 7. PROCESS */}
      <section className="dl-section gv-sec-alt">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">How Our Gold Valuation Process Works</h2>
          <span className="gv-rule gv-rule-center" aria-hidden="true"></span>
          <p className="gv-subtext dl-center">
            A straightforward evaluation, with the freedom to decide whether or not to sell.
          </p>
          <div className="gv-steps">
            {STEPS.map((s, i) => (
              <article key={s.title} className="gv-step">
                <div className="gv-step-photo">
                  <img src={s.img} alt={s.alt} width="338" height="270" loading="lazy" />
                  <span className="gv-step-num" aria-hidden="true">0{i + 1}</span>
                </div>
                <div className="gv-step-body">
                  <h3>{s.title}</h3>
                  <p>{s.sub}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="gv-steps-footer">
            <p className="gv-italic">Free evaluation, even if you choose not to sell.</p>
            <FreeValBtn label="Book a Free Valuation" />
            <a className="gv-text-link" href="/sell-gold">Cash Against Gold →</a>
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE */}
      <section className="gv-why">
        <div className="gv-why-panel">
          <div className="gv-why-copy">
            <h2 className="dl-h2 dl-h2-light">Why Choose Bharat Gold Buyer for <span className="gv-gold-text">Gold Valuation?</span></h2>
            <span className="gv-rule" aria-hidden="true"></span>
            <p>
              When choosing a gold valuer in Delhi, look for professional testing, a clearly
              explained calculation and freedom to decide. Our South Extension team focuses on
              all three.
            </p>
          </div>
          <img className="gv-why-photo" src="/images/gv-why.webp" width="646" height="323" loading="lazy"
            alt="Gold necklace, earrings and bangles on a tray beside a weighing scale" />
        </div>
        <div className="gv-why-features">
          <div className="gv-features-grid">
            {FEATURES.map(({ Icon, title, sub }) => (
              <div key={title} className="gv-feature">
                <span className="gv-feature-icon"><Icon /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="gv-why-footer">
            <a className="gv-text-link" href="/why-choose-us">Why Choose Us →</a>
            <FreeValBtn />
          </div>
        </div>
      </section>

      {/* 9. SOUTH DELHI / BRANCH */}
      <section className="dl-section dl-cream">
        <div className="dl-container gv-local-grid">
          <div className="gv-local-copy">
            <h2 className="dl-h2">Free Jewellery Valuation in South Delhi</h2>
            <span className="gv-rule" aria-hidden="true"></span>
            <p>
              Looking for <strong>gold valuation near you</strong>? Bharat Gold Buyer offers{" "}
              <strong>free jewellery evaluation</strong> at its South Extension Part I branch.
              Whether you want to understand the value of inherited ornaments or check the{" "}
              <strong>resale value of unused gold</strong>, our team explains the evaluation
              before you decide to sell.
            </p>
            <p>
              Our branch is accessible to customers from Lajpat Nagar, Defence Colony, Greater
              Kailash, Hauz Khas, Saket and other parts of Delhi. Visit us for professional
              purity testing, accurate weighing and a transparent valuation experience.
            </p>
            <h3 className="gv-nearby-title"><span>Explore Nearby Locations</span></h3>
            <p className="gv-area-links">
              {AREAS.map(([label, href], i) => (
                <React.Fragment key={href}>
                  {i > 0 && <span className="gv-area-sep" aria-hidden="true">|</span>}
                  <a href={href}>{label}</a>
                </React.Fragment>
              ))}
            </p>
            <p><a className="gv-text-link" href="/our-locations">View All Areas →</a></p>
          </div>
          <div className="gv-branch-card">
            <img className="gv-skyline" src="/images/gv-skyline.webp" width="492" height="116" loading="lazy"
              alt="" aria-hidden="true" />
            <h3>Visit Our South Extension Branch</h3>
            <ul className="gv-branch-list">
              <li><PinIcon size={21} /><span>{STREET}, {CITY} – {PIN}</span></li>
              <li><ClockIcon size={21} /><span>Open All 7 Days | {HOURS_D}</span></li>
              <li><TrainIcon size={21} /><span>South Extension Metro (Pink Line)</span></li>
              <li><PhoneIcon size={19} /><span><a href={`tel:${PHONE}`}>{PHONE_D}</a></span></li>
            </ul>
            <p className="gv-branch-only">Our only branch is in South Extension Part I.</p>
            <div className="dl-actions gv-branch-actions">
              <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
              <a className="gv-btn-outline-light" href={`tel:${PHONE}`}>Call Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="dl-section gv-sec-alt">
        <div className="dl-container gv-faq-grid">
          <div className="gv-faq-side">
            <h2 className="dl-h2 dl-h2-light">Gold Valuation FAQs</h2>
            <span className="gv-rule" aria-hidden="true"></span>
            <p>Have a question before visiting? Our team can help you understand your jewellery's value.</p>
            <img className="gv-faq-photo" src="/images/gv-faq.webp" width="466" height="256" loading="lazy"
              alt="Gold bangle, jhumka earrings and necklace on maroon velvet with a loupe" />
            <WaBtn className="dl-btn-gold gv-faq-wa" label="Ask Us on WhatsApp" />
            <p className="gv-faq-call">Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="gv-final">
        <div className="dl-container gv-final-grid">
          <div className="gv-final-copy">
            <h2 className="dl-h2">Know <span className="gv-gold-dark">Your Gold's Value</span> Before You Sell</h2>
            <p>
              Not sure how much your old jewellery is worth? Request a free valuation at Bharat
              Gold Buyer, South Extension. Our team will help you understand the next steps
              without any pressure to sell.
            </p>
            <div className="gv-icon-row gv-final-icons">
              <span><SearchIcon /> Free Evaluation</span>
              <span><HandshakeIcon /> No Obligation to Sell</span>
            </div>
            <div className="dl-actions">
              <a className="gv-btn-maroon" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
              <WaBtn className="gv-btn-wa-outline" />
            </div>
            <p className="gv-final-meta">South Extension Part I, New Delhi | Open 7 Days</p>
          </div>
          <QuoteForm
            id="gv-callback"
            nameId="gv-callback-name"
            title="Request a Free Valuation"
            sub="Leave your details and we'll get in touch."
            note="No spam. No pressure to sell."
            selectLabel="What would you like to get valued?"
            selectName="item"
            defaultValue=""
            sideBySide
            options={[
              ["", "Select item type"],
              ["Old Gold Jewellery", "Old Gold Jewellery"],
              ["Inherited & Antique Gold", "Inherited & Antique Gold"],
              ["Broken Gold Jewellery", "Broken Gold Jewellery"],
              ["Silver Jewellery & Articles", "Silver Jewellery & Articles"],
              ["Diamond Jewellery", "Diamond Jewellery"],
              ["Gold Coins & Bars", "Gold Coins & Bars"],
              ["Other", "Other"],
            ]}
            getItem={(form) => (form.item.value ? `Gold Valuation — ${form.item.value}` : "Gold Valuation")}
          />
        </div>
      </section>
    </div>
  );
}
