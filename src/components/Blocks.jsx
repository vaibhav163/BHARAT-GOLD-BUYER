import React, { useState, useRef, useEffect } from "react";
import { PHONE, PHONE_D, WA, HOURS_D, AREAS, MAPS_URL, IMG } from "../config.js";
import { CORE_FAQS } from "../data/core.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

export function SkeletonImg({ src, alt, className = "", style, eager = false, width, height }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const im = ref.current;
    if (im && im.complete && im.naturalWidth > 0) setLoaded(true);
  }, []);
  return (
    <div className={`skel-img${loaded ? " loaded" : ""} ${className}`} style={style} aria-busy={!loaded}>
      <img ref={ref} src={src} alt={alt} width={width} height={height}
        loading={eager ? "eager" : "lazy"} decoding="async"
        {...(eager ? { fetchpriority: "high" } : {})}
        onLoad={() => setLoaded(true)} />
    </div>
  );
}

export function EmptyState({ icon = "🔍", title = "Nothing here yet", text = "" }) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function HeroForm({ options } = {}) {
  const opts = options || [
    "Gold Jewellery",
    "Silver Items",
    "Diamond Jewellery",
    "Gold / Silver Coins",
    "Pledged Gold Release",
    "Other",
  ];

  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => f.item.value, setStatus);

  return (
    <div
      className="hero-form-card bgb-premium-quote"
      id="hero-form-card"
    >
      <style>{`
        .hero-form-card.bgb-premium-quote {
          background: linear-gradient(145deg,#fff5e5,#f8ebd6);
          border: 3px solid #e8aa23;
          border-radius: 24px;
          padding: 28px 26px;
          width: 100%;
          max-width: 460px;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(45,12,5,.18);
          color: #35100d;
        }

        .bgb-sg-form {
          background: transparent !important;
          border: 0 !important;
          padding: 0 !important;
          box-shadow: none !important;
        }

        .bgb-premium-quote .hf-head {
          background: transparent;
          padding: 0;
          border: 0;
          margin-bottom: 24px;
          text-align: center;
        }

        .bgb-premium-quote .hf-head h2 {
          font-family: Georgia,serif;
          font-size: clamp(28px,2.5vw,37px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -.8px;
          color: #390709;
          margin: 0 0 14px;
        }

        .bgb-premium-quote .hf-head p {
          font-size: 15px;
          line-height: 1.6;
          color: #49382e;
          margin: 0;
        }

        .bgb-premium-quote .hero-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 0;
          margin: 0;
          background: transparent;
        }

        .bgb-quote-field {
          position: relative;
          display: block;
          width: 100%;
          margin: 0;
        }

        .bgb-quote-field > svg {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          width: 24px;
          height: 24px;
          color: #451316;
          pointer-events: none;
          z-index: 1;
        }

        .bgb-premium-quote .bgb-quote-field input,
        .bgb-premium-quote .bgb-quote-field select {
          display: block;
          width: 100%;
          min-width: 0;
          height: 57px;
          padding: 0 15px 0 53px;
          border: 1px solid #d5c4aa;
          background: rgba(255,255,255,.42);
          border-radius: 10px;
          font-family: inherit;
          font-size: 15px;
          font-weight: 400;
          color: #392b24;
          outline: none;
          box-sizing: border-box;
          margin: 0;
          transition: border-color .2s,box-shadow .2s;
        }

        .bgb-premium-quote input::placeholder {
          color: #594c42;
          opacity: 1;
        }

        .bgb-premium-quote .bgb-quote-field input:focus,
        .bgb-premium-quote .bgb-quote-field select:focus {
          border-color: #cc900d;
          box-shadow: 0 0 0 3px rgba(204,144,13,.12);
        }

        .bgb-premium-quote .bgb-quote-field select {
          appearance: none;
          -webkit-appearance: none;
          padding-right: 36px;
          cursor: pointer;
        }

        .bgb-quote-field .bgb-select-arrow {
          left: auto;
          right: 14px;
          width: 19px;
          height: 19px;
        }

        .bgb-premium-quote .hero-form button[type="submit"] {
          width: 100%;
          min-height: 60px;
          margin: 8px 0 0;
          padding: 14px 12px;
          border: 1px solid #e4a018;
          border-radius: 16px;
          background: linear-gradient(180deg,#f5b626,#d38d08);
          color: #241004;
          font-size: 21px;
          font-weight: 700;
          line-height: 1.3;
          cursor: pointer;
          box-shadow: none;
          transition: background .2s;
        }

        .bgb-premium-quote .hero-form button[type="submit"]:hover {
          background: linear-gradient(180deg,#ffc94c,#c78305);
        }

        .bgb-premium-quote .form-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin: 8px 0 0;
          padding: 0;
          color: #59483b;
          font-size: 13px;
          line-height: 1.5;
          text-align: center;
        }

        .bgb-premium-quote .form-note svg {
          color: #a67223;
          flex-shrink: 0;
        }

        @media(max-width:767px) {
          .hero-form-card.bgb-premium-quote {
            max-width: 100%;
            padding: 24px 18px;
            border-radius: 20px;
          }

          .bgb-premium-quote .hf-head h2 {
            font-size: 30px;
          }

          .bgb-premium-quote .hf-head p {
            font-size: 14px;
          }

          .bgb-premium-quote .bgb-quote-field input,
          .bgb-premium-quote .bgb-quote-field select {
            font-size: 16px;
            height: 54px;
          }

          .bgb-premium-quote .hero-form button[type="submit"] {
            font-size: 19px;
            min-height: 54px;
          }
        }
      `}</style>

      <div className="hf-head">
        <h2>Get a Free Quote</h2>

        <p>
          Tell us what you're selling — we'll call you
          back with today's rate.
        </p>
      </div>

      <form
        className="hero-form"
        id="hero-form"
        onSubmit={onSubmit}
      >

        {/* FULL NAME */}
        <label className="bgb-quote-field">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="7" r="4" />
            <path d="M3 22v-2a9 9 0 0 1 18 0v2" />
          </svg>

          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            aria-label="Your Full Name"
            autoComplete="name"
            required
          />

        </label>

        {/* MOBILE NUMBER */}
        <label className="bgb-quote-field">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72l.5 3a2 2 0 0 1-.57 1.76L8.7 10.8a16 16 0 0 0 5.5 5.5l1.32-1.3a2 2 0 0 1 1.76-.57l3 .5A2 2 0 0 1 22 16.92Z" />
          </svg>

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            aria-label="Mobile Number"
            autoComplete="tel-national"
            inputMode="numeric"
            required
            pattern="[0-9]{10}"
            maxLength="10"
          />

        </label>

        {/* ITEM SELECTION */}
        <label className="bgb-quote-field">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8l4-5h10l4 5-9 13z" />
            <path d="M3 8h18M7 3l5 18 5-18" />
          </svg>

          <select
            name="item"
            aria-label="What do you want to sell?"
            required
            defaultValue=""
          >
            <option value="" disabled>
              What do you want to sell?
            </option>

            {opts.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>

          <svg
            className="bgb-select-arrow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>

        </label>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="btn-gold"
        >
          Get Free Quote
        </button>

        {/* ENQUIRY STATUS */}
        <p className="form-note" id="hero-form-status">

          {!status && (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="10" width="14" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
          )}

          <EnquiryStatus
            status={status}
            defaultText="No spam — we'll only call about your enquiry."
          />

        </p>

      </form>
    </div>
  );
}

