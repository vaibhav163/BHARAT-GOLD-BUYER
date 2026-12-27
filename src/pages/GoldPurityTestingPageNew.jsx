import React, { useState } from "react";
import { WA, PHONE, PHONE_D, STREET, CITY, PIN, MAPS_URL } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /gold-purity-testing recreated from the owner's 7 design-reference images
// (2026-12-27): REAL coded sections — real text/cards/buttons/forms/table/
// accordion, photos only cropped photo areas from the references (no baked-in
// text; Cube/KARAT METER/XRF machine branding in photos only). Both forms
// submit through the existing enquiry path (Bharat's own EmailJS).
// PURITY_FAQS is exported so routes.jsx FAQ schema matches the visible
// accordion exactly. Honest XRF limits: surface measurement, plating/solder
// may need extra checks, a reading is not a BIS hallmark.
export const PURITY_FAQS = [
  [
    "Is gold purity testing really free?",
    "Yes. At our South Extension branch, Karat Meter purity testing is free, even if you choose not to sell.",
  ],
  [
    "Will Karat Meter testing damage my jewellery?",
    "No. The Cube Karat Meter uses X-ray fluorescence (XRF) technology, so testing does not require cutting, melting or scratching your jewellery. It measures the tested surface of the item placed in the machine.",
  ],
  [
    "Can you test gold without a hallmark?",
    "Yes. Purity can be assessed even without a hallmark. The Karat Meter estimates the metal composition of the tested surface, so old, inherited or non-hallmarked jewellery can be checked before you decide anything.",
  ],
  [
    "How accurate is XRF gold purity testing?",
    "XRF testing gives a useful estimate of the metal composition and karat of the tested surface. Because it measures the surface, plating, solder and uneven composition can affect the reading, so additional checks may be needed for some items.",
  ],
  [
    "Can a Karat Meter detect gold-plated jewellery?",
    "Not always on its own. Since XRF measures the tested surface, a gold-plated item may read like gold at the surface. Plated, hollow or mixed-metal items may require additional checks, which our team will explain before any valuation.",
  ],
  [
    "How long does a gold purity test take?",
    "It depends on how many items you bring and whether any piece needs additional checks. Testing is done in your presence at our South Extension branch, and we explain the estimated karat and gold content as we go.",
  ],
  [
    "Is a Karat Meter reading the same as a BIS hallmark?",
    "No. A Karat Meter reading is an estimate of the metal composition of the tested surface; it is not a BIS hallmark or certification. A BIS hallmark is issued through the official hallmarking process.",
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
const InfoIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.6v.2" /></svg>
);
const FlaskIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3h4M10.5 3v5.2L5 18.5A1.8 1.8 0 0 0 6.6 21h10.8a1.8 1.8 0 0 0 1.6-2.5L13.5 8.2V3M7.5 15h9" /></svg>
);
const PeopleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.5.7 2.4 2 2.7 4.2" /></svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8M12 2.5v2M5.8 3.8l1.2 1.6M18.2 3.8 17 5.4" /></svg>
);
const BarsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9.5 4h5l1.8 4.5H7.7L9.5 4zM4 12h6l1.8 4.5H2.2L4 12zM14 12h6l1.8 4.5h-9.6L14 12zM12 1.8v.2M8 3.4l.8 1M16 3.4l-.8 1" /></svg>
);
const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 4h10l3.5 5L12 20 3.5 9 7 4zM3.5 9h17M12 20 8.5 9 12 4l3.5 5L12 20" /></svg>
);
const AlloyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="5.5" r="2.8" /><circle cx="5" cy="18" r="2.8" /><circle cx="19" cy="18" r="2.8" /><path d="m10.4 7.8-3.7 7.4M13.6 7.8l3.7 7.4M7.8 18h8.4" /></svg>
);

function focusCallback(e) {
  e.preventDefault();
  const form = document.getElementById("pt-callback");
  const input = document.getElementById("pt-callback-name");
  if (!form || !input) return;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus({ preventScroll: true }), 500);
}

