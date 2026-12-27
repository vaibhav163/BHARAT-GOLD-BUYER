import React, { useEffect, useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// /about-us recreated from the owner's 9 design-reference images (preview
// build): REAL coded sections — real text/cards/buttons/carousel/form,
// photos only cropped photo areas from the references (ab-*.webp, no baked
// text). Callback form submits through the existing enquiry path (Bharat's
// own EmailJS). Review data copied verbatim from
// src/components/ReviewsCarousel.jsx REVIEWS (component itself not reused —
// this page needs the left-copy + 3-card layout from the reference).

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Bharat+Gold+Buyer/@28.5691322,77.2257865,17z/data=!4m8!3m7!1s0x390ce35a1d470653:0x24fca5337846f7e8!8m2!3d28.5691322!4d77.2257865!9m1!1b1!16s%2Fg%2F11y020ycc7";

// Exact REVIEWS data from ReviewsCarousel.jsx, ordered so the carousel opens
// centred on Rakshit Tokas with Gautam Khatik left and Shivam Kaushik right,
// as in the reference. Display names title-cased for those three (reference);
// the other three kept verbatim.
const REVIEWS = [
  { name: "Gautam Khatik", text: "Great services" },
  { name: "Rakshit Tokas", text: "It was great got good amount of my product" },
  { name: "Shivam Kaushik", text: "Best experience hassle free payment" },
  { name: "Ravi Sharma", text: "Gave best price of my silver jewellery very polite staff and instant payment of my silver jewellery" },
  { name: "kushal verma", text: "I visited bharat gold buyer recently in south extension they provide highest valution in near by area and very polite staff and they provide instant payment in 5 minuts . I really recommend every one to visit Bharat Gold Buyer" },
  { name: "Ashish Kumar", text: "Very good service and staff members behaviour is good. I am fully satisfied and they provide maximum valuation of my gold." },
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
const LockIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);
// line icons (stroke = currentColor, sized by CSS)
const TargetIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="13" r="8" /><circle cx="11" cy="13" r="4.5" /><circle cx="11" cy="13" r="1" fill="currentColor" /><path d="M11 13 20 4M16.5 4H20v3.5" /></svg>
);
const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5v1.6M5.6 4l.9 1.4M18.4 4l-.9 1.4" /></svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8" /></svg>
);
const ShieldGemIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 2.5v5c0 4.8-3 8.3-7 10.5C8 18.8 5 15.3 5 10.5v-5L12 3z" /><path d="M8.5 9.5 12 7l3.5 2.5L12 15 8.5 9.5zM8.5 9.5h7M12 7v8" /></svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" /></svg>
);
const HandsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 20c-2.5-2-4-5-4-9V7.5C3 6 4.8 5.4 5.7 6.6L8 10l1.5 4.5M17 20c2.5-2 4-5 4-9V7.5c0-1.5-1.8-2.1-2.7-.9L16 10l-1.5 4.5M7 20h10" /></svg>
);
const ReceiptIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21V3z" /><path d="M9 8h6M9 12h6M9 16h4" /></svg>
);
const ScanIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" /><path d="M8 15h8l1.6 3H6.4L8 15zM9.5 15l1-2.5h3l1 2.5" /></svg>
);
const DocCheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3z" /><path d="M14 3v4h4M9 10h5M9 14h3" /><circle cx="16.5" cy="17" r="3.4" fill="#fdf6e9" /><path d="m15.2 17 1 1 1.8-1.9" /></svg>
);

const Divider = () => (
  <div className="ab-divider" aria-hidden="true"><span></span><i>◆</i><span></span></div>
);

