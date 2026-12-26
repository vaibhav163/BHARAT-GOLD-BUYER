import React, { useState } from "react";
import { WA, PHONE, PHONE_D } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /sell-diamonds recreated from the owner's 10 design-reference images
// (2026-12-26): REAL coded sections — real text/cards/buttons/forms/accordion,
// photos only cropped photo areas from the references (no baked-in text).
// Forms submit through the existing enquiry path (Bharat's own EmailJS).
// DIAMOND_FAQS is exported so routes.jsx FAQ schema matches the visible
// accordion exactly.
export const DIAMOND_FAQS = [
  [
    "Can I sell diamonds without a certificate?",
    "Yes. Bring your jewellery for an in-person assessment. A purchase is subject to evaluation and verification.",
  ],
  [
    "How is the resale value of my diamond calculated?",
    "We consider the diamond's cut, colour, clarity and carat weight, along with current market demand. A grading report, if available, helps confirm the stone's details, and any gold or metal setting is valued separately. The final valuation is confirmed after physical inspection, and any applicable deductions are explained before you accept an offer.",
  ],
  [
    "Do you buy loose diamonds and solitaires?",
    "Loose diamonds and solitaire rings can be brought in for a free evaluation. Please call us before visiting to confirm eligibility for your stone, as any purchase is subject to evaluation and verification.",
  ],
  [
    "Is the gold in my diamond jewellery valued separately?",
    "Yes. The diamond is valued on stone quality, weight and market demand, while the gold setting is valued on tested gold purity, net metal weight and the applicable buying rate. Separate valuation does not necessarily require removing the stone.",
  ],
  [
    "Can I sell small diamonds or old diamond ornaments?",
    "You are welcome to bring small diamonds and old diamond ornaments for a free assessment. Their value depends on the quality and weight of the stones and current market demand, and any purchase is subject to evaluation and verification. There is no obligation to sell.",
  ],
  [
    "Do you buy natural diamonds as well as lab-grown diamonds?",
    "Natural diamonds, certified or uncertified, can be brought in for a free evaluation. For lab-grown diamonds, please call us before visiting to confirm eligibility, as acceptance depends on the stone and is subject to evaluation and verification.",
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
const ClockIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />
  </svg>
);
const LockIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#c98a12" />
    <path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="#fff6e8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 3h10l4 6-9 12L3 9l4-6z" /><path d="M3 9h18M12 21 8.5 9 12 3l3.5 6L12 21" />
  </svg>
);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20V10m6 10V4m6 16v-8m4 8H2" /><path d="m3 7 6-4 5 3 6-4" />
  </svg>
);
const CertIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="15" height="13" rx="2" /><path d="M7 9h7M7 13h5" />
    <circle cx="17.5" cy="16.5" r="3" /><path d="m16 19-1 3 2.5-1.4L20 22l-1-3" />
  </svg>
);

// Scroll to the final callback form and focus its name field
// (same pattern as pgShared scrollToForm).
function scrollToCallback(e) {
  e.preventDefault();
  const el = document.getElementById("dm-callback");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  const input = document.getElementById("dm-callback-name");
  if (input) setTimeout(() => input.focus({ preventScroll: true }), 550);
}

const TYPES = [
  ["/images/dm-type-loose.webp", "Loose Diamonds", "Individual polished stones.", "Loose polished diamonds on maroon velvet"],
  ["/images/dm-type-solitaire.webp", "Solitaire Rings", "Single-stone diamond rings.", "Solitaire diamond ring"],
  ["/images/dm-type-necklace.webp", "Diamond Necklaces", "Pendants and necklace sets.", "Diamond necklace on a display bust"],
  ["/images/dm-type-earrings.webp", "Diamond Earrings", "Studs, drops and hoops.", "Pair of diamond stud earrings"],
  ["/images/dm-type-bracelet.webp", "Diamond Bracelets", "Tennis bracelets and bangles.", "Diamond tennis bracelet on navy velvet"],
  ["/images/dm-type-set.webp", "Diamond Jewellery Sets", "Old and unwanted diamond sets.", "Diamond necklace and earring jewellery set"],
];

const FOUR_CS = [
  ["/images/dm-4c-cut.webp", "Cut", "How well the diamond's proportions and facets reflect light.", "Two round brilliant-cut diamonds showing light reflection"],
  ["/images/dm-4c-colour.webp", "Colour", "The degree of colourlessness in a diamond.", "Three diamonds from colourless to warm-toned"],
  ["/images/dm-4c-clarity.webp", "Clarity", "The presence of internal inclusions and surface blemishes.", "Diamond viewed through a jeweller's loupe"],
  ["/images/dm-4c-carat.webp", "Carat", "The actual weight of the diamond.", "Three diamonds of increasing carat size"],
];

