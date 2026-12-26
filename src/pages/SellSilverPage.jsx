import React, { useState } from "react";
import { WA, PHONE, PHONE_D } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /sell-silver recreated from the owner's 9 design-reference images
// (2026-12-26): REAL coded sections — real text/cards/buttons/forms/accordion,
// photos only cropped photo areas from the references (no baked-in text).
// Both forms submit through the existing enquiry path (Bharat's own EmailJS).
// SILVER_FAQS is exported so routes.jsx FAQ schema matches the visible
// accordion exactly.
export const SILVER_FAQS = [
  [
    "Can I sell silver without the original purchase bill?",
    "You can bring your silver for evaluation even if the original invoice is unavailable. Purchase is subject to identity and ownership verification.",
  ],
  [
    "Do you buy blackened or tarnished silver items?",
    "Yes, blackened or tarnished silver can be brought in for evaluation — surface tarnish does not remove the silver content. The offer is based on the tested purity and net weight of each item, and purchase is subject to identity and ownership verification.",
  ],
  [
    "Can I sell silver that has no purity stamp?",
    "Yes. A purity stamp is only an indication; professional testing at our South Extension branch helps confirm the actual silver content, and the offer is based on the tested purity and net weight.",
  ],
  [
    "Is there a minimum quantity of silver I can sell?",
    "Eligibility depends on the item and its assessment, so please call us on +91 9990780499 before visiting to confirm whether your quantity of silver can be accepted.",
  ],
  [
    "Do you buy silver-plated utensils?",
    "Silver-plated utensils are not solid silver, so they are not valued as solid silver. Please call us on +91 9990780499 to confirm eligibility before visiting — if an item is only plated, it may not be purchased as silver.",
  ],
  [
    "Can I get a silver price estimate over the phone?",
    "Yes, we can give an indicative estimate over the phone based on the approximate weight and purity you share. It is only an estimate — the final offer is confirmed after professional testing and weighing at our South Extension branch, and you are under no obligation to sell.",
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
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.2" /><path d="m8.2 12.4 2.6 2.6 5-5.4" /></svg>
);
const BadgeCheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2.8 14.2 4.6l2.8-.3.8 2.7 2.4 1.5-1.1 2.6 1.1 2.6-2.4 1.5-.8 2.7-2.8-.3L12 19.4l-2.2-1.8-2.8.3-.8-2.7-2.4-1.5L4.9 11 3.8 8.4l2.4-1.5.8-2.7 2.8.3L12 2.8z" transform="translate(0 1.4)" /><path d="m8.8 12.2 2.2 2.2 4.2-4.6" /></svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5V20M6.5 20h11M12 6.5H4.8m7.2 0h7.2M4.8 6.5 2.3 12.4a3.4 3.4 0 0 0 5 0L4.8 6.5zm14.4 0-2.5 5.9a3.4 3.4 0 0 0 5 0L19.2 6.5zM12 3.5a1 1 0 1 0 0 .01" /></svg>
);
const CoinsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><ellipse cx="9" cy="6" rx="6" ry="2.8" /><path d="M3 6v5c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8V6M3 11v5c0 1.5 2.7 2.8 6 2.8 1.4 0 2.7-.2 3.8-.6M15.5 12.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM15.5 15.2v5.6M13.9 16.4c.4-.5 2.8-.6 3.2.4.4 1.1-3.5 1-3.1 2.2.3 1.1 2.9.9 3.3.2" /></svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M8 10.5l1.8 1.8 3.4-3.8" /></svg>
);
const RupeeCoinsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><ellipse cx="8.5" cy="5.5" rx="5.5" ry="2.6" /><path d="M3 5.5v4.6c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6V5.5M3 10.1v4.6c0 1.4 2.5 2.6 5.5 2.6 1.2 0 2.3-.2 3.2-.5M16.5 12a5.8 5.8 0 1 0 0 11.6A5.8 5.8 0 0 0 16.5 12zM14.6 15.4h3.8M14.6 17.2h3.8M15.2 15.4c2.4 0 2.4 3.4-.4 3.4h-.2l2.4 2.8" /></svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8M12 2.5v2M5.8 3.8l1.2 1.6M18.2 3.8 17 5.4" /></svg>
);
const CardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.8" y="5" width="18.4" height="13.5" rx="2.2" /><path d="M2.8 9.5h18.4M6 14.5h4" /><circle cx="18.6" cy="18.6" r="3.4" fill="#fdf6e9" /><path d="m17.2 18.7 1 1 1.9-2.1" /></svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><circle cx="18.4" cy="18.4" r="3.6" fill="#fdf6e9" /><path d="m16.9 18.5 1.1 1.1 2-2.2" /></svg>
);