const MVV = [
  {
    img: "/images/ab-mission.webp", w: 498, h: 230, Icon: TargetIcon, title: "Our Mission",
    alt: "Gold bangles and a diamond ring on a maroon velvet tray beside a jeweller's loupe",
    text: "To make selling gold, silver and diamonds simple and transparent, helping customers understand the value of their belongings before making a decision.",
  },
  {
    img: "/images/ab-vision.webp", w: 512, h: 230, Icon: EyeIcon, title: "Our Vision",
    alt: "Bharat Gold Buyer branch counter with customer chairs and a tray of gold bangles",
    text: "To become a preferred gold buying destination in Delhi by creating thoughtful, reliable and customer-focused experiences.",
  },
  {
    img: "/images/ab-values.webp", w: 502, h: 230, Icon: HandshakeIcon, title: "Our Values",
    alt: "Customer and Bharat Gold Buyer team member across the counter with a tray of gold bangles",
    text: "Honesty in communication, transparency in valuation and respect for every customer guide the way we work.",
  },
];

const PROMISES = [
  { Icon: ShieldGemIcon, title: "Non-Destructive Testing", text: "Our Karat Meter testing requires no acid, no scratching and no melting." },
  { Icon: ScaleIcon, title: "Complete Transparency", text: "See the purity, the weight and the applicable rate. We explain the valuation clearly." },
  { Icon: HandsIcon, title: "No Obligation to Sell", text: "If the offer does not suit you, take your jewellery back free of charge." },
  { Icon: ReceiptIcon, title: "Instant Payment & Receipt", text: "Receive payment and a proper receipt after accepting the offer and completing verification." },
];

const TECH_ROWS = [
  { Icon: ScanIcon, title: "Non-Destructive Purity Testing", text: "Understand the gold content without acid or scratching during Karat Meter testing." },
  { Icon: ScaleIcon, title: "Precision Weight Measurement", text: "See the weight of your jewellery during evaluation." },
  { Icon: DocCheckIcon, title: "Clearly Explained Valuation", text: "Review the calculation and applicable deductions before you accept." },
];

const BUY = [
  { img: "/images/ab-buy-gold.webp", alt: "Gold necklaces, bangle and jhumka earrings on maroon velvet", title: "Gold Jewellery", sub: "Old, unused and broken gold ornaments.", cta: "Sell Gold", href: "/sell-gold" },
  { img: "/images/ab-buy-silver.webp", alt: "Silver bowl, utensils, necklace and jhumka earrings", title: "Silver Articles", sub: "Silver jewellery, utensils and more.", cta: "Sell Silver", href: "/sell-silver" },
  { img: "/images/ab-buy-diamond.webp", alt: "Diamond stud earrings, solitaire ring and pendant on dark velvet", title: "Diamond Jewellery", sub: "Solitaires, rings and diamond sets.", cta: "Sell Diamonds", href: "/sell-diamonds" },
  { img: "/images/ab-buy-coins.webp", alt: "Gold and silver coins with gold and silver bars", title: "Gold & Silver Coins", sub: "Precious metal coins and bars for evaluation.", cta: "Sell Coins", href: "/sell-coins" },
];

const AREAS = [
  ["Delhi", "/gold-buyer-in-delhi"],
  ["South Delhi", "/sell-gold-in-south-delhi"],
  ["South Extension", "/gold-buyer-in-south-extension"],
  ["Lajpat Nagar", "/gold-buyer-in-lajpat-nagar"],
  ["Defence Colony", "/gold-buyer-in-defence-colony"],
  ["Greater Kailash", "/gold-buyer-in-greater-kailash"],
  ["Hauz Khas", "/gold-buyer-in-hauz-khas"],
  ["Saket", "/gold-buyer-in-saket"],
  ["Green Park", "/gold-buyer-in-green-park"],
  ["Kalkaji", "/gold-buyer-in-kalkaji"],
];