const STEPS = [
  ["01", "/images/dm-step-visit.webp", "Visit Our Branch", "Bring your diamond jewellery, valid ID and any grading report you have.", "Customer showing diamond jewellery at the branch counter"],
  ["02", "/images/dm-step-evaluate.webp", "Get Your Diamond Evaluated", "Understand the stone assessment, metal value and proposed offer.", "Evaluator examining a diamond ring with a loupe"],
  ["03", "/images/dm-step-payment.webp", "Accept & Receive Payment", "If you accept the offer, complete verification and choose an available payment option.", "Customer receiving payment after accepting the offer"],
];

export default function SellDiamondsPage() {
  const [heroStatus, setHeroStatus] = useState(null);
  const [cbStatus, setCbStatus] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const onHeroSubmit = makeSubmitHandler(
    (form) => `${form.item.value} (Cash for Diamonds page)`,
    setHeroStatus
  );
  const onCallbackSubmit = makeSubmitHandler(
    (form) => `${form.item.value} (Cash for Diamonds page)`,
    setCbStatus
  );

  return (
    <div className="dl-page dm-page">
      {/* 1 — Hero */}
      <section className="dm-hero">
        <img
          className="dm-hero-photo"
          src="/images/dm-hero.webp"
          alt="Diamond necklace, solitaire ring and earrings on maroon velvet"
          fetchpriority="high"
        />
        <div className="dm-hero-shade" aria-hidden="true" />
        <div className="dl-container dm-hero-inner">
          <nav className="dl-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/what-we-buy">What We Buy</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">Cash for Diamonds</span>
          </nav>
          <div className="dm-hero-grid">
            <div className="dm-hero-copy">
              <p className="dm-eyebrow">South Extension, New Delhi</p>
              <h1 className="dm-h1">
                Cash for <span className="dl-gold-bright">Diamonds</span> in Delhi
              </h1>
              <p className="dm-hero-tag">Your Diamonds. Their True Value.</p>
              <p className="dm-hero-text">
                Sell your diamond rings, solitaires and unwanted diamond
                jewellery with free evaluation, transparent valuation and
                convenient payment options.
              </p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href="#dm-callback" onClick={scrollToCallback}>
                  Get Free Valuation
                </a>
                <a className="dl-btn-wa" href={WA} target="_blank" rel="noreferrer">
                  <WaIcon /> WhatsApp Us
                </a>
              </div>
              <p className="dl-call">
                <PhoneIcon />
                <a href={`tel:${PHONE}`}>Call {PHONE_D}</a>
              </p>
            </div>
            <div className="dm-quote-card">
              <h2>Get a Free Quote</h2>
              <p className="dm-quote-sub">
                Tell us what you're selling — we'll call you back to discuss
                its value.
              </p>
              <form onSubmit={onHeroSubmit}>
                <label className="dm-field">
                  <span className="dm-sr">Full Name</span>
                  <input name="name" type="text" placeholder="Your Full Name" required autoComplete="name" />
                </label>
                <label className="dm-field">
                  <span className="dm-sr">Mobile Number</span>
                  <input name="phone" type="tel" placeholder="Mobile Number" required pattern="[0-9]{10}" maxLength="10" inputMode="numeric" autoComplete="tel" />
                </label>
                <label className="dm-field">
                  <span className="dm-sr">What do you want to sell?</span>
                  <select name="item" defaultValue="" required>
                    <option value="" disabled>What do you want to sell?</option>
                    <option>Diamond Ring</option>
                    <option>Solitaire</option>
                    <option>Diamond Necklace</option>
                    <option>Diamond Earrings</option>
                    <option>Diamond Bracelet</option>
                    <option>Diamond Jewellery Set</option>
                    <option>Loose Diamond</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="dm-consent">
                  <input type="checkbox" required />
                  <span>I agree to be contacted about my enquiry.</span>
                </label>
                <button type="submit" className="dl-btn-gold dm-form-btn">Get Free Quote</button>
                <p className="dm-form-note">
                  <LockIcon /> No spam — we'll only call about your enquiry.
                </p>
                <p className="dm-form-status" aria-live="polite">
                  <EnquiryStatus status={heroStatus} defaultText="" />
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Turn Your Unused Diamonds into Money */}
      <section className="dl-section dl-cream">
        <div className="dl-container dm-split">
          <img
            className="dm-split-photo"
            src="/images/dm-unused.webp"
            alt="Diamond rings, studs, pendant and tennis bracelet in a navy jewellery box"
            loading="lazy"
          />
          <div className="dm-split-copy">
            <h2 className="dl-h2">Turn Your Unused Diamonds into Money</h2>
            <p>
              Have a diamond ring you no longer wear or jewellery that has
              been sitting in your locker for years? At Bharat Gold Buyer, we
              evaluate your diamonds and explain their resale value before
              you decide to sell.
            </p>
            <p>
              Our South Extension branch welcomes customers looking to sell
              diamond jewellery in Delhi, including solitaires, rings and
              diamond sets. We consider the quality of the stones and the
              value of the metal setting separately.
            </p>
            <ul className="dm-checks">
              <li><CheckIcon /> Free Diamond Evaluation</li>
              <li><CheckIcon /> Certified &amp; Uncertified Diamonds Welcome</li>
            </ul>
            <div className="dl-actions">
              <a className="dl-btn-gold" href="#dm-callback" onClick={scrollToCallback}>
                Get Free Diamond Valuation
              </a>
              <a className="dm-under-link" href="#dm-4cs">
                Learn About Diamond Valuation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — What Types of Diamonds Do We Buy? */}
      <section className="dl-section dm-types-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">What Types of Diamonds Do We Buy?</h2>
          <p className="dm-sub dl-center">
            From loose stones to complete jewellery sets, bring your diamonds
            for a professional evaluation.
          </p>
          <div className="dm-types-grid">
            {TYPES.map(([src, title, sub, alt]) => (
              <a
                key={title}
                className="dm-type-card"
                href="#dm-callback"
                onClick={scrollToCallback}
                aria-label={`${title} — request a free diamond valuation`}
              >
                <img src={src} alt={alt} loading="lazy" />
                <span className="dm-type-body">
                  <span className="dm-type-title">{title}</span>
                  <span className="dm-type-sub">{sub}</span>
                </span>
              </a>
            ))}
          </div>
          <p className="dl-center dm-cta-row">
            <a className="dl-btn-gold" href="#dm-callback" onClick={scrollToCallback}>
              Get Free Diamond Valuation
            </a>
          </p>
        </div>
      </section>

      {/* 4 — Understand the 4Cs */}
      <section className="dl-section dm-4cs" id="dm-4cs">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center dm-4cs-h2">
            Understand the 4Cs of Diamond Valuation
          </h2>
          <p className="dm-sub dl-center dm-sub-light">
            Four key characteristics help determine the value of your diamond.
          </p>
          <div className="dm-4cs-grid">
            {FOUR_CS.map(([src, title, desc, alt]) => (
              <div key={title} className="dm-4c-col">
                <h3>{title}</h3>
                <img src={src} alt={alt} loading="lazy" />
                <p>{desc}</p>
              </div>
            ))}
          </div>
          <p className="dm-4cs-foot">
            Our team considers these factors alongside current market demand
            when assessing resale value.
          </p>
        </div>
      </section>

      {/* 5 — How Much Is Your Diamond Worth? */}
      <section className="dl-section dl-cream">
        <div className="dl-container dm-split dm-split-rev">
          <div className="dm-split-copy">
            <h2 className="dl-h2">How Much Is Your Diamond Worth?</h2>
            <p>
              The resale value of your diamond depends on more than its
              original purchase price. Our team evaluates the stone and
              explains the factors that influence your offer.
            </p>
            <div className="dm-factor">
              <span className="dm-factor-icon"><DiamondIcon /></span>
              <div>
                <h3>Diamond Quality &amp; Carat Weight</h3>
                <p>The characteristics of the stone influence its resale value.</p>
              </div>
            </div>
            <div className="dm-factor">
              <span className="dm-factor-icon"><ChartIcon /></span>
              <div>
                <h3>Current Market Demand</h3>
                <p>Demand for similar diamonds affects the buying offer.</p>
              </div>
            </div>
            <div className="dm-factor">
              <span className="dm-factor-icon"><CertIcon /></span>
              <div>
                <h3>Original Grading Report</h3>
                <p>A certificate, if available, helps confirm the stone's details.</p>
              </div>
            </div>
            <p className="dm-cta-row">
              <a className="dl-btn-gold" href="#dm-callback" onClick={scrollToCallback}>
                Get Your Diamond Valued
              </a>
            </p>
          </div>
          <figure className="dm-worth-fig">
            <img
              src="/images/dm-worth.webp"
              alt="Evaluator examining a loose diamond held in tweezers"
              loading="lazy"
            />
            <figcaption>Final valuation is confirmed after physical inspection.</figcaption>
          </figure>
        </div>
      </section>

      {/* 6 — Certified or Uncertified? */}
      <section className="dl-section dm-cert-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Certified or Uncertified? We Evaluate Both.</h2>
          <p className="dm-divider" aria-hidden="true"><DiamondIcon /></p>
          <div className="dm-cert-grid">
            <article className="dm-cert-card">
              <img
                src="/images/dm-certified.webp"
                alt="Loose diamond beside its grading report"
                loading="lazy"
              />
              <div className="dm-cert-body">
                <h3>Certified Diamonds</h3>
                <p>
                  Bring your diamond's grading report, if available. It helps
                  us review the stone's documented characteristics during
                  evaluation.
                </p>
              </div>
            </article>
            <article className="dm-cert-card">
              <img
                src="/images/dm-uncertified.webp"
                alt="Loose diamond and solitaire ring beside a jeweller's loupe on navy velvet"
                loading="lazy"
              />
              <div className="dm-cert-body">
                <h3>Uncertified Diamonds</h3>
                <p>
                  Don't have the original report? You can still bring your
                  diamond for an in-person assessment. We explain the
                  findings before making an offer.
                </p>
              </div>
            </article>
          </div>
          <p className="dm-italic-line">
            A missing certificate does not prevent an evaluation.
          </p>
          <p className="dl-center dm-cta-row">
            <a className="dl-btn-gold" href="#dm-callback" onClick={scrollToCallback}>
              Request Free Diamond Evaluation
            </a>
          </p>
        </div>
      </section>

      {/* 7 — Diamond and Gold Setting, Valued Separately */}
      <section className="dl-section dm-sep">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center dm-sep-h2">
            Your Diamond and Gold Setting, Valued Separately
          </h2>
          <p className="dm-sub dl-center dm-sub-light">
            We explain the value of the stone and the precious metal setting
            before you decide to sell.
          </p>
          <div className="dm-sep-row">
            <figure className="dm-sep-fig">
              <img
                src="/images/dm-sep-diamond.webp"
                alt="Loose round diamond held in tweezers over maroon velvet"
                loading="lazy"
              />
              <figcaption>
                <strong>Diamond Value</strong>
                <span>Based on stone quality, weight and market demand.</span>
              </figcaption>
            </figure>
            <span className="dm-sep-sign" aria-hidden="true">+</span>
            <figure className="dm-sep-fig">
              <img
                src="/images/dm-sep-gold.webp"
                alt="Empty gold ring setting on a small dish"
                loading="lazy"
              />
              <figcaption>
                <strong>Gold Setting Value</strong>
                <span>
                  Based on tested gold purity, net metal weight and
                  applicable buying rate.
                </span>
              </figcaption>
            </figure>
            <span className="dm-sep-sign" aria-hidden="true">=</span>
            <div className="dm-offer-card">
              <h3>Your Purchase Offer</h3>
              <p>
                Both components are considered, with any applicable
                deductions explained before you accept.
              </p>
              <a className="dl-btn-gold dm-form-btn" href="#dm-callback" onClick={scrollToCallback}>
                Get Free Valuation
              </a>
            </div>
          </div>
          <p className="dm-italic-line dm-italic-light">
            Separate valuation does not necessarily require removing the stone.
          </p>
        </div>
      </section>

      {/* 8 — 3 Simple Steps */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Sell Your Diamonds in 3 Simple Steps</h2>
          <p className="dm-sub dl-center">
            A straightforward process, from evaluation to payment.
          </p>
          <div className="dm-steps-grid">
            {STEPS.map(([num, src, title, desc, alt]) => (
              <article key={num} className="dm-step-card">
                <div className="dm-step-photo">
                  <img src={src} alt={alt} loading="lazy" />
                  <span className="dm-step-num" aria-hidden="true">{num}</span>
                </div>
                <div className="dm-step-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="dl-actions dm-steps-actions">
            <a className="dl-btn-gold" href="#dm-callback" onClick={scrollToCallback}>
              Get Free Diamond Valuation
            </a>
            <a className="dm-btn-outline" href={WA} target="_blank" rel="noreferrer">
              <WaIcon /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* 9 — Trusted + FAQ */}
      <section className="dl-section dm-trusted-sec">
        <div className="dl-container dm-trusted-grid">
          <div className="dm-trusted-copy">
            <h2 className="dl-h2">Trusted Diamond Buying Services in Delhi</h2>
            <p>
              If you are looking for a <strong>diamond buyer in Delhi</strong>,
              Bharat Gold Buyer welcomes you to our{" "}
              <strong>South Extension branch</strong>. Whether you want to
              sell an old engagement ring, a solitaire or an unused diamond
              necklace, our team explains the evaluation before you make a
              decision.
            </p>
            <p>
              Customers from Lajpat Nagar, Greater Kailash, Defence Colony
              and across South Delhi can visit us for a{" "}
              <strong>free assessment</strong> and a clearly explained
              purchase offer.
            </p>
            <h3 className="dm-related-h">Explore Related Services</h3>
            <p className="dm-related-links">
              <a href="/gold-purity-testing">Gold Purity Testing</a>
              <a href="/sell-gold">Cash Against Gold</a>
              <a href="/gold-valuation">Gold Valuation</a>
            </p>
          </div>
          <div className="dm-faq-wrap">
            <h2 className="dl-h2">Frequently Asked Questions</h2>
            <div className="dl-faq-list">
              {DIAMOND_FAQS.map(([q, a], i) => (
                <div key={q} className={`dl-faq-item${openFaq === i ? " open" : ""}`}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={openFaq === i}
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    >
                      {q}
                      <span className="dl-faq-sign" aria-hidden="true">
                        {openFaq === i ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  <div className="dl-faq-answer" hidden={openFaq !== i}>
                    <p>{a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 — Ready to Sell / callback */}
      <section className="dm-final" id="dm-callback">
        <div className="dl-container dm-final-grid">
          <div className="dm-final-copy">
            <h2 className="dm-final-h2">
              Ready to Sell Your <em>Diamonds?</em>
            </h2>
            <p className="dm-final-text">
              Visit Bharat Gold Buyer for a free diamond evaluation and a
              clearly explained offer. There is no obligation to sell.
            </p>
            <div className="dl-actions">
              <a className="dm-btn-call" href={`tel:${PHONE}`}>
                <PhoneIcon /> Call {PHONE_D}
              </a>
              <a className="dm-btn-call" href={WA} target="_blank" rel="noreferrer">
                <WaIcon /> WhatsApp Us
              </a>
            </div>
            <p className="dm-final-meta">
              <span><PinIcon size={18} /> South Extension Part I, New Delhi</span>
              <span className="dm-meta-sep" aria-hidden="true">|</span>
              <span><ClockIcon size={18} /> Open daily · 10 AM – 8 PM</span>
            </p>
            <img
              className="dm-final-photo"
              src="/images/dm-final.webp"
              alt="Diamond necklace and solitaire ring on navy velvet"
              loading="lazy"
            />
          </div>
          <div className="dm-callback-card">
            <h2>Request a Free Callback</h2>
            <p className="dm-callback-sub">
              Our team will contact you about your enquiry.
            </p>
            <form onSubmit={onCallbackSubmit}>
              <label className="dm-field dm-field-dark">
                Full Name
                <input id="dm-callback-name" name="name" type="text" placeholder="Enter your full name" required autoComplete="name" />
              </label>
              <label className="dm-field dm-field-dark">
                Mobile Number
                <input name="phone" type="tel" placeholder="Enter your mobile number" required pattern="[0-9]{10}" maxLength="10" inputMode="numeric" autoComplete="tel" />
              </label>
              <label className="dm-field dm-field-dark">
                Select Service
                <select name="item" defaultValue="Cash for Diamonds" required>
                  <option>Cash for Diamonds</option>
                  <option>Cash Against Gold</option>
                  <option>Cash for Silver</option>
                  <option>Sell Gold &amp; Silver Coins</option>
                  <option>Release Pledged Gold</option>
                </select>
              </label>
              <label className="dm-consent dm-consent-dark">
                <input type="checkbox" required />
                <span>I agree to be contacted about my enquiry.</span>
              </label>
              <button type="submit" className="dl-btn-gold dm-form-btn">Request a Callback</button>
              <p className="dm-no-obligation">No obligation to sell.</p>
              <p className="dm-form-status dm-form-status-dark" aria-live="polite">
                <EnquiryStatus status={cbStatus} defaultText="" />
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
