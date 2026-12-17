import React, { useState } from "react";
import { WA } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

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

export function HomeBanner() {
  return (
    <section className="home-banner" id="hero">
      <h1 className="sr-only">Cash Against Gold, Silver &amp; Diamonds in Delhi — Bharat Gold Buyer, South Extension</h1>
      <div className="home-banner-media">
        <picture>
          <source media="(max-width: 860px)" srcSet="/images/home-banner-mobile.webp" />
          <img src="/images/home-banner.webp" width="1600" height="900" fetchpriority="high"
            alt="Cash Against Gold, Silver and Diamonds in Delhi — sell your old jewellery, unwanted ornaments and precious metals with professional purity testing, transparent valuation and instant payment options. Free purity testing, transparent valuation, instant payment options, open all 7 days. Call +91 9990780499." />
        </picture>
        <a className="banner-hotlink banner-hotlink-valuation" href="#enquire" aria-label="Get Free Valuation"></a>
        <a className="banner-hotlink banner-hotlink-whatsapp" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp Us"></a>
        <div className="home-banner-form-desktop">
          <QuoteFormCard idSuffix="-desktop" />
        </div>
      </div>
      <div className="home-banner-form-mobile">
        <QuoteFormCard idSuffix="-mobile" />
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

// Five user-supplied section images on the Cash Against Gold page (/sell-gold),
// in order, below the top banner. Preview approved by user 2026-12-17.
export function CashGoldSections() {
  return (
    <>
      <section className="cash-section" aria-label="Turn your old gold into money with confidence">
        <div className="cash-section-media">
          <picture>
            <source media="(max-width: 860px)" srcSet="/images/cash-old-gold-confidence-mobile.webp" />
            <img src="/images/cash-old-gold-confidence.webp" width="1600" height="900" loading="lazy"
              alt="Turn Your Old Gold into Money with Confidence. Have gold jewellery you no longer wear? At Bharat Gold Buyer, we help you understand the actual value of your old, unused or broken gold before you decide to sell. Visit our South Extension branch for professional purity testing and a transparent valuation based on tested purity, net gold weight and prevailing market rates. Accept the offer only if you are satisfied. Free valuation, no obligation to sell." />
          </picture>
          <a className="banner-hotlink cash-hotlink-valuation" href="/contact" aria-label="Get Free Gold Valuation"></a>
          <a className="banner-hotlink cash-hotlink-process" href="/process" aria-label="Learn How It Works"></a>
        </div>
      </section>

      <section className="cash-section" aria-label="What types of gold do we buy">
        <div className="cash-section-media">
          <picture>
            <source media="(max-width: 860px)" srcSet="/images/cash-types-of-gold-mobile.webp" />
            <img src="/images/cash-types-of-gold.webp" width="1600" height="900" loading="lazy"
              alt="What Types of Gold Do We Buy? From old family jewellery to broken ornaments and investment gold, we evaluate your items based on their actual gold content. Old Gold Jewellery — necklaces, bangles, rings and chains you no longer wear. Broken and Damaged Gold — damaged ornaments can still retain their gold value. Gold Coins and Bars — investment gold evaluated for its weight and purity. Inherited and Antique Gold — traditional family jewellery, evaluated with care. Non-Hallmarked Gold — old gold can be tested even without a hallmark. Gold Without a Bill — evaluation subject to identity and ownership verification." />
          </picture>
        </div>
      </section>

      <section className="cash-section" aria-label="How do we determine the value of your gold">
        <div className="cash-section-media">
          <picture>
            <source media="(max-width: 860px)" srcSet="/images/cash-how-value-determined-mobile.webp" />
            <img src="/images/cash-how-value-determined.webp" width="1600" height="900" loading="lazy"
              alt="How Do We Determine the Value of Your Gold? Your gold is valued according to its actual purity, net weight and the prevailing market rate. We explain the calculation before you decide to sell. Gold Purity — professional testing establishes the gold content. Net Gold Weight — stones and other non-gold components are considered separately. Current Gold Rate — valuation reflects the applicable market rate." />
          </picture>
          <div className="cash-calc-desktop">
            <BannerCalculator />
          </div>
        </div>
        <div className="cash-calc-mobile">
          <BannerCalculator />
        </div>
      </section>

      <section className="cash-section" aria-label="Advanced gold purity testing with German Karat Meter">
        <div className="cash-section-media">
          <picture>
            <source media="(max-width: 860px)" srcSet="/images/cash-purity-testing-karat-meter-mobile.webp" />
            <img src="/images/cash-purity-testing-karat-meter.webp" width="1600" height="900" loading="lazy"
              alt="Advanced Gold Purity Testing with German Karat Meter. Understanding the purity of your jewellery is an important part of getting its correct valuation. At Bharat Gold Buyer, we use a professional Karat Meter to assess the gold content of your ornaments. You can observe the testing process and understand the results before accepting an offer. We evaluate old, broken and non-hallmarked gold jewellery with no obligation to sell. Professional purity testing, evaluation in your presence, free gold valuation. Illustrative testing equipment." />
          </picture>
          <a className="banner-hotlink cash-hotlink-tested" href="/contact" aria-label="Get Your Gold Tested"></a>
          <a className="banner-hotlink cash-hotlink-learn-testing" href="/gold-purity-testing" aria-label="Learn About Gold Purity Testing"></a>
        </div>
      </section>

      <section className="cash-section" aria-label="Sell your gold in 3 simple steps">
        <div className="cash-section-media">
          <picture>
            <source media="(max-width: 860px)" srcSet="/images/cash-sell-gold-3-steps-mobile.webp" />
            <img src="/images/cash-sell-gold-3-steps.webp" width="1600" height="900" loading="lazy"
              alt="Sell Your Gold in 3 Simple Steps. From your first visit to receiving payment, we keep every step clear and convenient. Step 1: Visit Our Branch — bring your old gold jewellery and valid identification to our South Extension branch. Step 2: Testing and Valuation — we assess purity and net weight, then explain the offer based on prevailing market rates. Step 3: Receive Your Payment — accept the offer, complete the required verification and receive your payment." />
          </picture>
          <a className="banner-hotlink cash-hotlink-steps-valuation" href="/contact" aria-label="Get Free Gold Valuation"></a>
          <a className="banner-hotlink cash-hotlink-steps-whatsapp" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp Us"></a>
        </div>
      </section>
    </>
  );
}
