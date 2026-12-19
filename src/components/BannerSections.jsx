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
export function BannerCalculator({ variant = "gold" } = {}) {
  const [weight, setWeight] = useState("");
  const [karat, setKarat] = useState("");
  const [rate, setRate] = useState("");
  const [result, setResult] = useState(null);
  const silver = variant === "silver";
  const calculate = (e) => {
    e.preventDefault();
    const w = parseFloat(weight) || 0;
    const k = parseFloat(karat) || 0;
    const r = parseFloat(rate) || 0;
    // gold: karat/24 of the 24K rate; silver: purity % of the fine-silver rate
    setResult(w > 0 && k > 0 && r > 0 ? w * (silver ? k / 100 : k / 24) * r : 0);
  };
  return (
    <div className="banner-calc-card">
      <h3>{silver ? "Silver Value Calculator" : "Gold Value Calculator"}</h3>
      <p className="banner-calc-sub">{silver ? "Estimate your silver's metal value" : "Estimate your gold's metal value"}</p>
      <form onSubmit={calculate}>
        <label>{silver ? "Net Silver Weight (grams)" : "Net Gold Weight (grams)"}
          <input type="number" name="weight" min="0" step="0.01" inputMode="decimal" placeholder="Enter weight"
            value={weight} onChange={(e) => setWeight(e.target.value)} required />
        </label>
        <label>{silver ? "Silver Purity" : "Gold Purity"}
          <select name="karat" value={karat} onChange={(e) => setKarat(e.target.value)} required>
            <option value="" disabled>{silver ? "Select purity" : "Select karat"}</option>
            {silver ? (<>
            <option value="99.9">999 Fine Silver</option>
            <option value="92.5">925 Sterling Silver</option>
            <option value="90">900 Silver</option>
            <option value="80">800 Silver</option>
            </>) : (<>
            <option value="24">24K</option>
            <option value="22">22K</option>
            <option value="20">20K</option>
            <option value="18">18K</option>
            <option value="14">14K</option>
            </>)}
          </select>
        </label>
        <label>{silver ? "Fine Silver Rate (₹/gram)" : "24K Gold Rate (₹/gram)"}
          <input type="number" name="rate" min="0" step="0.01" inputMode="decimal" placeholder="Enter rate"
            value={rate} onChange={(e) => setRate(e.target.value)} required />
        </label>
        <button type="submit">Calculate Estimated Value</button>
      </form>
      <div className="banner-calc-result" aria-live="polite">
        <span>{silver ? "Estimated Silver Value" : "Estimated Gold Value"}</span>
        <strong>{result === null ? "—" : "₹" + Math.round(result).toLocaleString("en-IN")}</strong>
      </div>
      <p className="banner-calc-note">Indicative estimate only. Final offer depends on professional testing and valuation.</p>
    </div>
  );
}

// Five REAL coded sections (HTML/CSS, photos only in photo areas, all
// text/buttons real) — reference: Cash Against Gold page (preview
// 2026-12-17). ServiceSections renders the same design from a per-page
// config so every service page gets topic-correct coded sections;
// CashGoldSections is the reference config, unchanged in output.
// Config shape:
//   s1: {photo:[src,w,h,alt], h2:{pre,em,post}, paras[], checks[], actions[[cls,href,label]]}
//   s2: {h2, sub, cards[[img,alt,title,text]]}        img = full /images path
//   s3: {h2, para, points[[icon,title,text]], calc:"gold"|"silver"|null,
//        photo:[src,w,h,alt,caption?] (used when calc is null)}
//   s4: {h2, paras[], iconlist[[icon,label]], actions, photo:[src,w,h,alt,caption?]}
//   s5: {h2, sub, steps[[num,img,alt,title,text]], ctas[[cls,href,label]]}
const H2 = ({ h2, center }) => (
  <h2 className={center ? "coded-center" : undefined}>{h2.pre}<em>{h2.em}</em>{h2.post}</h2>
);
const Actions = ({ actions, center }) => (
  <div className={center ? "coded-actions coded-center-actions" : "coded-actions"}>
    {actions.map(([cls, href, label]) => (
      cls.includes("wa")
        ? <a className={cls} href={href} target="_blank" rel="noreferrer" key={label}>{label}</a>
        : <a className={cls} href={href} key={label}>{label}</a>
    ))}
  </div>
);

