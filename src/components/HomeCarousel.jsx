import React, { useEffect, useRef, useState } from "react";
import { WA, PHONE, PHONE_D } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// Homepage hero carousel (2026-12-22, user design references): 4 REAL coded
// slides — real headings/text/buttons, photo only as the background photo
// area (cropped from the references, no baked-in text). The quote form sits
// OUTSIDE the sliding layer so typed details never reset on slide change,
// and submits through the existing enquiry path (Bharat's own EmailJS).
const SLIDES = [
  {
    tab: "Sell Gold",
    img: "/images/hero-slide-gold.webp",
    alt: "Gold necklace, bangles and jhumka earrings on maroon velvet",
    h1: true,
    line1: "Sell Your Gold",
    line2: "With Confidence",
    text: "Sell old gold, silver and diamond jewellery with free purity testing, transparent valuation and convenient payment options.",
  },
  {
    tab: "Purity Testing",
    img: "/images/hero-slide-testing.webp",
    alt: "Gold bangle being tested in a German Karat Meter purity testing machine",
    line1: "Know the True",
    line2: "Value of Your Gold",
    text: "Get your gold tested with a German Karat Meter. Understand its purity and weight before you decide to sell.",
  },
  {
    tab: "Silver & Diamonds",
    img: "/images/hero-slide-silver.webp",
    alt: "Silver jewellery, diamond ring and earrings with silver coins on maroon velvet",
    line1: "More Than",
    line2: "Just Gold",
    text: "Sell your silver jewellery, diamond ornaments and precious metal coins with professional evaluation and transparent pricing.",
  },
  {
    tab: "Release Pledged Gold",
    img: "/images/hero-slide-pledged.webp",
    alt: "Gold jewellery in a velvet box beside an open padlock and key",
    line1: "Release Your",
    line2: "Pledged Gold",
    text: "Gold pledged against a loan? Talk to us about releasing your jewellery and understanding your selling options.",
  },
];

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" />
  </svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="#25D366" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z" />
  </svg>
);

function HeroQuoteForm() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => f.item.value, setStatus);
  return (
    <div className="hc-card" id="enquire">
      <h2>Get a Free Quote</h2>
      <form onSubmit={onSubmit} id="hero-quote-form">
        <label>Full Name
          <input id="hc-name" type="text" name="name" placeholder="Enter your full name" autoComplete="name" required />
        </label>
        <label>Mobile Number
          <input type="tel" name="phone" placeholder="Enter 10-digit mobile number" autoComplete="tel-national"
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
        <button type="submit">Request a Callback</button>
        <p className="hc-card-note">
          <EnquiryStatus status={status} defaultText="We'll contact you about your enquiry." />
        </p>
      </form>
    </div>
  );
}

export default function HomeCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover / focus inside carousel
  const rootRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing || held) return undefined;
    const t = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(t);
  }, [playing, held, index]);

  const go = (i) => setIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);

  const focusForm = () => {
    const input = document.getElementById("hc-name");
    if (!input) return;
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => input.focus({ preventScroll: true }), 450);
  };

  return (
    <section className="hc" id="hero" aria-roledescription="carousel" aria-label="Bharat Gold Buyer services">
      <div className="hc-main" ref={rootRef}
        onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        {SLIDES.map((s, i) => (
          <div key={s.tab} className={"hc-slide" + (i === index ? " active" : "")} aria-hidden={i !== index}>
            <img className="hc-photo" src={s.img} alt={i === 0 ? s.alt : ""} width="610" height="560"
              fetchpriority={i === 0 ? "high" : undefined} loading={i === 0 ? undefined : "lazy"} />
            <div className="hc-shade" aria-hidden="true"></div>
          </div>
        ))}

        <div className="hc-inner">
          <div className="hc-copywrap">
            {SLIDES.map((s, i) => {
              const Heading = s.h1 ? "h1" : "h2";
              return (
                <div key={s.tab} className={"hc-copy" + (i === index ? " active" : "")}
                  aria-hidden={i !== index} inert={i !== index ? true : undefined}>
                  <p className="hc-loc"><PinIcon /> South Extension, New Delhi</p>
                  <Heading className="hc-title">{s.line1}<br /><span>{s.line2}</span></Heading>
                  <p className="hc-text">{s.text}</p>
                  <div className="hc-actions">
                    <button type="button" className="hc-btn-gold" onClick={focusForm} tabIndex={i === index ? 0 : -1}>
                      Get Free Valuation
                    </button>
                    <a className="hc-btn-wa" href={WA} target="_blank" rel="noreferrer" tabIndex={i === index ? 0 : -1}>
                      <WaIcon /> WhatsApp Us
                    </a>
                  </div>
                  <p className="hc-call">
                    <PhoneIcon /> Call <a href={`tel:${PHONE}`} tabIndex={i === index ? 0 : -1}>{PHONE_D}</a>
                  </p>
                </div>
              );
            })}
          </div>

          <div className="hc-form"><HeroQuoteForm /></div>

          <div className="hc-tabsrow">
            <nav className="hc-tabs" aria-label="Hero slides">
              {SLIDES.map((s, i) => (
                <button key={s.tab} type="button" className={"hc-tab" + (i === index ? " active" : "")}
                  aria-current={i === index ? "true" : undefined} onClick={() => go(i)}>
                  {s.tab}
                </button>
              ))}
            </nav>
            <div className="hc-controls">
              <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)}>‹</button>
              <button type="button" aria-label={playing ? "Pause auto-play" : "Play auto-play"}
                onClick={() => setPlaying((p) => !p)}>{playing ? "❚❚" : "▶"}</button>
              <button type="button" aria-label="Next slide" onClick={() => go(index + 1)}>›</button>
            </div>
          </div>
        </div>
      </div>

      <div className="hc-trust">
        <div className="hc-trust-grid">
          <div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v5.5L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 8.5V3M7.5 14h9" /></svg>
            Free Purity Testing
          </div>
          <div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" /></svg>
            Transparent Valuation
          </div>
          <div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8" /></svg>
            No Obligation to Sell
          </div>
        </div>
      </div>
    </section>
  );
}