function ReviewsCarouselAbout() {
  const [active, setActive] = useState(1); // centred on Rakshit Tokas, as in the reference
  const [paused, setPaused] = useState(false);
  const go = (i) => {
    setPaused(true);
    setActive(((i % REVIEWS.length) + REVIEWS.length) % REVIEWS.length);
  };
  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % REVIEWS.length), 5000);
    return () => clearInterval(t);
  }, [paused]);
  const shown = [-1, 0, 1].map((off) => {
    const idx = ((active + off) % REVIEWS.length + REVIEWS.length) % REVIEWS.length;
    return { ...REVIEWS[idx], idx, centre: off === 0 };
  });
  return (
    <div className="ab-rev-carousel">
      <div className="ab-rev-track">
        {shown.map((r) => (
          <article key={r.idx} className={"ab-rev-card" + (r.centre ? " ab-rev-centre" : "")}
            aria-hidden={!r.centre}>
            <div className="ab-rev-ava" aria-hidden="true">{r.name.trim()[0].toUpperCase()}</div>
            <h3 className="ab-rev-name">{r.name}</h3>
            <div className="ab-rev-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p className="ab-rev-text">“{r.text}”</p>
            <p className="ab-rev-src">Google Reviews</p>
          </article>
        ))}
      </div>
      <div className="ab-rev-nav">
        <button type="button" className="ab-rev-arrow" aria-label="Previous review" onClick={() => go(active - 1)}>‹</button>
        <div className="ab-rev-dots">
          {REVIEWS.map((r, i) => (
            <button key={r.name} type="button" className={"ab-rev-dot" + (i === active ? " on" : "")}
              aria-label={"Show review by " + r.name} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="ab-rev-arrow" aria-label="Next review" onClick={() => go(active + 1)}>›</button>
      </div>
    </div>
  );
}

function CallbackForm() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(
    (form) => (form.item.value ? form.item.value + " — callback request (About page)" : "Callback request (About page)"),
    setStatus
  );
  return (
    <form className="ab-form-card" id="ab-callback" onSubmit={onSubmit}>
      <h2>Request a Callback</h2>
      <p className="ab-form-sub">Have a question? Let us call you back.</p>
      <label className="ab-field">Full Name
        <input id="ab-callback-name" type="text" name="name" placeholder="Enter your name" autoComplete="name" required />
      </label>
      <label className="ab-field">Mobile Number
        <input type="tel" name="phone" placeholder="Enter 10-digit mobile number" autoComplete="tel-national"
          inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
      </label>
      <label className="ab-field">What would you like to sell?
        <select name="item" defaultValue="">
          <option value="">Select item (optional)</option>
          <option>Gold Jewellery</option>
          <option>Silver Articles</option>
          <option>Diamond Jewellery</option>
          <option>Gold &amp; Silver Coins</option>
          <option>Other</option>
        </select>
      </label>
      <label className="ab-consent">
        <input type="checkbox" required />
        <span>I agree to be contacted about my enquiry.</span>
      </label>
      <button type="submit" className="dl-btn-gold ab-form-btn">Request a Callback</button>
      <p className="ab-form-note"><LockIcon /> No obligation to sell.</p>
      <p className="ab-form-status">
        <EnquiryStatus status={status} defaultText="" />
      </p>
    </form>
  );
}

export default function AboutPageNew() {
  return (
    <div className="dl-page ab-page">
      {/* 1. HERO */}
      <section className="dl-section dl-cream ab-hero">
        <div className="dl-container">
          <nav className="dl-breadcrumb ab-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">About Us</span>
          </nav>
          <div className="ab-hero-grid">
            <div className="ab-hero-copy">
              <h1 className="ab-h1">About Bharat Gold Buyer</h1>
              <p className="ab-tagline">Sona Lao, Paise Pao.</p>
              <p className="ab-hero-text">
                Bharat Gold Buyer is a gold, silver and diamond buying business in
                South Extension, New Delhi. Our purpose is simple: to help customers
                understand the value of their jewellery through professional
                evaluation, transparent pricing and a respectful selling experience.
              </p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href="#ab-journey">Know Our Journey</a>
                <a className="ab-btn-outline" href="/contact">Visit Our Branch</a>
              </div>
              <p className="ab-pin-line"><PinIcon size={19} /> South Extension Part I, New Delhi</p>
            </div>
            <img className="ab-hero-photo" src="/images/ab-hero.webp" width="662" height="604"
              alt="Bharat Gold Buyer team member seated at his desk with a tray of gold bangles and necklace"
              fetchpriority="high" />
          </div>
        </div>
      </section>

      {/* 2. OUR JOURNEY */}
      <section className="dl-section dl-cream ab-journey" id="ab-journey">
        <div className="dl-container ab-split">
          <img className="ab-split-photo" src="/images/ab-journey.webp" width="792" height="640" loading="lazy"
            alt="Customer being shown her gold necklace across the counter at Bharat Gold Buyer" />
          <div className="ab-split-copy">
            <h2 className="dl-h2 ab-rule">Our Journey, Built on Trust</h2>
            <p>
              Bharat Gold Buyer began with a simple belief: customers should
              understand the value of their jewellery before they sell it. Old
              ornaments often carry memories, and selling them deserves a clear and
              respectful experience.
            </p>
            <p>
              At our South Extension branch, we focus on professional testing,
              accurate weighing and explaining each offer. Our journey is about
              making gold selling easier for customers across Delhi, without
              pressure or unnecessary complications.
            </p>
            <p className="ab-italic">Your trust matters as much as your gold.</p>
            <a className="ab-btn-outline" href="#ab-values">Explore Our Values</a>
          </div>
        </div>
      </section>

      {/* 3. MISSION / VISION / VALUES */}
      <section className="dl-section dl-cream" id="ab-values">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Our Mission, Vision &amp; Values</h2>
          <Divider />
          <div className="ab-mvv-grid">
            {MVV.map(({ img, w, h, Icon, title, alt, text }) => (
              <article key={title} className="ab-mvv-card">
                <img src={img} alt={alt} width={w} height={h} loading="lazy" />
                <div className="ab-mvv-body">
                  <h3><span className="ab-mvv-icon"><Icon /></span>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR PROMISE */}
      <section className="ab-promise">
        <img className="ab-promise-edge ab-promise-left" src="/images/ab-promise-left.webp" width="168" height="430"
          alt="" aria-hidden="true" loading="lazy" />
        <img className="ab-promise-edge ab-promise-right" src="/images/ab-promise-right.webp" width="152" height="565"
          alt="" aria-hidden="true" loading="lazy" />
        <div className="dl-container ab-promise-inner">
          <h2 className="dl-h2 dl-center ab-promise-h2">Our Promise to Every Customer</h2>
          <p className="ab-promise-sub">Your jewellery deserves care. Your trust deserves transparency.</p>
          <div className="ab-promise-grid">
            {PROMISES.map(({ Icon, title, text }) => (
              <div key={title} className="ab-promise-col">
                <span className="ab-promise-icon"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY */}
      <section className="dl-section dl-cream">
        <div className="dl-container ab-split ab-tech-split">
          <div className="ab-split-copy">
            <h2 className="dl-h2">Technology That Builds Confidence</h2>
            <p>
              At Bharat Gold Buyer, we use German Karat Meter technology to assess
              gold purity and explain the results. Your jewellery is weighed at the
              counter, and we use the tested purity, net weight and applicable
              buying rate to calculate the purchase offer.
            </p>
            <div className="ab-tech-rows">
              {TECH_ROWS.map(({ Icon, title, text }) => (
                <div key={title} className="ab-tech-row">
                  <span className="ab-tech-icon"><Icon /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="dl-actions ab-tech-actions">
              <a className="dl-btn-gold" href="/gold-purity-testing">Explore Gold Purity Testing</a>
              <a className="ab-underline-link" href="/gold-valuation">Gold Valuation</a>
            </div>
          </div>
          <img className="ab-split-photo" src="/images/ab-tech.webp" width="802" height="640" loading="lazy"
            alt="Gold bangle inside a German Karat Meter purity testing machine at the counter, with weighing scale and tray of jewellery" />
        </div>
      </section>

      {/* 6. WHAT WE BUY */}
      <section className="dl-section dl-cream ab-buy-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">What We Buy</h2>
          <Divider />
          <p className="dl-intro ab-buy-intro">Find the right service for the valuables you wish to sell.</p>
          <div className="ab-buy-grid">
            {BUY.map((it) => (
              <a key={it.title} className="ab-buy-card" href={it.href}>
                <img src={it.img} alt={it.alt} width="370" height="228" loading="lazy" />
                <span className="ab-buy-body">
                  <span className="ab-buy-title">{it.title}</span>
                  <span className="ab-buy-sub">{it.sub}</span>
                  <span className="ab-buy-cta">{it.cta} <span aria-hidden="true">→</span></span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="dl-section dl-cream">
        <div className="dl-container ab-rev-grid">
          <div className="ab-rev-copy">
            <Divider />
            <h2 className="dl-h2">Trusted by Our Customers</h2>
            <p>Hear from customers who visited Bharat Gold Buyer in South Extension, New Delhi.</p>
            <a className="ab-btn-maroon" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
              Read Google Reviews <span aria-hidden="true">→</span>
            </a>
            <a className="ab-underline-link ab-write-review" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
              Write a Review
            </a>
          </div>
          <ReviewsCarouselAbout />
        </div>
      </section>

      {/* 8. LOCAL / AREAS */}
      <section className="dl-section dl-cream">
        <div className="dl-container ab-local-grid">
          <div className="ab-local-copy">
            <h2 className="dl-h2 ab-rule">
              Your Local Gold Buyer in <span className="dl-gold">South Delhi</span>
            </h2>
            <p>
              Located in South Extension Part I, Bharat Gold Buyer welcomes
              customers from across Delhi NCR. Visit our branch for professional
              gold purity testing, transparent valuation and convenient payment
              options.
            </p>
            <div className="ab-branch-card">
              <div className="ab-branch-head">
                <span className="ab-branch-pin"><PinIcon size={34} /></span>
                <div>
                  <h3>Visit Our South Extension Branch</h3>
                  <p>1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003</p>
                </div>
              </div>
              <p className="ab-branch-hours"><ClockIcon size={19} /> Open all 7 days | 10 AM – 8 PM</p>
              <div className="dl-actions">
                <a className="ab-btn-maroon" href={MAPS_URL} target="_blank" rel="noreferrer">
                  Get Directions <span aria-hidden="true">→</span>
                </a>
                <a className="ab-btn-outline" href={`tel:${PHONE}`}>
                  <PhoneIcon size={17} /> Call {PHONE_D}
                </a>
              </div>
            </div>
          </div>
          <div className="ab-areas-card">
            <h3 className="ab-areas-title ab-rule">Areas We Serve</h3>
            <div className="ab-areas-grid">
              {AREAS.map(([name, href]) => (
                <a key={name} className="ab-area-link" href={href}>
                  <PinIcon size={17} /> <span>{name}</span> <span className="ab-area-arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
            <p className="ab-areas-foot">One branch in South Extension, New Delhi.</p>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA + CALLBACK */}
      <section className="ab-cta">
        <div className="dl-container ab-cta-grid">
          <div className="ab-cta-copy">
            <h2 className="dl-h2 dl-h2-light">
              Let’s Help You Know the <span className="dl-gold-bright">True Value</span> of Your Gold
            </h2>
            <p>
              Visit Bharat Gold Buyer in South Extension, New Delhi, for a free gold
              valuation. Our team will explain your options and help you make an
              informed decision, without any pressure to sell.
            </p>
            <div className="dl-actions">
              <a className="dl-btn-wa" href={`tel:${PHONE}`}><PhoneIcon size={18} /> Call {PHONE_D}</a>
              <a className="dl-btn-wa" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </div>
            <p className="dl-call ab-cta-line"><PinIcon size={19} /> South Extension Part I, New Delhi</p>
            <p className="dl-call ab-cta-line"><ClockIcon size={19} /> Open all 7 days | 10 AM – 8 PM</p>
            <img className="ab-cta-photo" src="/images/ab-cta.webp" width="770" height="201" loading="lazy"
              alt="Gold bangles and jhumka earrings on maroon velvet" />
          </div>
          <CallbackForm />
        </div>
      </section>
    </div>
  );
}