export function ServiceSections({ config }) {
  const { s1, s2, s3, s4, s5 } = config;
  return (
    <div className="coded-sections">
      <section className="coded-sec coded-cream">
        <div className="coded-wrap coded-split">
          <figure className="coded-photo"><img src={s1.photo[0]} width={s1.photo[1]} height={s1.photo[2]} loading="lazy" alt={s1.photo[3]} /></figure>
          <div className="coded-copy">
            <H2 h2={s1.h2} />
            {s1.paras.map((t, i) => (<p key={i}>{t}</p>))}
            <ul className="coded-checks">{s1.checks.map((c) => (<li key={c}>{c}</li>))}</ul>
            <Actions actions={s1.actions} />
          </div>
        </div>
      </section>

      <section className="coded-sec coded-cream coded-types">
        <div className="coded-wrap">
          <H2 h2={s2.h2} center />
          <p className="coded-sub coded-center">{s2.sub}</p>
          <div className="coded-grid3">
            {s2.cards.map(([img, alt, title, text]) => (
              <article className="coded-card" key={title}>
                <img src={img} width="490" height="210" loading="lazy" alt={alt} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="coded-sec coded-maroon">
        <div className="coded-wrap coded-split coded-value">
          <div className="coded-copy coded-light">
            <H2 h2={s3.h2} />
            <p>{s3.para}</p>
            <div className="coded-points">
              {s3.points.map(([icon, title, text]) => (
                <div key={title}><GoldIcon name={icon} /><div><h3>{title}</h3><p>{text}</p></div></div>
              ))}
            </div>
          </div>
          {s3.calc ? <BannerCalculator variant={s3.calc} /> : (
            <figure className="coded-photo"><img src={s3.photo[0]} width={s3.photo[1]} height={s3.photo[2]} loading="lazy" alt={s3.photo[3]} />{s3.photo[4] ? <figcaption>{s3.photo[4]}</figcaption> : null}</figure>
          )}
        </div>
      </section>

      <section className="coded-sec coded-cream">
        <div className="coded-wrap coded-split">
          <div className="coded-copy">
            <H2 h2={s4.h2} />
            {s4.paras.map((t, i) => (<p key={i}>{t}</p>))}
            <ul className="coded-iconlist">
              {s4.iconlist.map(([icon, label]) => (
                <li key={label}><GoldIcon name={icon} />{label}</li>
              ))}
            </ul>
            <Actions actions={s4.actions} />
          </div>
          <figure className="coded-photo"><img src={s4.photo[0]} width={s4.photo[1]} height={s4.photo[2]} loading="lazy" alt={s4.photo[3]} />{s4.photo[4] ? <figcaption>{s4.photo[4]}</figcaption> : null}</figure>
        </div>
      </section>

      <section className="coded-sec coded-cream coded-steps-sec">
        <div className="coded-wrap">
          <H2 h2={s5.h2} center />
          <p className="coded-sub coded-center">{s5.sub}</p>
          <div className="coded-grid3 coded-steps">
            {s5.steps.map(([num, img, alt, title, text]) => (
              <article className="coded-step" key={num}>
                <div className="coded-step-num">{num}</div>
                <img src={img} width="500" height="332" loading="lazy" alt={alt} />
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <Actions actions={s5.ctas} center />
        </div>
      </section>
    </div>
  );
}

const GOLD_TYPES = [
  ["/images/coded-card1.webp", "Old gold jewellery set with necklace and rings", "Old Gold Jewellery", "Necklaces, bangles, rings and chains you no longer wear."],
  ["/images/coded-card2.webp", "Broken gold chain and earring", "Broken & Damaged Gold", "Damaged ornaments can still retain their gold value."],
  ["/images/coded-card3.webp", "Gold coins and gold bars", "Gold Coins & Bars", "Investment gold evaluated for its weight and purity."],
  ["/images/coded-card4.webp", "Inherited antique gold bangles in a box", "Inherited & Antique Gold", "Traditional family jewellery, evaluated with care."],
  ["/images/coded-card5.webp", "Non-hallmarked gold bangle and ring with magnifier", "Non-Hallmarked Gold", "Old gold can be tested even without a hallmark."],
  ["/images/coded-card6.webp", "Gold jewellery without a bill", "Gold Without a Bill", "Evaluation subject to identity and ownership verification."],
];
const STEPS = [
  ["01", "/images/coded-step1.webp", "Customer visiting Bharat Gold Buyer branch", "Visit Our Branch", "Bring your old gold jewellery and valid identification to our South Extension branch."],
  ["02", "/images/coded-step2.webp", "Gold testing and valuation on a certified scale", "Testing & Valuation", "We assess purity and net weight, then explain the offer based on prevailing market rates."],
  ["03", "/images/coded-step3.webp", "Customer receiving payment after selling gold", "Receive Your Payment", "Accept the offer, complete the required verification and receive your payment."],
];

export function CashGoldSections() {
  return <ServiceSections config={{
    s1: {
      photo: ["/images/coded-s1.webp", "650", "730", "Gold expert examining a gold bangle with a loupe"],
      h2: { pre: "Turn Your ", em: "Old Gold", post: " into Money with Confidence" },
      paras: [
        "Have gold jewellery you no longer wear? At Bharat Gold Buyer, we help you understand the actual value of your old, unused or broken gold before you decide to sell.",
        "Visit our South Extension branch for professional purity testing and a transparent valuation based on tested purity, net gold weight and prevailing market rates. Accept the offer only if you are satisfied.",
      ],
      checks: ["Free Valuation", "No Obligation to Sell"],
      actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/process", "Learn How It Works"]],
    },
    s2: {
      h2: { pre: "What Types of ", em: "Gold", post: " Do We Buy?" },
      sub: "From old family jewellery to broken ornaments and investment gold, we evaluate your items based on their actual gold content.",
      cards: GOLD_TYPES,
    },
    s3: {
      h2: { pre: "How Do We Determine the ", em: "Value of Your Gold?", post: "" },
      para: "Your gold is valued according to its actual purity, net weight and the prevailing market rate. We explain the calculation before you decide to sell.",
      points: [
        ["gem", "Gold Purity", "Professional testing establishes the gold content."],
        ["scale", "Net Gold Weight", "Stones and other non-gold components are considered separately."],
        ["chart", "Current Gold Rate", "Valuation reflects the applicable market rate."],
      ],
      calc: "gold",
    },
    s4: {
      h2: { pre: "Advanced ", em: "Gold Purity Testing", post: " with German Karat Meter" },
      paras: [
        "Understanding the purity of your jewellery is an important part of getting its correct valuation. At Bharat Gold Buyer, we use a professional Karat Meter to assess the gold content of your ornaments.",
        "You can observe the testing process and understand the results before accepting an offer. We evaluate old, broken and non-hallmarked gold jewellery with no obligation to sell.",
      ],
      iconlist: [["target", "Professional Purity Testing"], ["users", "Evaluation in Your Presence"], ["tag", "Free Gold Valuation"]],
      actions: [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]],
      photo: ["/images/coded-s4.webp", "764", "754", "Gold purity testing with a Karat Meter machine", "Illustrative testing equipment"],
    },
    s5: {
      h2: { pre: "Sell Your Gold in ", em: "3 Simple Steps", post: "" },
      sub: "From your first visit to receiving payment, we keep every step clear and convenient.",
      steps: STEPS,
      ctas: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-btn coded-btn-wa", WA, "WhatsApp Us"]],
    },
  }} />;
}