const WaBtn = ({ className = "dl-btn-wa", children = "WhatsApp Us" }) => (
  <a className={className} href={WA} target="_blank" rel="noreferrer"><WaIcon /> {children}</a>
);

function QuoteForm({ id, nameId, title, sub, selectLabel, selectName, options, defaultValue, getItem, note, rowFields = false, hideLabels = false }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(getItem, setStatus);
  const nameField = (
    <label className="pt-field"><span className={hideLabels ? "pt-sr-only" : undefined}>Full Name</span>
      <input id={nameId} type="text" name="name" placeholder={hideLabels ? "Full Name" : "Enter your full name"} autoComplete="name" required />
    </label>
  );
  const phoneField = (
    <label className="pt-field"><span className={hideLabels ? "pt-sr-only" : undefined}>Mobile Number</span>
      <input type="tel" name="phone" placeholder={hideLabels ? "Mobile Number" : "Enter 10-digit mobile number"} autoComplete="tel-national"
        inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
    </label>
  );
  return (
    <form className="pt-form-card" id={id} onSubmit={onSubmit}>
      <h2 className="pt-form-title">{title}</h2>
      {sub ? <p className="pt-form-sub">{sub}</p> : null}
      {rowFields ? <div className="pt-form-row">{nameField}{phoneField}</div> : <>{nameField}{phoneField}</>}
      <label className="pt-field"><span className={hideLabels ? "pt-sr-only" : undefined}>{selectLabel}</span>
        <select name={selectName} defaultValue={defaultValue}>
          {options.map(([value, label]) => (
            <option key={label} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label className="pt-consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted about my enquiry.</span>
      </label>
      <button type="submit" className="dl-btn-gold pt-form-btn">Request a Callback</button>
      <p className="pt-form-note">
        <EnquiryStatus status={status} defaultText={note} />
      </p>
    </form>
  );
}

const TYPES = [
  { img: "/images/pt-type-old.webp", alt: "Old gold necklace, bangles, rings and chain on cream fabric", title: "Old Gold Jewellery", sub: "Check the purity of jewellery you no longer wear.", link: "/sell-old-gold", linkText: "Sell Old Gold" },
  { img: "/images/pt-type-broken.webp", alt: "Broken gold chain, ring and jhumka earring on a plate", title: "Broken Gold Jewellery", sub: "Damaged pieces can be assessed for gold content.", link: "/sell-broken-gold", linkText: "Sell Broken Gold" },
  { img: "/images/pt-type-inherited.webp", alt: "Antique temple gold necklace and bangles on maroon velvet", title: "Inherited & Antique Gold", sub: "Understand the purity of family ornaments.", link: "/sell-gold", linkText: "Cash Against Gold" },
  { img: "/images/pt-type-hallmarked.webp", alt: "Gold bangle being examined with a magnifying loupe", title: "Hallmarked Gold", sub: "Verify the metal composition of your jewellery." },
  { img: "/images/pt-type-nonhallmarked.webp", alt: "Plain gold bangle and ring without a hallmark", title: "Non-Hallmarked Gold", sub: "Purity can be assessed even without a hallmark." },
  { img: "/images/pt-type-coins.webp", alt: "Gold bar and gold coins on cream fabric", title: "Gold Coins & Bars", sub: "Bring bullion for appropriate gold purity checks.", link: "/sell-coins", linkText: "Sell Gold Coins" },
];

const COMPARE = [
  ["Method", "X-ray fluorescence analysis", "Streak comparison with reference samples"],
  ["Jewellery Impact", "Non-destructive surface test", "Small amount of metal rubbed onto stone"],
  ["Result", "Estimates metal composition and karat", "Approximate karat assessment"],
  ["Limitations", "Plating and uneven alloys may affect readings", "Depends on operator skill and sample quality"],
  ["Best Suited For", "Quick initial evaluation without scratching", "Traditional preliminary purity checks"],
];

const STEPS = [
  { img: "/images/pt-step-a.webp", alt: "Customer showing a gold bangle at the Bharat Gold Buyer counter", title: "Bring Your Gold", sub: "Visit our South Extension branch with the gold items you want tested." },
  { img: "/images/pt-step-b.webp", alt: "Gold bangle inside the Cube Karat Meter during an XRF purity test", title: "Watch the Purity Test", sub: "Our team checks the metal composition in your presence using XRF technology." },
  { img: "/images/pt-step-c.webp", alt: "Team member explaining the purity test results to a customer", title: "Understand the Results", sub: "We explain the estimated karat and gold content. Request a valuation if you wish." },
];

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="dl-faq-list pt-faq-list">
      {PURITY_FAQS.map(([q, a], i) => (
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

export default function GoldPurityTestingPageNew() {
  return (
    <div className="dl-page pt-page">
      {/* 1. HERO */}
      <section className="pt-hero">
        <div className="pt-hero-shade" aria-hidden="true"></div>
        <div className="dl-container pt-hero-inner">
          <div className="pt-hero-grid">
            <div className="pt-hero-copy">
              <p className="pt-eyebrow"><PinIcon size={19} /> South Extension, New Delhi</p>
              <h1 className="pt-hero-title"><span className="pt-title-line">Gold Purity Testing</span><span className="pt-title-line">in <span className="pt-gold">Delhi</span></span></h1>
              <p className="pt-hero-sub">Know Your Gold&rsquo;s Purity Without Damage</p>
              <p className="pt-hero-text">
                Get free gold purity testing using our German Karat Meter. Understand the
                composition of your jewellery before deciding whether to sell.
              </p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href="#pt-callback" onClick={focusCallback}>Get Free Purity Testing</a>
                <WaBtn />
              </div>
              <p className="dl-call"><PhoneIcon /> <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
              <div className="pt-trust">
                <span><FlaskIcon /> Non-Destructive Testing</span>
                <span><PeopleIcon /> Testing in Your Presence</span>
                <span><HandshakeIcon /> No Obligation to Sell</span>
              </div>
            </div>
            <QuoteForm
              id="pt-hero-form"
              title="Get a Free Quote"
              selectLabel="Select Service"
              selectName="service"
              defaultValue="Gold Purity Testing"
              options={[
                ["Gold Purity Testing", "Gold Purity Testing"],
                ["Free Gold Valuation", "Free Gold Valuation"],
                ["Cash Against Gold", "Cash Against Gold"],
                ["Cash for Silver", "Cash for Silver"],
                ["Cash for Diamonds", "Cash for Diamonds"],
                ["Sell Gold & Silver Coins", "Sell Gold & Silver Coins"],
                ["Release Pledged Gold", "Release Pledged Gold"],
              ]}
              getItem={(form) => form.service.value}
              note="We’ll contact you about your enquiry."
            />
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="dl-section dl-cream">
        <div className="dl-container pt-split">
          <img className="pt-split-photo" src="/images/pt-how-machine.webp" width="636" height="600" loading="lazy"
            alt="Cube Karat Meter with a gold bangle inside and its XRF spectrum on screen" />
          <div className="pt-split-copy">
            <h2 className="dl-h2">How Does a German Karat Meter Work?</h2>
            <span className="pt-rule" aria-hidden="true"></span>
            <p>
              Our Cube Karat Meter uses <strong>X-ray fluorescence (XRF) technology</strong> to
              analyse the metal composition of gold jewellery. The machine detects characteristic
              signals from elements such as gold, silver and copper to estimate their proportions.
            </p>
            <p>
              XRF testing does not require cutting, melting or scratching your jewellery. It
              measures the <strong>tested surface</strong>, so plating, solder and uneven
              composition may require additional checks.
            </p>
            <div className="pt-icon-row">
              <span><BarsIcon /> Gold Content</span>
              <span><DiamondIcon /> Karat Estimate</span>
              <span><AlloyIcon /> Alloy Composition</span>
            </div>
            <div className="pt-split-actions">
              <a className="pt-link-arrow" href="/gold-valuation">Explore Free Gold Valuation <span aria-hidden="true">→</span></a>
              <a className="dl-btn-gold" href="#pt-callback" onClick={focusCallback}>Get Your Gold Tested</a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPARISON */}
      <section className="dl-section pt-compare-sec">
        <div className="dl-container">
          <h2 className="dl-h2 pt-center pt-h2-rules"><span aria-hidden="true"></span>Karat Meter vs Traditional Gold Testing<span aria-hidden="true"></span></h2>
          <p className="pt-subtext pt-center">
            Understand the difference between modern XRF testing and the traditional touchstone method.
          </p>
          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr className="pt-table-photos">
                  <th aria-hidden="true"></th>
                  <th><img src="/images/pt-compare-xrf.webp" width="510" height="197" loading="lazy"
                    alt="Cube Karat Meter XRF machine with gold jewellery on a tray" /></th>
                  <th><img src="/images/pt-compare-touchstone.webp" width="743" height="197" loading="lazy"
                    alt="Gold bangle beside a traditional touchstone and testing bottle" /></th>
                </tr>
                <tr className="pt-table-head">
                  <th scope="col">Feature</th>
                  <th scope="col">German Karat Meter (XRF)</th>
                  <th scope="col">Traditional Touchstone Test</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([feature, xrf, touch]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    <td>{xrf}</td>
                    <td>{touch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pt-compare-foot">
            <p className="pt-italic-note">Both methods have limitations; additional checks may be needed.</p>
            <a className="dl-btn-gold" href="#pt-callback" onClick={focusCallback}>Get Free Purity Testing</a>
            <a className="pt-link-arrow" href="/blog-german-karat-meter-vs-old-purity-test">Read the Full Comparison <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      {/* 4. TYPES */}
      <section className="dl-section dl-cream">
        <div className="dl-container">
          <h2 className="dl-h2 pt-center">What Types of Gold Can Be Tested?</h2>
          <p className="pt-subtext pt-center">
            Bring your old, inherited or damaged gold items for professional purity assessment.
          </p>
          <div className="pt-types-grid">
            {TYPES.map((t) => (
              <article key={t.title} className="pt-type-card">
                <img src={t.img} alt={t.alt} width="264" height="190" loading="lazy" />
                <div className="pt-type-body">
                  <h3>{t.title}</h3>
                  <p>{t.sub}</p>
                  {t.link && <a className="pt-link-arrow" href={t.link}>{t.linkText} <span aria-hidden="true">→</span></a>}
                </div>
              </article>
            ))}
          </div>
          <div className="pt-types-foot">
            <p>Plated, hollow or mixed-metal items may require additional checks.</p>
            <a className="dl-btn-gold" href="#pt-callback" onClick={focusCallback}>Get Free Purity Testing</a>
          </div>
        </div>
      </section>

      {/* 5. STEPS */}
      <section className="dl-section pt-steps-sec">
        <div className="dl-container">
          <h2 className="dl-h2 pt-center">Get Your Gold Tested in 3 Simple Steps</h2>
          <p className="pt-subtext pt-center">
            Visit our South Extension branch for a free, non-destructive purity assessment.
          </p>
          <div className="pt-steps">
            {STEPS.map((s, i) => (
              <article key={s.title} className="pt-step">
                <div className="pt-step-photo">
                  <img src={s.img} alt={s.alt} width="416" height="260" loading="lazy" />
                  <span className="pt-step-num" aria-hidden="true">0{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.sub}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="pt-steps-band">
          <div className="dl-container pt-steps-band-inner">
            <p>No obligation to sell after testing.</p>
            <a className="dl-btn-gold" href="#pt-callback" onClick={focusCallback}>Get Your Gold Tested Free</a>
            <a className="pt-band-link" href="/gold-valuation">Explore Gold Valuation <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="dl-section dl-cream">
        <div className="dl-container pt-faq-grid">
          <div className="pt-faq-side">
            <h2 className="pt-faq-h2">Gold Purity Testing FAQs</h2>
            <span className="pt-ornament" aria-hidden="true"><i></i>✿<i></i></span>
            <p className="pt-faq-sub">Get answers to common questions about gold testing before you visit.</p>
            <img className="pt-faq-photo" src="/images/pt-faq-panel.webp" width="456" height="260" loading="lazy"
              alt="Engraved gold bangle and jeweller’s loupe on maroon velvet" />
            <div className="pt-faq-actions">
              <WaBtn className="dl-btn-gold pt-faq-wa" children="Ask Us on WhatsApp" />
              <a className="pt-faq-call" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
            </div>
          </div>
          <div className="pt-faq-main">
            <FaqAccordion />
            <p className="pt-faq-all"><a className="pt-link-arrow" href="/faq">View All FAQs <span aria-hidden="true">→</span></a></p>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="pt-final">
        <img className="pt-final-side" src="/images/pt-final-side.webp" width="202" height="490" loading="lazy"
          alt="" aria-hidden="true" />
        <div className="dl-container pt-final-grid">
          <div className="pt-final-copy">
            <h2 className="dl-h2">Get Free Gold Purity Testing in South Delhi</h2>
            <span className="pt-rule" aria-hidden="true"></span>
            <p>
              Looking for a <strong>gold purity check near you</strong>? Visit Bharat Gold Buyer in
              South Extension Part I for professional <strong>Karat Meter testing</strong>. We
              welcome customers from Lajpat Nagar, Defence Colony, Greater Kailash, Saket and
              across Delhi.
            </p>
            <p>Get your jewellery assessed without an obligation to sell.</p>
            <ul className="pt-final-meta">
              <li><PinIcon size={19} /> <span>{STREET}, {CITY} – {PIN}</span></li>
              <li><ClockIcon size={19} /> <span>Open All 7 Days | 10:00 AM – 8:00 PM</span></li>
              <li><InfoIcon size={19} /> <span>Our only branch is in South Extension.</span></li>
            </ul>
            <p className="pt-final-links">
              <a href={MAPS_URL} target="_blank" rel="noreferrer"><PinIcon size={17} /> Get Directions</a>
              <span aria-hidden="true">|</span>
              <a href={`tel:${PHONE}`}><PhoneIcon size={16} /> Call {PHONE_D}</a>
              <span aria-hidden="true">|</span>
              <a href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </p>
            <p className="pt-area-links">
              <a href="/sell-gold-in-delhi">Delhi</a>
              <span aria-hidden="true">|</span>
              <a href="/sell-gold-in-south-delhi">South Delhi</a>
              <span aria-hidden="true">|</span>
              <a href="/gold-buyer-in-lajpat-nagar">Lajpat Nagar</a>
            </p>
          </div>
          <QuoteForm
            id="pt-callback"
            nameId="pt-callback-name"
            title="Request a Free Purity Test"
            sub="Leave your details and we’ll contact you."
            selectLabel="Item Type"
            selectName="item"
            defaultValue=""
            rowFields
            hideLabels
            options={[
              ["", "Select item type"],
              ["Old Gold Jewellery", "Old Gold Jewellery"],
              ["Broken Gold Jewellery", "Broken Gold Jewellery"],
              ["Inherited & Antique Gold", "Inherited & Antique Gold"],
              ["Hallmarked Gold", "Hallmarked Gold"],
              ["Non-Hallmarked Gold", "Non-Hallmarked Gold"],
              ["Gold Coins & Bars", "Gold Coins & Bars"],
              ["Other", "Other"],
            ]}
            getItem={(form) => (form.item.value ? `Gold Purity Testing — ${form.item.value}` : "Gold Purity Testing")}
            note="Free testing. No obligation to sell."
          />
        </div>
      </section>
    </div>
  );
}