export function Crumbs({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map(([n, u], i) => (
        <React.Fragment key={i}>
          {i > 0 ? " › " : ""}
          {u !== null && u !== undefined && i < items.length - 1 ? <a href={"/" + u}>{n}</a> : <span>{n}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function FaqBlock({ faqs, prefix = "fa" }) {
  return (
    <div className="faq-grid">
      {faqs.map(([q, a], i) => {
        const id = `${prefix}-${i}`;
        return (
          <div className="faq-item" key={i}>
            <button className="faq-q" aria-expanded="false" aria-controls={id}>{q}<span>⌄</span></button>
            <div className="faq-a" id={id}><p dangerouslySetInnerHTML={{ __html: a }} /></div>
          </div>
        );
      })}
    </div>
  );
}

export function TrustStrip() {
  const items = [
    ["German", "Karat Meter Testing"], ["100%", "Transparent Process"],
    ["Instant", "Cash / Cheque / Transfer"], ["Free", "Testing & Valuation"],
    ["7 Days", "Open All Week"], ["Zero", "Damage Testing"],
    ["1 Branch", "South Extension, Delhi"], ["No", "Obligation to Sell"],
  ];
  const doubled = [...items, ...items];
  return (
    <div className="trust-strip" aria-hidden="true">
      <div className="trust-track" data-doubled="true">
        {doubled.map(([a, b], i) => (
          <div className="trust-item" key={i}><div><div className="ti-num">{a}</div><div className="ti-lbl">{b}</div></div></div>
        ))}
      </div>
    </div>
  );
}

// The 4 trust points from the design guide, shown under the hero.
export function TrustChips() {
  const items = [
    ["👨‍💼", "Certified & Trained Staff", "Evaluations by experienced, trained professionals."],
    ["🔬", "Advanced Testing Technology", "German Karat Meter — non-destructive, accurate purity testing."],
    ["🛡️", "Transparent Process", "Testing to pricing, explained clearly before you decide."],
    ["⚡", "Instant Payments", "Cash, cheque or bank transfer — paid once you accept our offer."],
  ];
  return (
    <div className="features-scroll"><div className="features-grid">
      {items.map(([icon, t, s], i) => (
        <div className="feat-card" key={i} style={{ width: "230px", textAlign: "left" }}>
          <div className="feat-icon">{icon}</div><div className="feat-title">{t}</div><div className="feat-sub">{s}</div>
        </div>
      ))}
    </div></div>
  );
}

export function WhyUs() {
  const feats = [
    ["🏆", "Trusted Delhi Buyer", "Fixed branch in South Extension"],
    ["🔬", "German Karat Meter", "Purity shown live on screen"],
    ["🛡️", "Zero Damage", "No acid, no scratching, no melting"],
    ["💳", "Instant Payment", "Cash / Cheque / Bank Transfer"],
    ["🧾", "Proper Invoice", "Every sale documented"],
    ["⚖️", "Weighed in Front of You", "Certified scale at the counter"],
    ["👨‍💼", "Trained Staff", "Experienced evaluators"],
    ["🆓", "Free Valuation", "No obligation to sell"],
    ["📅", "7 Days Open", HOURS_D],
    ["🔒", "Safe & Secure", "Established high-street branch"],
  ];
  return (
    <div className="features-scroll"><div className="features-grid">
      {feats.map(([icon, t, s], i) => (
        <div className="feat-card" key={i}><div className="feat-icon">{icon}</div><div className="feat-title">{t}</div><div className="feat-sub">{s}</div></div>
      ))}
    </div></div>
  );
}

// Guide process: sell your gold in 3 easy steps.
export function ProcessSteps() {
  const steps = [
    ["Visit Our Branch", "Bring your gold, silver or diamond items and one valid photo ID to our South Extension branch — 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. No appointment needed."],
    ["Get Your Gold Evaluated", "We test purity on the German Karat Meter in front of you, weigh the item at the counter, and give you a fair, transparent price at the day's market rate — the full calculation explained."],
    ["Receive Instant Payment", "Accept our offer and get paid in the same visit via cash, cheque or bank transfer, with a proper receipt. If you don't accept, you take your items back — free, no obligation."],
  ];
  return (
    <div className="process-steps">
      {steps.map(([t, d], i) => (
        <div className="p-step" key={i}><div className="p-num">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>
      ))}
    </div>
  );
}

// export function AreasSection({ title = "Areas We Serve — One Branch in South Extension", desc = null } = {}) {
//   return (
//     <section className="sec">
//       <div className="ctr">
//         <div className="eyebrow">Areas We Serve</div>
//         <h2 className="sec-title">{title}</h2>
//         <p className="sec-desc">{desc || (<>We have <strong>one branch</strong> — in South Extension. Customers travel to us from these areas for German Karat Meter testing, a transparent valuation and instant payment.</>)}</p>
//         {AREAS.length === 0 ? (
//           <EmptyState icon="📍" title="Areas coming soon" text="Call us to check how to reach our South Extension branch." />
//         ) : (
//         <div className="buy-cards">
//           {AREAS.map(([u, n]) => (
//             <div className="buy-card" key={u}>
//               <div className="buy-card-icon">📍</div>
//               <div><h3>Gold Buyer for {n}</h3><p>Customers from {n} visit our single South Extension branch — free purity testing and instant payment.</p><a href={"/" + u}>View details →</a></div>
//             </div>
//           ))}
//         </div>)}
//       </div>
//     </section>
//   );
// }

export function AreasSection({
  title = "Serving Customers Across South Delhi",
  desc = "Visit our South Extension Part I branch for free gold purity testing, transparent valuation and convenient payment options.",
} = {}) {
  const [showAll, setShowAll] = React.useState(false);

  const visibleAreas = showAll ? AREAS : AREAS.slice(0, 12);

  return (
    <section className="areas-showcase">
      <div className="ctr">

        <div className="areas-heading">
          <h2>{title}</h2>
          <p>{desc}</p>
        </div>

        <div className="areas-grid">
          {visibleAreas.map(([u, n]) => (
            <a className="area-location" href={"/" + u} key={u}>
              <span className="area-pin">📍</span>
              <span className="area-name">{n}</span>
              <span className="area-arrow">›</span>
            </a>
          ))}
        </div>

        {AREAS.length > 12 && (
          <div className="areas-toggle-wrap">
            <button
              className="areas-toggle"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less Areas" : "View All Areas We Serve"}
              <span className={showAll ? "rotate-arrow" : ""}>⌄</span>
            </button>
          </div>
        )}

        <div className="areas-branch">
          <div className="branch-info">
            <span className="branch-pin">📍</span>
            <strong>Visit Our Only Branch</strong>
            <span className="branch-divider"></span>
            <span className="branch-address">
              South Extension Part I, New Delhi
            </span>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="branch-directions"
          >
            Get Directions
          </a>
        </div>

      </div>
    </section>
  );
}


const SERVICE_CARDS = [
  ["sell-gold", "🥇", "Cash Against Gold", "Sell gold jewellery — with or without hallmark or bill, old, new or broken — valued at the day's market rate."],
  ["sell-silver", "🥈", "Cash For Silver", "Silver jewellery, utensils, articles and coins weighed in front of you and valued transparently."],
  ["sell-diamonds", "💎", "Cash For Diamond", "Diamond rings, solitaires and set jewellery evaluated carefully by trained staff."],
  ["sell-coins", "🪙", "Gold & Silver Coins", "Gold and silver coins — investment, temple and commemorative — valued by weight, purity and the day's rate."],
  ["release-pledged-gold", "🔓", "Release Pledged Gold", "Gold pledged against a loan? We help you settle, release it and keep the difference."],
  ["gold-rate-today", "📈", "Gold Rate Today", "How today's rate is set — and how your payout is calculated from it. Call for today's live rate."],
];

export function ServicesSection() {
  return (
    <section className="sec">
      <div className="ctr">
        <div className="eyebrow">What We Buy</div>
        <h2 className="sec-title">Sell Gold, Silver, Diamonds &amp; Coins</h2>
        <div className="buy-cards">
          {SERVICE_CARDS.map(([u, icon, t, d]) => (
            <div className="buy-card" key={u}>
              <div className="buy-card-icon">{icon}</div>
              <div><h3>{t}</h3><p>{d}</p><a href={"/" + u}>View details →</a></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Special coded hero (reference: /sell-gold Cash Against Gold). Per-page
// content comes via `hero`; every default below is the sell-gold original,
// so the reference page renders byte-identically.
const SG_FEATURES = [
  ["M8 3H5a2 2 0 0 0-2 2v3 M16 3h3a2 2 0 0 1 2 2v3 M21 16v3a2 2 0 0 1-2 2h-3 M8 21H5a2 2 0 0 1-2-2v-3 M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0", "German Karat Meter Testing"],
  ["M12 3v18 M4 21h16 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z", "Transparent Valuation"],
  ["M13 2L3 14h8l-1 8 11-13h-8z", "Instant Payment"]
];
const SG_TRUST = [
  ["M12 2l9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6z M8 12l3 3 5-6", "Free Purity Testing", "On German Karat Meter"],
  ["M12 3v18 M4 21h16 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z", "Fair & Transparent Pricing", "Based on today's market rate"],
  ["M3 6h16a2 2 0 0 1 2 2v12H3a2 2 0 0 1-2-2V6l15-4v4 M21 10h-6v6h6 M17 13h1", "Instant Payment", "Cash, Cheque or Bank Transfer"],
  ["M2 10l5-5 5 3 5-3 5 5-5 7-5 3-5-3z M8 12l4-4 M12 14l4 4", "No Obligation to Sell", "Get a free valuation first"]
];

export function ServiceHero({ h1, intro, bullets, formOptions, sellGold = false, hero = null }) {

  if (sellGold || hero) {
    const bg = (hero && hero.bg) || "/images/sell-gold-jewellery-bg.webp";
    const features = (hero && hero.features) || SG_FEATURES;
    const trust = (hero && hero.trust) || SG_TRUST;
    return (
      <>
        <style>{`
          .bgb-sg-hero {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            background: #390709;
            color: #fff9ef;
          }

          .bgb-sg-hero::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background-image:
              linear-gradient(90deg,
                #390709 0%,
                rgba(57,7,9,.97) 24%,
                rgba(57,7,9,.65) 40%,
                rgba(57,7,9,.06) 64%,
                rgba(57,7,9,.35) 100%),
              none;
            background-size: cover, auto 115%;
            background-position: center, right center;
            background-repeat: no-repeat;
          }

          .bgb-sg-inner {
            max-width: 1600px;
            margin: auto;
            padding: 65px 4%;
            min-height: 650px;
            display: grid;
            grid-template-columns: minmax(0,1.3fr) minmax(0,.85fr);
            gap: clamp(35px,19vw,290px);
            align-items: center;
            box-sizing: border-box;
          }

          .bgb-sg-location {
            color: #fff1dd;
            font-size: 15px;
            letter-spacing: 2px;
            text-transform: uppercase;
            padding-bottom: 12px;
            border-bottom: 1px solid #b78337;
            margin-bottom: 25px;
          }

          .bgb-sg-tag {
            color: #ffd36a;
            font-size: clamp(15px,1.5vw,23px);
            font-weight: 700;
            margin-bottom: 16px;
          }

          .bgb-sg-hero h1 {
            color: #fffaf1;
            font-family: Georgia, serif;
            font-size: clamp(40px,4.5vw,74px);
            line-height: 1.05;
            font-weight: 700;
            margin: 0 0 20px;
          }

          .bgb-sg-gold {
            color: #ffca53;
          }

          .bgb-sg-slogan {
            font-size: clamp(22px,2.5vw,38px);
            font-weight: 700;
            font-style: italic;
            color: #ffce61;
            margin-bottom: 18px;
          }

          .bgb-sg-description {
            color: #fff8ee;
            font-size: clamp(16px,1.3vw,20px);
            line-height: 1.6;
            margin: 0 0 28px;
          }

          .bgb-sg-features {
            display: grid;
            grid-template-columns: repeat(3,1fr);
            margin: 25px 0 34px;
          }

          .bgb-sg-feature {
            text-align: center;
            padding: 5px 12px;
            border-right: 1px solid #94622f;
            color: #fff;
            font-size: 15px;
            line-height: 1.4;
            font-weight: 600;
          }

          .bgb-sg-feature:last-child {
            border-right: 0;
          }

          .bgb-sg-feature svg {
            display: block;
            margin: 0 auto 10px;
            color: #ffd05a;
          }

          .bgb-sg-buttons {
            display: flex;
            gap: 14px;
            flex-wrap: wrap;
          }

          .bgb-sg-buttons a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 16px 22px;
            border-radius: 12px;
            font-size: 15px;
            font-weight: 700;
            text-decoration: none;
            transition: transform .2s ease;
          }

          .bgb-sg-buttons a:hover {
            transform: translateY(-2px);
          }

          .bgb-sg-call {
            background: linear-gradient(135deg,#ffd36c,#dfa01a);
            color: #260b05;
            border: 1px solid #ffcf60;
          }

          .bgb-sg-whatsapp {
            background: #123918;
            color: #ffffff;
            border: 2px solid #76d84c;
          }

          .bgb-sg-form {
            width: 100%;
            max-width: none;
            min-width: 0;
            display: block;
            box-sizing: border-box;
            background: #fff3df;
            border: 3px solid #eeb435;
            border-radius: 22px;
            padding: 4px;
            color: #36100b;
            box-shadow: 0 15px 45px rgba(0,0,0,.3);
          }

          .bgb-sg-form > * {
            width: 100%;
            max-width: none;
            margin: 0;
            box-sizing: border-box;
          }

          .bgb-sg-trust {
            background: #fbefdc;
            padding: 30px 4%;
          }

          .bgb-sg-trust-grid {
            display: grid;
            grid-template-columns: repeat(4,1fr);
            max-width: 1550px;
            margin: auto;
          }

          .bgb-sg-trust-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 10px 20px;
            border-right: 1px solid #ddc6a0;
            color: #37160c;
          }

          .bgb-sg-trust-item:last-child {
            border-right: 0;
          }

          .bgb-sg-trust-item svg {
            color: #b87c0e;
            flex-shrink: 0;
          }

          .bgb-sg-trust-item strong {
            display: block;
            font-size: 17px;
            margin-bottom: 4px;
          }

          .bgb-sg-trust-item small {
            font-size: 13px;
            line-height: 1.5;
          }

          @media(max-width:1100px) {
            .bgb-sg-inner {
              gap: 45px;
            }

            .bgb-sg-trust-grid {
              grid-template-columns: repeat(2,1fr);
              gap: 15px 0;
            }

            .bgb-sg-trust-item:nth-child(2) {
              border-right: 0;
            }
          }

          @media(max-width:767px) {
            .bgb-sg-inner {
              grid-template-columns: 1fr;
              padding: 35px 20px;
              gap: 30px;
              min-height: auto;
            }

            .bgb-sg-hero::before {
              background-image:
                linear-gradient(rgba(57,7,9,.87),rgba(57,7,9,.72)),
                none;
              background-size: cover;
              background-position: center;
            }

            .bgb-sg-location {
              font-size: 11px;
              letter-spacing: 1.5px;
            }

            .bgb-sg-hero h1 {
              font-size: clamp(34px,9vw,48px);
            }

            .bgb-sg-feature {
              font-size: 12px;
              padding: 5px;
            }

            .bgb-sg-buttons a {
              flex: 1 1 auto;
              font-size: 13px;
              padding: 13px 12px;
            }

            .bgb-sg-trust {
              padding: 20px 12px;
            }

            .bgb-sg-trust-item {
              padding: 10px;
              gap: 8px;
              align-items: flex-start;
            }

            .bgb-sg-trust-item svg {
              width: 28px;
              height: 28px;
            }

            .bgb-sg-trust-item strong {
              font-size: 12px;
            }

            .bgb-sg-trust-item small {
              font-size: 11px;
            }
          }
        `}</style>
<style>{`
.bgb-sg-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #390709;
}

.bgb-sg-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  background-image:
    linear-gradient(
      90deg,
      rgba(57,7,9,.96) 0%,
      rgba(57,7,9,.85) 25%,
      rgba(57,7,9,.42) 40%,
      rgba(57,7,9,0) 58%,
      rgba(57,7,9,.08) 100%
    ),
    url("${bg}");

  background-size: cover, cover;
  background-position: center, center 52%;
  background-repeat: no-repeat;
}

.bgb-sg-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: none;
  min-height: 700px;
  padding: 60px 4%;
  display: grid;
  grid-template-columns: minmax(0,42%) minmax(0,28%);
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  box-sizing: border-box;
}

.bgb-sg-hero h1 {
  font-size: clamp(38px,4.6vw,72px);
  line-height: 1.05;
}

.bgb-sg-form {
  position: relative;
  z-index: 2;
  width: 100%;
  background: #fff3df;
  border: 3px solid #eeb435;
  border-radius: 24px;
}

.bgb-sg-buttons {
  position: relative;
  z-index: 2;
}

.bgb-sg-buttons a {
  cursor: pointer;
  pointer-events: auto;
}

.bgb-sg-trust {
  background: #fbefdc;
}

@media(max-width:1100px) {
  .bgb-sg-inner {
    grid-template-columns: minmax(0,52%) minmax(0,36%);
    min-height: 620px;
  }
}

@media(max-width:767px) {
  .bgb-sg-inner {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 35px 20px;
    gap: 30px;
  }

  .bgb-sg-hero::before {
    background-image:
      linear-gradient(
        rgba(57,7,9,.78),
        rgba(57,7,9,.65)
      ),
      url("${bg}");

    background-size: cover;
    background-position: center;
  }

  .bgb-sg-hero h1 {
    font-size: 38px;
  }

  .bgb-sg-form {
    max-width: 100%;
  }
}
`}</style>
        <section className="bgb-sg-hero" id="hero">
          <div className="bgb-sg-inner">

            <div className="bgb-sg-content">

              <div className="bgb-sg-location">
                {(hero && hero.location) || "📍 South Extension, New Delhi"}
              </div>

              <div className="bgb-sg-tag">
                {(hero && hero.tag) || "SELL YOUR GOLD WITH CONFIDENCE"}
              </div>

              {hero && hero.h1 ? (
                <h1>
                  {hero.h1.pre} <span className="bgb-sg-gold">{hero.h1.gold}</span>
                  <br />
                  {hero.h1.post}
                </h1>
              ) : (
              <h1>
                Cash Against <span className="bgb-sg-gold">Gold</span>
                <br />
                in Delhi
              </h1>
              )}

              <div className="bgb-sg-slogan">
                {(hero && hero.slogan) || "Your Gold. Its True Value."}
              </div>

              <p className="bgb-sg-description">
                {(hero && hero.description) || "Turn your old, unused or broken gold jewellery into money with free purity testing, transparent valuation and instant payment options at our South Extension branch."}
              </p>

              <div className="bgb-sg-features">
                {features.map(([path, label], i) => (
                  <div className="bgb-sg-feature" key={i}>
                    <svg
                      width="42"
                      height="42"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={path} />
                    </svg>
                    {label}
                  </div>
                ))}
              </div>

              <div className="bgb-sg-buttons">

                <a
                  className="bgb-sg-call"
                  href={`tel:${PHONE}`}
                >
                  ☎ &nbsp; Call Now: {PHONE_D}
                </a>

               <a
  className="bgb-sg-whatsapp"
  href={WA}
  target="_blank"
  rel="noopener noreferrer"
  style={{ gap: "10px", fontSize: "18px" }}
>
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#86e568"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a9 9 0 0 1-13.4 7.9L3 21l1.6-4.6A9 9 0 1 1 21 11.5Z" />
    <path d="M8 7c-1 0-2 1-1.5 3 1 4 4.5 6.5 7 6.5 1.5 0 2.5-1 2.5-2l-3-1.5-1 1c-2-1-3-2-4-4l1-1Z" />
  </svg>
  WhatsApp Us
</a>

              </div>

            </div>

            <div className="hero-right bgb-sg-form">
              <HeroForm options={formOptions} />
            </div>

          </div>
        </section>

        <section className="bgb-sg-trust">
          <div className="bgb-sg-trust-grid">

            {trust.map(([path, title, sub], i) => (
              <div className="bgb-sg-trust-item" key={i}>

                <svg
                  width="43"
                  height="43"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={path} />
                </svg>

                <div>
                  <strong>{title}</strong>
                  <small>{sub}</small>
                </div>

              </div>
            ))}

          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="hero" id="hero">
        <div className="hero-inner">

          <div className="hero-left">

            <div className="hero-tag">
              📍 South Extension, New Delhi
            </div>

            <h1
              className="hero-title"
              style={{ fontSize: "42px", lineHeight: "1.15" }}
            >
              {h1}
            </h1>

            <p className="hero-subtitle">{intro}</p>

            <ul className="hero-bullets">
              {bullets.slice(0, 3).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            <div className="hero-btns">

              <a className="btn-gold" href={`tel:${PHONE}`}>
                📞 Call {PHONE_D}
              </a>

              <a
                className="btn-outline"
                href={WA}
                target="_blank"
                rel="noreferrer"
              >
                💬 WhatsApp Us
              </a>

            </div>
          </div>

          <div className="hero-right">
            <HeroForm options={formOptions} />
          </div>

        </div>
      </section>

      <TrustStrip />
    </>
  );
}

// Gold value calculator — client-side estimate only. No rate is prefilled:
// the visitor types the day's pure-gold buying rate (or calls us for it).
const PURITIES = [["14K", 58.3], ["18K", 75], ["20K", 83.3], ["22K", 91.6], ["24K", 99.9]];
const inr = (n) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function GoldCalculator() {
  const [gross, setGross] = useState("");
  const [nonGold, setNonGold] = useState("");
  const [karat, setKarat] = useState("22K");
  const [custom, setCustom] = useState("");
  const [rate, setRate] = useState("");
  const [deduct, setDeduct] = useState("");
  const [, setTried] = useState(false);

  const g = parseFloat(gross) || 0;
  const ng = parseFloat(nonGold) || 0;
  const r = parseFloat(rate) || 0;
  const d = parseFloat(deduct) || 0;
  const purity = custom !== "" && !isNaN(parseFloat(custom))
    ? Math.min(100, Math.max(0, parseFloat(custom)))
    : (PURITIES.find(([k]) => k === karat) || PURITIES[3])[1];
  const net = Math.max(0, g - ng);
  const valid = g > 0 && r > 0;
  const metalValue = net * (purity / 100) * r;
  const netValue = Math.max(0, metalValue - d);
  const dash = "—";

  return (
    <div className="calc-wrap">
      <div className="calc-card">
        <h3>Enter Your Jewellery Details</h3>
        <div className="calc-field">
          <label htmlFor="calc-gross">Gross jewellery weight (grams)</label>
          <input id="calc-gross" type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 20"
            value={gross} onChange={(e) => setGross(e.target.value)} />
        </div>
        <div className="calc-field">
          <label htmlFor="calc-nongold">Non-gold component weight — stones, enamel etc. (grams)</label>
          <input id="calc-nongold" type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 1.5"
            value={nonGold} onChange={(e) => setNonGold(e.target.value)} />
          <div className="hint">Stones, enamel and other non-gold parts are not paid as gold; set diamonds are valued separately at the counter.</div>
        </div>
        <div className="calc-field">
          <label>Gold purity</label>
          <div className="purity-btns" role="group" aria-label="Gold purity">
            {PURITIES.map(([k]) => (
              <button type="button" key={k} className={karat === k && custom === "" ? "active" : ""}
                onClick={() => { setKarat(k); setCustom(""); }}>{k}</button>
            ))}
          </div>
        </div>
        <div className="calc-field">
          <label htmlFor="calc-custom">Custom purity % (optional — overrides buttons above)</label>
          <input id="calc-custom" type="number" min="0" max="100" step="0.1" inputMode="decimal" placeholder="e.g. 87.5"
            value={custom} onChange={(e) => setCustom(e.target.value)} />
        </div>
        <div className="calc-field">
          <label htmlFor="calc-rate">Pure-gold (24K) buying rate per gram (₹) — enter today's rate</label>
          <input id="calc-rate" type="number" min="0" step="0.01" inputMode="decimal" placeholder="Ask us for today's buying rate"
            value={rate} onChange={(e) => setRate(e.target.value)} />
          <div className="hint">Rates change daily — call or WhatsApp us for today's buying rate, then type it here.</div>
        </div>
        <div className="calc-field">
          <label htmlFor="calc-deduct">Disclosed deductions, if any (₹, optional)</label>
          <input id="calc-deduct" type="number" min="0" step="0.01" inputMode="decimal" placeholder="0"
            value={deduct} onChange={(e) => setDeduct(e.target.value)} />
        </div>
        <button type="button" className="btn-gold" style={{ width: "100%" }} onClick={() => setTried(true)}>Calculate Estimate</button>
      </div>
      <div className="calc-card" aria-live="polite">
        <h3>Your Estimate Breakdown</h3>
        <div className="bd-row"><span>Net metal weight</span><span>{valid ? net.toFixed(2) + " g" : dash}</span></div>
        <div className="bd-row"><span>Purity applied</span><span>{valid ? purity.toFixed(1) + "%" : dash}</span></div>
        <div className="bd-row"><span>Estimated metal value</span><span>{valid ? inr(metalValue) : dash}</span></div>
        <div className="bd-row"><span>Less: deductions</span><span>{valid ? inr(d) : dash}</span></div>
        <div className="bd-total"><span>Estimated net value</span><span>{valid ? inr(netValue) : dash}</span></div>
        <p className="calc-disclaimer">This is an indicative estimate only. The final offer depends on professional purity testing, actual weight, applicable buying rate and disclosed deductions.</p>
        <a className="btn-maroon" href="#enquire">Get an Accurate Gold Valuation</a>
      </div>
    </div>
  );
}

// Extended homepage enquiry form — item type, approx. weight, preferred
// contact method and message all travel inside the item string, so the send
// still goes through the SAME single EmailJS path (makeSubmitHandler).
export function ValuationForm() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => {
    const parts = [f.item.value];
    if (f.weight && f.weight.value) parts.push("Approx weight: " + f.weight.value + " g");
    if (f.contactMethod) parts.push("Preferred contact: " + f.contactMethod.value);
    if (f.message && f.message.value.trim()) parts.push("Message: " + f.message.value.trim());
    return parts.join(" | ");
  }, setStatus);
  return (
    <div className="hero-form-card" id="valuation-form-card">
      <div className="hf-head">
        <h2>Request a Free Valuation</h2>
        <p>Tell us what you're selling — we'll call you back with today's rate.</p>
      </div>
      <form className="hero-form" id="valuation-form" onSubmit={onSubmit}>
        <div className="form-2col">
          <label className="vf-label">Full name *
            <input type="text" name="name" placeholder="Your full name" required />
          </label>
          <label className="vf-label">Mobile number (10-digit) *
            <input type="tel" name="phone" placeholder="10-digit mobile number" required pattern="[0-9]{10}" maxLength="10" />
          </label>
        </div>
        <div className="form-2col">
          <label className="vf-label">Item type *
          <select name="item" required defaultValue="">
            <option value="" disabled>Select item type</option>
            <option>Gold Jewellery</option>
            <option>Silver Items</option>
            <option>Diamond Jewellery</option>
            <option>Gold / Silver Coins</option>
            <option>Pledged Gold Release</option>
            <option>Other</option>
          </select>
          </label>
          <label className="vf-label">Approx weight (grams, optional)
            <input type="number" name="weight" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 20" />
          </label>
        </div>
        <label className="vf-label">Preferred contact method *
          <select name="contactMethod" defaultValue="Phone Call" required>
            <option>Phone Call</option>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </label>
        <label className="vf-label">Message (optional)
          <textarea name="message" placeholder="Anything we should know?" rows="3"></textarea>
        </label>
        <label className="consent-row">
          <input type="checkbox" name="consent" required />
          <span>I agree to be contacted by Bharat Gold Buyer about my enquiry by phone, WhatsApp or email. *</span>
        </label>
        <button type="submit" className="btn-gold" style={{ width: "100%" }}>Request Free Valuation</button>
        <p className="form-note" id="valuation-form-status"><EnquiryStatus status={status} defaultText="No spam — we'll only contact you about your enquiry." /></p>
      </form>
    </div>
  );
}

export { CORE_FAQS };
export { MAPS_URL };
export { IMG };
