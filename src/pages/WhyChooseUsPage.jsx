import React, { useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL } from "../config.js";
import {
  PinIcon, PhoneIcon, WaIcon, ClockIcon, CallbackCard, scrollToForm,
} from "./pgShared.jsx";

// /why-choose-us recreated from the owner's 7 design-reference images
// (2026-12-24): REAL coded sections, photos only cropped photo areas,
// working Google-reviews carousel (same review data/links as the homepage
// ReviewsCarousel) and a working callback form via the existing enquiry
// path (Bharat's own EmailJS). No aggregateRating schema.

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Bharat+Gold+Buyer/@28.5691322,77.2257865,17z/data=!4m8!3m7!1s0x390ce35a1d470653:0x24fca5337846f7e8!8m2!3d28.5691322!4d77.2257865!9m1!1b1!16s%2Fg%2F11y020ycc7";

const REVIEWS = [
  { name: "Gautam Khatik", text: "Great services" },
  { name: "Rakshit Tokas", text: "It was great got good amount of my product" },
  { name: "Shivam Kaushik", text: "Best experience hassle free payment" },
  { name: "Ravi Sharma", text: "Gave best price of my silver jewellery very polite staff and instant payment of my silver jewellery" },
  { name: "Kushal Verma", text: "I visited bharat gold buyer recently in south extension they provide highest valution in near by area and very polite staff and they provide instant payment in 5 minuts . I really recommend every one to visit Bharat Gold Buyer" },
  { name: "Ashish Kumar", text: "Very good service and staff members behaviour is good. I am fully satisfied and they provide maximum valuation of my gold." },
];
const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const GLogo = ({ className }) => (
  <span className={className} aria-label="Google">
    <span style={{ color: "#4285F4" }}>G</span>
  </span>
);

const FlaskIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3h4M11 3v6l-5.5 9A2.4 2.4 0 0 0 7.6 21h8.8a2.4 2.4 0 0 0 2.1-3L13 9V3" /><path d="M8.5 15h7" />
  </svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" />
  </svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8" />
  </svg>
);
const CardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" />
  </svg>
);
const AtomIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" /><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
  </svg>
);
const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 4h10l3.5 5L12 20 3.5 9 7 4z" /><path d="M3.5 9h17M12 20 8.5 9l2-5m1 16 3.5-11-2-5" />
  </svg>
);
const ClipboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="4.5" width="12" height="17" rx="2" /><rect x="9.5" y="2.5" width="5" height="4" rx="1" /><path d="m9.5 14.5 2 2 3.5-4" />
  </svg>
);
const BarsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 17 9 12h6l5 5H4zM7 12l2.5-4h5L17 12M9.5 8l1.5-2.5h2L14.5 8" />
  </svg>
);
const ScratchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 18 14 5l4 3L9 20H4v-2z" /><path d="m13 7 3 2.5" />
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l7 2.5V11c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V5.5L12 3z" /><path d="m9 11.5 2.2 2.2L15.5 9.5" />
  </svg>
);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h16M7 16v-4m5 4V9m5 7v-6" /><path d="m6 9 4.5-3.5L14 8l4-3.5" />
  </svg>
);
const CoinsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <ellipse cx="9" cy="8" rx="5.5" ry="2.6" /><path d="M3.5 8v6c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6V8M14.5 13.6c1.9-.3 3.5-1.2 3.5-2.4 0-1.4-2.5-2.6-5.5-2.6M14.5 19.4c1.9-.3 3.5-1.2 3.5-2.4v-6" />
  </svg>
);
const SearchIcon2 = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6" />
  </svg>
);