function focusCallback(e) {
  e.preventDefault();
  const form = document.getElementById("sv-callback");
  const input = document.getElementById("sv-callback-name");
  if (!form || !input) return;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus({ preventScroll: true }), 500);
}

const WaBtn = ({ className = "dl-btn-wa" }) => (
  <a className={className} href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
);

function QuoteForm({ id, nameId, title, sub, selectLabel, selectName, options, defaultValue, getItem }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(getItem, setStatus);
  return (
    <form className="sv-form-card" id={id} onSubmit={onSubmit}>
      <h2 className="sv-form-title">{title}</h2>
      <p className="sv-form-sub">{sub}</p>
      <label className="sv-field">Full Name
        <input id={nameId} type="text" name="name" placeholder="Enter your full name" autoComplete="name" required />
      </label>
      <label className="sv-field">Mobile Number
        <input type="tel" name="phone" placeholder="Enter 10-digit mobile number" autoComplete="tel-national"
          inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
      </label>
      <label className="sv-field">{selectLabel}
        <select name={selectName} defaultValue={defaultValue}>
          {options.map(([value, label]) => (
            <option key={label} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label className="sv-consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted about my enquiry.</span>
      </label>
      <button type="submit" className="dl-btn-gold sv-form-btn">Request a Callback</button>
      <p className="sv-form-note">
        <EnquiryStatus status={status} defaultText="Free valuation. No obligation to sell." />
      </p>
    </form>
  );
}

const TYPES = [
  { img: "/images/sv-type-jewellery.webp", alt: "Silver anklet, bangles, rings and chain on cream fabric", title: "Silver Jewellery", sub: "Anklets, rings, chains and bangles." },
  { img: "/images/sv-type-utensils.webp", alt: "Engraved silver glass, bowl and plate on cream fabric", title: "Silver Utensils", sub: "Glasses, bowls, plates and cutlery." },
  { img: "/images/sv-type-coins.webp", alt: "Three engraved silver coins on cream fabric", title: "Silver Coins", sub: "Old and investment silver coins." },
  { img: "/images/sv-type-bars.webp", alt: "Stacked silver bullion bars on cream fabric", title: "Silver Bars", sub: "Silver bullion and bars." },
  { img: "/images/sv-type-scrap.webp", alt: "Broken silver bangle, chain, earring and scrap pieces", title: "Old & Scrap Silver", sub: "Broken, unused and damaged items." },
];

const PURITY = [
  { img: "/images/sv-purity-999.webp", alt: "999 fine silver bullion bars", big: "999", pill: "Fine Silver", sub: "99.9% silver content. Common in bullion and investment products." },
  { img: "/images/sv-purity-925.webp", alt: "925 sterling silver rings, chain and bangle", big: "925", pill: "Sterling Silver", sub: "92.5% silver content. Common in jewellery and accessories." },
  { img: "/images/sv-purity-other.webp", alt: "Traditional silver glass and bowl of other purity grades", big: "Other Grades", pill: "Traditional Silverware", sub: "Purity may vary. Physical testing helps determine the actual silver content." },
];

const STEPS = [
  { img: "/images/sv-step1.webp", alt: "Customer showing a silver bowl at the Bharat Gold Buyer counter", title: "Visit Our Branch", sub: "Bring your silver items and valid identification to our South Extension branch." },
  { img: "/images/sv-step2.webp", alt: "Silver bangle being weighed on a counter scale during evaluation", title: "Get Your Silver Evaluated", sub: "We assess purity and weight, then explain your purchase offer." },
  { img: "/images/sv-step3.webp", alt: "Customer receiving payment confirmation after accepting the offer", title: "Accept & Receive Payment", sub: "If you accept the offer, complete verification and choose an available payment option." },
];

const FEATURES = [
  { Icon: ScaleIcon, title: "Free Valuation", sub: "Understand your silver's value before selling." },
  { Icon: SearchIcon, title: "Professional Testing", sub: "Assessment of actual silver content." },
  { Icon: RupeeCoinsIcon, title: "Transparent Pricing", sub: "Understand the weight, rate and deductions." },
  { Icon: HandshakeIcon, title: "No Obligation to Sell", sub: "Decide only when you are comfortable." },
  { Icon: CardIcon, title: "Convenient Payment", sub: "Available payment options after verification." },
  { Icon: CalendarIcon, title: "Open All 7 Days", sub: "Visit our South Extension branch." },
];

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="dl-faq-list sv-faq-list">
      {SILVER_FAQS.map(([q, a], i) => (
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

export default function SellSilverPage() {
  return (
    <div className="dl-page sv-page">
      {/* 1. HERO */}
      <section className="sv-hero">
        <img className="sv-hero-bg" src="/images/sv-hero.webp" width="523" height="756"
          alt="Silver glass, bowl, anklets, bangles and coins on maroon velvet"
          fetchpriority="high" />
        <div className="sv-hero-shade" aria-hidden="true"></div>
        <div className="dl-container sv-hero-inner">
          <nav className="dl-breadcrumb sv-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/what-we-buy">What We Buy</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">Cash for Silver</span>
          </nav>
          <div className="sv-hero-grid">
            <div className="sv-hero-copy">
              <p className="sv-eyebrow"><PinIcon size={19} /> South Extension, New Delhi</p>
              <h1 className="sv-hero-title">Cash for <span className="sv-it-bright">Silver</span> in Delhi</h1>
              <p className="sv-hero-sub">Turn Your Unused Silver into Money</p>
              <p className="sv-hero-text">
                Sell your old silver jewellery, coins, utensils and articles with professional
                purity testing, transparent valuation and convenient payment options at our
                South Extension branch.
              </p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href="#sv-callback" onClick={focusCallback}>Get Free Valuation</a>
                <WaBtn />
              </div>
              <p className="dl-call"><PhoneIcon /> Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
            </div>
            <QuoteForm
              id="sv-hero-form"
              title="Get a Free Quote"
              sub="Tell us what you want to sell."
              selectLabel="Select Service"
              selectName="service"
              defaultValue="Sell Silver"
              options={[
                ["Sell Silver", "Sell Silver"],
                ["Cash Against Gold", "Cash Against Gold"],
                ["Cash for Diamonds", "Cash for Diamonds"],
                ["Sell Gold & Silver Coins", "Sell Gold & Silver Coins"],
                ["Release Pledged Gold", "Release Pledged Gold"],
              ]}
              getItem={(form) => form.service.value}
            />
          </div>
        </div>
      </section>

      {/* 2. CONFIDENCE */}
      <section className="dl-section dl-cream">
        <div className="dl-container sv-split">
          <img className="sv-split-photo" src="/images/sv-confidence.webp" width="684" height="724" loading="lazy"
            alt="Silver bangle being examined at the counter, with silver anklets, glass and bowl on a tray" />
          <div className="sv-split-copy">
            <h2 className="dl-h2">Sell Your <span className="sv-it">Old Silver</span> with Confidence</h2>
            <span className="sv-rule" aria-hidden="true"></span>
            <p>
              Looking for a trusted <strong>silver buyer in Delhi</strong>? At Bharat Gold Buyer, you can
              sell old silver jewellery, coins, utensils and unused silver articles at our
              South Extension branch.
            </p>
            <p>
              We assess your silver based on its <strong>purity, net weight</strong> and applicable
              buying rate. Our team explains the valuation before you decide to sell, so you
              can make an informed choice without any pressure.
            </p>
            <div className="sv-checks">
              <span><CheckIcon /> Professional Testing</span>
              <span><CheckIcon /> Transparent Valuation</span>
              <span><CheckIcon /> No Obligation to Sell</span>
            </div>
            <a className="sv-btn-maroon" href="#sv-callback" onClick={focusCallback}>Get Free Silver Valuation</a>
          </div>
        </div>
      </section>

      {/* 3. TYPES */}
      <section className="dl-section sv-types-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">What Types of Silver Do We Buy?</h2>
          <p className="sv-subtext dl-center">
            From everyday jewellery to traditional silverware, bring your unused silver for a professional valuation.
          </p>
          <div className="sv-types-grid">
            {TYPES.map((t) => (
              <a key={t.title} className="sv-type-card" href="#sv-callback" onClick={focusCallback}
                aria-label={`${t.title} — get a free silver valuation`}>
                <img src={t.img} alt={t.alt} width="298" height="332" loading="lazy" />
                <span className="sv-type-body">
                  <span className="sv-type-title">{t.title}</span>
                  <span className="sv-type-sub">{t.sub}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CALCULATE */}
      <section className="sv-calc">
        <img className="sv-calc-photo" src="/images/sv-calculate.webp" width="648" height="756" loading="lazy"
          alt="Engraved silver bangle on a weighing scale beside a silver glass and coins" />
        <div className="sv-calc-copy">
          <h2 className="dl-h2 dl-h2-light">How Do We Calculate the <span className="sv-it-bright">Value of Your Silver?</span></h2>
          <p className="sv-calc-intro">
            Your silver resale value depends on its actual silver content, not just the age or design of the item.
          </p>
          <div className="sv-calc-rows">
            <div className="sv-calc-row">
              <span className="sv-calc-icon"><BadgeCheckIcon /></span>
              <span><strong>Silver Purity</strong><small>We assess the silver content of each item.</small></span>
            </div>
            <div className="sv-calc-row">
              <span className="sv-calc-icon"><ScaleIcon /></span>
              <span><strong>Net Silver Weight</strong><small>Non-silver components are accounted for where applicable.</small></span>
            </div>
            <div className="sv-calc-row">
              <span className="sv-calc-icon"><CoinsIcon /></span>
              <span><strong>Applicable Silver Buying Rate</strong><small>Your offer reflects the buying rate and any applicable deductions.</small></span>
            </div>
          </div>
          <div className="sv-formula">
            <p><strong>Estimated metal value</strong> = Net weight × Purity fraction × Pure silver buying rate</p>
            <p className="sv-formula-small">Final offer is confirmed after physical assessment and applicable deductions.</p>
          </div>
        </div>
      </section>

      {/* 5. PURITY */}
      <section className="dl-section dl-cream">
        <div className="dl-container sv-purity-grid">
          <div className="sv-purity-copy">
            <span className="sv-ornament" aria-hidden="true"><i></i>✿<i></i></span>
            <h2 className="dl-h2">Understand the Purity of Your Silver</h2>
            <p>
              Silver comes in different purity grades. Knowing the actual silver content helps
              you understand its potential resale value.
            </p>
            <p className="sv-note">
              A purity stamp is a useful indication, but professional testing helps confirm the silver content.
            </p>
          </div>
          <div className="sv-purity-cards">
            {PURITY.map((p) => (
              <article key={p.pill} className="sv-purity-card">
                <img src={p.img} alt={p.alt} width="330" height="292" loading="lazy" />
                <div className="sv-purity-body">
                  <p className="sv-purity-big">{p.big}</p>
                  <p className="sv-pill">{p.pill}</p>
                  <span className="sv-ornament sv-ornament-sm" aria-hidden="true"><i></i>✿<i></i></span>
                  <p className="sv-purity-sub">{p.sub}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STEPS */}
      <section className="dl-section sv-steps-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Sell Your Silver in 3 Easy Steps</h2>
          <p className="sv-subtext dl-center">
            A straightforward process, from your first visit to the final payment.
          </p>
          <div className="sv-steps">
            {STEPS.map((s, i) => (
              <div key={s.title} className="sv-step">
                <span className="sv-step-num" aria-hidden="true">{i + 1}</span>
                <img src={s.img} alt={s.alt} width="500" height="360" loading="lazy" />
                <h3>{s.title}</h3>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
          <p className="dl-center sv-steps-cta">
            <a className="sv-btn-maroon" href="#sv-callback" onClick={focusCallback}>Get Free Silver Valuation</a>
          </p>
        </div>
      </section>

      {/* 7. WHY CHOOSE */}
      <section className="dl-section dl-cream">
        <div className="dl-container sv-why-grid">
          <img className="sv-why-photo" src="/images/sv-why.webp" width="682" height="756" loading="lazy"
            alt="Woman with a tray of silver glass, bowl and anklets at Bharat Gold Buyer" />
          <div className="sv-why-copy">
            <h2 className="dl-h2 dl-center">Why Choose Bharat Gold Buyer to <span className="sv-it">Sell Your Silver?</span></h2>
            <span className="sv-ornament sv-ornament-center" aria-hidden="true"><i></i>✿<i></i></span>
            <p className="sv-subtext dl-center">
              A transparent evaluation experience at our South Extension, New Delhi branch.
            </p>
            <div className="sv-features">
              {FEATURES.map(({ Icon, title, sub }) => (
                <div key={title} className="sv-feature">
                  <span className="sv-feature-icon"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{sub}</p>
                </div>
              ))}
            </div>
            <p className="dl-center sv-why-cta">
              <a className="sv-btn-maroon" href="/about">Know More About Us</a>
            </p>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="dl-section sv-faq-sec">
        <div className="dl-container sv-faq-grid">
          <div className="sv-faq-side">
            <h2 className="dl-h2 sv-faq-h2">Frequently Asked Questions</h2>
            <span className="sv-ornament" aria-hidden="true"><i></i>✿<i></i></span>
            <p className="sv-faq-sub">Everything you need to know before selling your silver.</p>
            <img className="sv-faq-photo" src="/images/sv-faq.webp" width="476" height="323" loading="lazy"
              alt="Engraved silver glass, anklets and coins on maroon velvet" />
            <p className="sv-faq-still">Still have a question?</p>
            <WaBtn className="sv-btn-wa-outline" />
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="sv-final">
        <img className="sv-final-photo" src="/images/sv-final.webp" width="850" height="365" loading="lazy"
          alt="Silver glass, bowl, anklets and coins on maroon velvet" />
        <div className="sv-final-shade" aria-hidden="true"></div>
        <div className="dl-container sv-final-grid">
          <div className="sv-final-copy">
            <h2 className="dl-h2 dl-h2-light sv-final-h2">Ready to Sell Your <span className="sv-it-bright">Silver?</span></h2>
            <p>
              Visit Bharat Gold Buyer in South Extension, New Delhi, for a free silver
              valuation. Know the value of your jewellery, coins and silverware before
              deciding to sell.
            </p>
            <div className="dl-actions">
              <a className="sv-btn-call-outline" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
              <WaBtn />
            </div>
            <p className="sv-final-meta">
              <span><PinIcon size={19} /> South Extension Part I, New Delhi</span>
              <span className="sv-meta-sep" aria-hidden="true">|</span>
              <span><ClockIcon size={19} /> Open all 7 days | 10 AM – 8 PM</span>
            </p>
          </div>
          <QuoteForm
            id="sv-callback"
            nameId="sv-callback-name"
            title="Request a Callback"
            sub="Our team will help with your silver enquiry."
            selectLabel="Silver Item"
            selectName="item"
            defaultValue=""
            options={[
              ["", "Select silver item (optional)"],
              ["Silver Jewellery", "Silver Jewellery"],
              ["Silver Utensils", "Silver Utensils"],
              ["Silver Coins", "Silver Coins"],
              ["Silver Bars", "Silver Bars"],
              ["Old & Scrap Silver", "Old & Scrap Silver"],
              ["Other", "Other"],
            ]}
            getItem={(form) => (form.item.value ? `Sell Silver — ${form.item.value}` : "Sell Silver")}
          />
        </div>
      </section>
    </div>
  );
}
