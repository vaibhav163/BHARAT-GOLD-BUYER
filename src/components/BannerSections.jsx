import React, { useState } from "react";
import { WA, PHONE, PHONE_D } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// Unified gold line icons (stroke=currentColor) — replaces mixed emoji (preview 2026-12-18)
const ICON_PATHS = {
  shield: "M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z M9 12l2 2 4-4",
  scale: "M12 4v16 M6 20h12 M12 7H5m7 0h7 M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z",
  bolt: "M13 2L4 14h6l-1 8 9-12h-6l1-8z",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4 M8 15h3",
  gem: "M6 3h12l3 5-9 13L3 8l3-5z M3 8h18 M12 21L8.5 8 12 3l3.5 5L12 21",
  chart: "M4 20V6 M4 20h16 M7 15l4-5 3 3 5-7 M15 6h4v4",
  target: "M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M12 12h.01",
  users: "M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3 2.8-4.5 5.5-4.5S12.7 17 13.5 20 M16 4.6a3.5 3.5 0 0 1 0 6.8 M17.5 15.7c2 .4 3.5 1.8 4 4.3",
  tag: "M3 3h8l10 10-8 8L3 11V3z M7.5 7.5h.01",
};
export function GoldIcon({ name }) {
  return (
    <svg className="gold-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

// Homepage top banner (user-supplied image) with a REAL working quote form
// overlaid exactly over the form baked into the image, plus real links over
// the baked buttons. Mobile uses a cropped banner (heading + jewellery,
// no baked form) with the working form stacked below it.
export function QuoteFormCard({ idSuffix = "" }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => f.item.value, setStatus);
  return (
    <div className="banner-quote-card">
      <h2>Get a Free Quote</h2>
      <form onSubmit={onSubmit} id={`banner-quote-form${idSuffix}`}>
        <label>Full Name
          <input type="text" name="name" placeholder="Enter your full name" autoComplete="name" required />
        </label>
        <label>Mobile Number
          <input type="tel" name="phone" placeholder="Enter your mobile number" autoComplete="tel-national"
            inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
        </label>
        <label>Select Service
          <select name="item" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Gold Jewellery</option>
            <option>Silver Items</option>
            <option>Diamond Jewellery</option>
            <option>Gold / Silver Coins</option>
            <option>Pledged Gold Release</option>
            <option>Other</option>
          </select>
        </label>
        <button type="submit">Get Free Quote</button>
        <p className="banner-quote-note">
          <EnquiryStatus status={status} defaultText="No spam — we'll only call about your enquiry." />
        </p>
      </form>
    </div>
  );
}

// Homepage hero — REAL coded design matching user banner (2026-12-17):
// photo crop only (no baked text), real heading/buttons/form/feature strip.
export function HomeBanner() {
  return (
    <section className="coded-hero" id="hero">
      <div className="coded-hero-main">
        <img className="coded-hero-photo" src="/images/coded-hero-jewellery.webp" width="475" height="812"
          fetchpriority="high" alt="Gold necklace, bangles, silver items and diamond jewellery on maroon velvet" />
        <div className="coded-hero-shade" aria-hidden="true"></div>
        <div className="coded-wrap coded-hero-grid">
          <div className="coded-hero-copy">
            <h1>Cash Against <em>Gold, Silver &amp; Diamonds</em> in Delhi</h1>
            <p>Sell your old jewellery, unwanted ornaments and precious metals with professional purity testing, transparent valuation and instant payment options.</p>
            <div className="coded-hero-actions">
              <a className="coded-btn" href="#enquire">Get Free Valuation</a>
              <a className="coded-btn coded-hero-wa" href={WA} target="_blank" rel="noreferrer">WhatsApp Us</a>
            </div>
            <p className="coded-hero-call">Call Now: <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
          </div>
          <div className="coded-hero-form"><QuoteFormCard /></div>
        </div>
      </div>
      <div className="coded-hero-strip">
        <div className="coded-wrap coded-hero-strip-grid">
          <div><GoldIcon name="shield" />Free Purity Testing</div>
          <div><GoldIcon name="scale" />Transparent Valuation</div>
          <div><GoldIcon name="bolt" />Instant Payment Options</div>
          <div><GoldIcon name="calendar" />Open All 7 Days</div>
        </div>
      </div>
    </section>
  );
}

// Real working calculator overlaid on the baked calculator card (desktop),
// stacked below the cropped image on mobile.
// Estimated value = weight (g) x (karat/24) x 24K rate per gram.
export function BannerCalculator() {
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
  return (
    <div className="banner-calc-card">
      <h3>Gold Value Calculator</h3>
      <p className="banner-calc-sub">Estimate your gold's metal value</p>
      <form onSubmit={calculate}>
        <label>Net Gold Weight (grams)
          <input type="number" name="weight" min="0" step="0.01" inputMode="decimal" placeholder="Enter weight"
            value={weight} onChange={(e) => setWeight(e.target.value)} required />
        </label>
        <label>Gold Purity
          <select name="karat" value={karat} onChange={(e) => setKarat(e.target.value)} required>
            <option value="" disabled>Select karat</option>
            <option value="24">24K</option>
            <option value="22">22K</option>
            <option value="20">20K</option>
            <option value="18">18K</option>
            <option value="14">14K</option>
          </select>
        </label>
        <label>24K Gold Rate (₹/gram)
          <input type="number" name="rate" min="0" step="0.01" inputMode="decimal" placeholder="Enter rate"
            value={rate} onChange={(e) => setRate(e.target.value)} required />
        </label>
        <button type="submit">Calculate Estimated Value</button>
      </form>
      <div className="banner-calc-result" aria-live="polite">
        <span>Estimated Gold Value</span>
        <strong>{result === null ? "—" : "₹" + Math.round(result).toLocaleString("en-IN")}</strong>
      </div>
      <p className="banner-calc-note">Indicative estimate only. Final offer depends on professional testing and valuation.</p>
    </div>
  );
}

// Five REAL coded sections (HTML/CSS, photos only cropped from user designs,
// all text/buttons real) on Cash Against Gold page. Preview 2026-12-17.
const GOLD_TYPES = [
  ["coded-card1", "Old gold jewellery set with necklace and rings", "Old Gold Jewellery", "Necklaces, bangles, rings and chains you no longer wear."],
  ["coded-card2", "Broken gold chain and earring", "Broken & Damaged Gold", "Damaged ornaments can still retain their gold value."],
  ["coded-card3", "Gold coins and gold bars", "Gold Coins & Bars", "Investment gold evaluated for its weight and purity."],
  ["coded-card4", "Inherited antique gold bangles in a box", "Inherited & Antique Gold", "Traditional family jewellery, evaluated with care."],
  ["coded-card5", "Non-hallmarked gold bangle and ring with magnifier", "Non-Hallmarked Gold", "Old gold can be tested even without a hallmark."],
  ["coded-card6", "Gold jewellery without a bill", "Gold Without a Bill", "Evaluation subject to identity and ownership verification."],
];
const STEPS = [
  ["01", "coded-step1", "Customer visiting Bharat Gold Buyer branch", "Visit Our Branch", "Bring your old gold jewellery and valid identification to our South Extension branch."],
  ["02", "coded-step2", "Gold testing and valuation on a certified scale", "Testing & Valuation", "We assess purity and net weight, then explain the offer based on prevailing market rates."],
  ["03", "coded-step3", "Customer receiving payment after selling gold", "Receive Your Payment", "Accept the offer, complete the required verification and receive your payment."],
];

export function CashGoldSections() {
  return (
    <div className="coded-sections">
      <section className="coded-sec coded-cream">
        <div className="coded-wrap coded-split">
          <figure className="coded-photo"><img src="/images/coded-s1.webp" width="650" height="730" loading="lazy" alt="Gold expert examining a gold bangle with a loupe" /></figure>
          <div className="coded-copy">
            <h2>Turn Your <em>Old Gold</em> into Money with Confidence</h2>
            <p>Have gold jewellery you no longer wear? At Bharat Gold Buyer, we help you understand the actual value of your old, unused or broken gold before you decide to sell.</p>
            <p>Visit our South Extension branch for professional purity testing and a transparent valuation based on tested purity, net gold weight and prevailing market rates. Accept the offer only if you are satisfied.</p>
            <ul className="coded-checks"><li>Free Valuation</li><li>No Obligation to Sell</li></ul>
            <div className="coded-actions"><a className="coded-btn" href="/contact">Get Free Gold Valuation</a><a className="coded-link" href="/process">Learn How It Works</a></div>
          </div>
        </div>
      </section>

      <section className="coded-sec coded-cream coded-types">
        <div className="coded-wrap">
          <h2 className="coded-center">What Types of <em>Gold</em> Do We Buy?</h2>
          <p className="coded-sub coded-center">From old family jewellery to broken ornaments and investment gold, we evaluate your items based on their actual gold content.</p>
          <div className="coded-grid3">
            {GOLD_TYPES.map(([img, alt, title, text]) => (
              <article className="coded-card" key={title}>
                <img src={`/images/${img}.webp`} width="490" height="210" loading="lazy" alt={alt} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="coded-sec coded-maroon">
        <div className="coded-wrap coded-split coded-value">
          <div className="coded-copy coded-light">
            <h2>How Do We Determine the <em>Value of Your Gold?</em></h2>
            <p>Your gold is valued according to its actual purity, net weight and the prevailing market rate. We explain the calculation before you decide to sell.</p>
            <div className="coded-points">
              <div><GoldIcon name="gem" /><div><h3>Gold Purity</h3><p>Professional testing establishes the gold content.</p></div></div>
              <div><GoldIcon name="scale" /><div><h3>Net Gold Weight</h3><p>Stones and other non-gold components are considered separately.</p></div></div>
              <div><GoldIcon name="chart" /><div><h3>Current Gold Rate</h3><p>Valuation reflects the applicable market rate.</p></div></div>
            </div>
          </div>
          <BannerCalculator />
        </div>
      </section>

      <section className="coded-sec coded-cream">
        <div className="coded-wrap coded-split">
          <div className="coded-copy">
            <h2>Advanced <em>Gold Purity Testing</em> with German Karat Meter</h2>
            <p>Understanding the purity of your jewellery is an important part of getting its correct valuation. At Bharat Gold Buyer, we use a professional Karat Meter to assess the gold content of your ornaments.</p>
            <p>You can observe the testing process and understand the results before accepting an offer. We evaluate old, broken and non-hallmarked gold jewellery with no obligation to sell.</p>
            <ul className="coded-iconlist">
              <li><GoldIcon name="target" />Professional Purity Testing</li>
              <li><GoldIcon name="users" />Evaluation in Your Presence</li>
              <li><GoldIcon name="tag" />Free Gold Valuation</li>
            </ul>
            <div className="coded-actions"><a className="coded-btn" href="/contact">Get Your Gold Tested</a><a className="coded-link" href="/gold-purity-testing">Learn About Gold Purity Testing</a></div>
          </div>
          <figure className="coded-photo"><img src="/images/coded-s4.webp" width="764" height="754" loading="lazy" alt="Gold purity testing with a Karat Meter machine" /><figcaption>Illustrative testing equipment</figcaption></figure>
        </div>
      </section>

      <section className="coded-sec coded-cream coded-steps-sec">
        <div className="coded-wrap">
          <h2 className="coded-center">Sell Your Gold in <em>3 Simple Steps</em></h2>
          <p className="coded-sub coded-center">From your first visit to receiving payment, we keep every step clear and convenient.</p>
          <div className="coded-grid3 coded-steps">
            {STEPS.map(([num, img, alt, title, text]) => (
              <article className="coded-step" key={num}>
                <div className="coded-step-num">{num}</div>
                <img src={`/images/${img}.webp`} width="500" height="332" loading="lazy" alt={alt} />
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <div className="coded-actions coded-center-actions">
            <a className="coded-btn" href="/contact">Get Free Gold Valuation</a>
            <a className="coded-btn coded-btn-wa" href={WA} target="_blank" rel="noreferrer">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