function ReviewsSection() {
  const [active, setActive] = useState(1); // Rakshit Tokas centred, as in the reference
  const go = (i) => setActive(((i % REVIEWS.length) + REVIEWS.length) % REVIEWS.length);
  const shown = [active - 1, active, active + 1].map(
    (i) => REVIEWS[((i % REVIEWS.length) + REVIEWS.length) % REVIEWS.length]
  );
  return (
    <section className="dl-section" aria-label="Google reviews">
      <div className="dl-container">
        <h2 className="dl-h2 dl-center" style={{ fontSize: "clamp(34px,4vw,54px)" }}>What Our Customers Say</h2>
        <p className="dl-intro">Real experiences shared on our Google Business Profile.</p>
        <div className="pg-reviews-grid">
          <div className="pg-google-card">
            <GLogo className="pg-g-logo" />
            <h3>Google<br />Reviews</h3>
            <a className="pg-read-all" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">Read All Reviews</a>
            <a className="pg-write" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">Write a Review</a>
          </div>
          <div>
            <div className="pg-review-stage">
              <button type="button" className="pg-review-nav" aria-label="Previous review" onClick={() => go(active - 1)}>‹</button>
              <div className="pg-review-cards" style={{ margin: "0 16px" }}>
                {shown.map((r, i) => (
                  <article key={r.name} className={"pg-review-card" + (i === 1 ? " center" : "")}>
                    <div className="pg-review-head">
                      <span className="pg-review-ava">{initials(r.name)}</span>
                      <span>
                        <span className="pg-review-name">{r.name}</span><br />
                        <span className="pg-review-stars" aria-label="5 out of 5 stars">★★★★★</span>
                      </span>
                    </div>
                    <p className="pg-review-text">{r.text}</p>
                    <div className="pg-review-foot"><GLogo className="pg-g-mini" /> Google review</div>
                  </article>
                ))}
              </div>
              <button type="button" className="pg-review-nav" aria-label="Next review" onClick={() => go(active + 1)}>›</button>
            </div>
            <div className="pg-review-dots">
              {REVIEWS.map((r, i) => (
                <button key={r.name} type="button" className={"pg-review-dot" + (i === active ? " on" : "")}
                  aria-label={"Show review by " + r.name} onClick={() => go(i)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function WhyChooseUsPage() {
  return (
    <div className="pg-page">
      {/* hero */}
      <section className="pg-hero">
        <div className="dl-container">
          <p className="pg-crumb"><a href="/">Home</a> &nbsp;/&nbsp; <span>Why Choose Us</span></p>
          <div className="pg-hero-grid">
            <div>
              <h1 className="pg-h1">Why Choose<br /><span style={{ color: "#5c0a16" }}>Bharat</span> <span className="pg-gold">Gold Buyer?</span></h1>
              <p className="pg-why-sub">Your Gold. Your Trust. Your Decision.</p>
              <p className="pg-sub">
                Selling your gold should begin with confidence. At Bharat Gold Buyer, we offer{" "}
                <strong>professional purity testing, clear valuation</strong> and convenient payment
                options at our South Extension branch. We explain the process before you decide to sell.
              </p>
              <div className="dl-actions">
                <a className="pg-btn-maroon" href="#why-callback" onClick={scrollToForm("why-callback")}>Get Free Valuation</a>
                <a className="pg-btn-outline" href="/gold-purity-testing">Explore Our Testing Process</a>
              </div>
            </div>
            <img className="pg-hero-photo" src="/images/why-hero.webp"
              alt="German Karat Meter purity testing explained to a customer at Bharat Gold Buyer" />
          </div>
        </div>
        <div className="pg-trust-strip">
          <div><FlaskIcon /> Free Purity Testing</div>
          <div><ScaleIcon /> Transparent Valuation</div>
          <div><HandshakeIcon /> No Obligation to Sell</div>
          <div><CardIcon /> Convenient Payment</div>
        </div>
      </section>

      {/* karat meter vs touchstone */}
      <section className="dl-section">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">German Karat Meter vs Traditional Gold Testing</h2>
          <p className="dl-intro">Understand how different testing methods assess your jewellery.</p>
          <div className="pg-compare-grid">
            <div>
              <img className="pg-compare-photo" src="/images/why-xrf.webp"
                alt="German Karat Meter (XRF) testing a gold bangle" loading="lazy" />
              <div className="pg-compare-card">
                <div className="pg-compare-head maroon">German Karat Meter (XRF)</div>
                <div className="pg-compare-row"><AtomIcon /> Uses X-ray fluorescence to assess metal composition.</div>
                <div className="pg-compare-row"><DiamondIcon /> Normally does not require scratching the jewellery.</div>
                <div className="pg-compare-row"><ClipboardIcon /> Provides a numerical estimate of surface purity.</div>
              </div>
            </div>
            <div>
              <img className="pg-compare-photo" src="/images/why-touchstone.webp"
                alt="Traditional touchstone test rubbing a gold ring on a stone" loading="lazy" />
              <div className="pg-compare-card">
                <div className="pg-compare-head gold">Traditional Touchstone Test</div>
                <div className="pg-compare-row"><BarsIcon /> Compares a gold streak with reference samples.</div>
                <div className="pg-compare-row"><ScratchIcon /> Requires rubbing a small amount of metal onto a stone.</div>
                <div className="pg-compare-row"><ScaleIcon /> Results depend on technique and sample.</div>
              </div>
            </div>
          </div>
          <p className="pg-compare-note">
            Both methods have limitations. At Bharat Gold Buyer, we explain the testing results
            before making an offer.
          </p>
          <div style={{ textAlign: "center" }}>
            <a className="dl-btn-gold" href="/gold-purity-testing">Explore Gold Purity Testing →</a>
          </div>
        </div>
      </section>

      {/* every gram matters */}
      <section className="pg-gram">
        <img className="pg-gram-photo" src="/images/why-weighing.webp"
          alt="Gold bangles and chain weighed on a counter scale" loading="lazy" />
        <div className="pg-gram-shade" />
        <div className="dl-container pg-gram-inner">
          <div className="pg-gram-copy">
            <h2 className="dl-h2 dl-h2-light" style={{ fontSize: "clamp(34px,4vw,52px)" }}>
              Every Gram Matters.<br /><span className="dl-gold-bright">Every Karat Counts.</span>
            </h2>
            <p>
              Your gold deserves a clearly explained valuation. At Bharat Gold Buyer, we assess
              the purity and net weight of your jewellery and apply the relevant buying rate.
              You can review the offer before making your decision.
            </p>
            <div className="pg-gram-formula">
              <div><ShieldIcon /> Tested Purity</div>
              <span className="pg-plus">+</span>
              <div><ScaleIcon /> Net Gold Weight</div>
              <span className="pg-plus">+</span>
              <div><CoinsIcon /> Applicable Buying Rate</div>
            </div>
            <div className="dl-actions">
              <a className="dl-btn-gold" href="#why-callback" onClick={scrollToForm("why-callback")}>Get Free Gold Valuation</a>
              <a className="dl-inline-link-light" href="/gold-rate-today" style={{ fontSize: 16.5 }}>Check Gold Rate Today</a>
            </div>
          </div>
        </div>
      </section>
      <div className="dl-container">
        <div className="pg-deductions">
          <span>Any applicable deductions are explained before you accept the final offer.</span>
        </div>
      </div>

      {/* your jewellery, your decision */}
      <section className="dl-section" style={{ paddingTop: 24 }}>
        <div className="dl-container pg-hero-grid">
          <img className="pg-hero-photo" src="/images/why-decision.webp"
            alt="Customer discussing her gold jewellery valuation at the branch" loading="lazy" />
          <div>
            <h2 className="dl-h2">Your Jewellery. Your Decision.</h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#453322", margin: "0 0 10px" }}>
              Selling gold is a personal decision. Visit Bharat Gold Buyer for a free evaluation,
              understand the offered amount and take your time to decide. If you are not
              satisfied, you can take your jewellery back without any obligation to sell.
            </p>
            <div className="pg-decision-rows">
              <div className="pg-decision-row">
                <SearchIcon2 />
                <div><h3>Free Evaluation</h3><p>Know the value before you sell.</p></div>
              </div>
              <div className="pg-decision-row">
                <HandshakeIcon />
                <div><h3>No Obligation to Sell</h3><p>Accept the offer only if you are comfortable.</p></div>
              </div>
              <div className="pg-decision-row">
                <CardIcon />
                <div><h3>Payment at Your Convenience</h3><p>Choose an available payment option after verification.</p></div>
              </div>
            </div>
            <div className="dl-actions">
              <a className="dl-btn-gold" href="#why-callback" onClick={scrollToForm("why-callback")}>Request a Callback</a>
              <a className="pg-btn-outline" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection />

      {/* trusted gold buyer in delhi */}
      <section className="dl-section" style={{ paddingTop: 8 }}>
        <div className="dl-container pg-hero-grid" style={{ alignItems: "start" }}>
          <div>
            <h2 className="dl-h2">Your Trusted Gold Buyer in Delhi</h2>
            <div className="dl-split-copy">
              <p>
                When selling valuable jewellery, choosing a <strong>trusted gold buyer</strong> who
                explains the entire process matters. At Bharat Gold Buyer, we help you understand
                the purity, weight and value of your gold before you decide to sell.
              </p>
              <p>
                Our South Extension branch welcomes customers looking to{" "}
                <strong>sell old gold jewellery</strong>, broken ornaments, inherited jewellery,
                gold coins, silver and diamonds. We provide <strong>free evaluation</strong> and
                explain the purchase offer, including applicable deductions.
              </p>
              <p>
                Whether you live in South Delhi or another part of Delhi NCR, visit our branch for
                professional gold evaluation and convenient payment options.
              </p>
            </div>
            <h3 className="dl-h2" style={{ fontSize: 28, marginTop: 34 }}>Explore Our Services</h3>
            <div className="pg-explore-links">
              <a href="/sell-gold">Cash Against Gold</a>
              <a href="/sell-old-gold">Sell Old Gold</a>
              <a href="/gold-purity-testing">Gold Purity Testing</a>
              <a href="/sell-gold-in-south-delhi">Gold Buyer in South Delhi</a>
            </div>
          </div>
          <div className="pg-trusted-side">
            <img className="pg-trusted-photo" src="/images/why-trusted.webp"
              alt="Gold bangles and chain evaluated at Bharat Gold Buyer, Delhi" loading="lazy" />
            <div className="pg-branch-mini">
              <h3><PinIcon size={24} /> Visit Our South Extension Branch</h3>
              <p>1515, Upper Ground Floor, Wazir Nagar,<br />
                South Extension Part I, Kotla Mubarakpur,<br />
                New Delhi – 110003</p>
              <p>Open daily · 10 AM – 8 PM</p>
              <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
      </section>

      {/* final callback */}
      <section className="pg-final">
        <img className="pg-final-photo" src="/images/why-final.webp"
          alt="Gold necklace and bangles on maroon velvet" loading="lazy" />
        <div className="pg-final-shade" />
        <div className="dl-container pg-final-grid">
          <div className="pg-final-copy">
            <h2 className="dl-h2 dl-h2-light" style={{ fontSize: "clamp(34px,4vw,54px)" }}>
              Experience the Bharat<br /><span className="dl-gold-bright">Gold Buyer Difference</span>
            </h2>
            <p>
              Know the value of your gold before you sell. Visit our South Extension branch for a
              free evaluation, transparent valuation and no obligation to sell.
            </p>
            <div className="dl-actions">
              <a className="dl-btn-outline-light" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
              <a className="dl-btn-outline-light" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </div>
            <div className="pg-final-line">
              <div><PinIcon size={20} /> South Extension Part I, New Delhi</div>
              <div><ClockIcon size={20} /> Open daily · 10 AM – 8 PM</div>
            </div>
          </div>
          <CallbackCard
            id="why-callback"
            title="Request a Free Callback"
            sub="Share your details and our team will get in touch about your enquiry."
            note="No obligation to sell."
          />
        </div>
      </section>
    </div>
  );
}
