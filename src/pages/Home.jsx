import React from "react";
import { PHONE, PHONE_D, PHONE2_D, WA, EMAIL, HOURS_D, MAPS_URL, IMG, AREAS } from "../config.js";
import { FaqBlock, SkeletonImg, GoldCalculator, ValuationForm } from "../components/Blocks.jsx";
import { HOME_FAQS, BLOGS } from "../data/core.js";

const FEATURES6 = [
  ["🔬", "German Karat Meter Testing"],
  ["🧮", "Free Gold Valuation"],
  ["🏷️", "Transparent Pricing"],
  ["🛡️", "Non-Destructive Testing"],
  ["📅", "Open All 7 Days"],
  ["✓", "No Obligation to Sell"],
];

const STATS6 = [
  ["13", "Areas Served", "Across Delhi — all served from our one South Extension branch"],
  ["21", "Services", "Cash for gold, silver, diamonds, coins & pledged gold release"],
  ["7 Days", "Open Every Week", "Monday to Sunday, 10:00 AM – 8:00 PM"],
  ["3", "Precious Metals We Buy", "Gold · Silver · Diamond"],
  ["5+", "Years of Experience", "Buying gold, silver & diamonds in Delhi"],
  ["2000+", "Customers Served", "Customers served at our South Extension branch"],
];

const BUY6 = [
  ["/images/297d15a0-0e19-4801-b4f1-60b2850275d6.png", "Gold Jewellery", "Necklaces, bangles, rings, chains, earrings and sets — in any condition, old or new.", "/cash-for-gold", "Cash for Gold →"],
  ["/images/909d9e17-4541-4350-aee6-dadd28c52af8.png", "Silver Jewellery & Articles", "Silver jewellery, utensils, pooja articles and other silver items, valued by weight and purity.", "/sell-silver", "Cash for Silver →"],
  ["/images/3c857576-b671-4619-ad4b-8f4a76ae80d1.png", "Diamond Jewellery", "Diamond rings, solitaires, pendants and sets. Diamonds are assessed alongside the gold or platinum setting.", "/sell-diamonds", "Cash for Diamond →"],
  ["/images/c1d59df7-f6af-40d8-9f41-4b0c2c1ef104.png", "Gold & Silver Coins", "Bank, investment, temple and commemorative coins and bars, valued by weight and purity.", "/sell-coins", "Sell Gold & Silver Coins →"],
  ["/images/1baf1028-c8b2-4e8b-b233-7f26f2de6eb4.png", "Broken or Damaged Gold", "Broken chains, single earrings, dented bangles — condition does not matter, the metal does.", "/sell-broken-gold", "Sell Broken Gold Jewellery →"],
  ["/images/d557d525-ba12-4de9-a399-3b34e40c69ca.png", "Pledged Gold Release Assistance", "Gold pledged against a loan? We help you settle, release it and keep the difference.", "/release-pledged-gold", "Release Pledged Gold →"],
];

const GALLERY4 = [
  ["/images/photo-gold2.webp", "Gold jewellery — illustrative"],
  [IMG.silver, "Silver articles — illustrative"],
  [IMG.diamond, "Diamond jewellery — illustrative"],
  [IMG.coins, "Coins we buy — illustrative"],
];

const fmtDate = (d) => {
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toUpperCase();
};

export default function HomePage() {
  const latestBlogs = [...BLOGS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4);
  return (
    <>
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-tag">Trusted Gold Buyer in Delhi</div>
            <h1 className="hero-title">Cash Against <span className="gold">Gold</span>, <span className="gold">Silver</span> &amp; <span className="gold">Diamonds</span> in Delhi</h1>
            <p className="hero-subtitle">
              Turn your unused gold, silver, diamonds and coins into money with professional purity testing, transparent valuation and convenient payment options at our South Extension branch.
            </p>
            <div className="hero-btns">
              <a className="btn-gold" href="#enquire">Get Free Gold Valuation</a>
              <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">Locate Our Branch</a>
              <a className="btn-maroon-solid" href={`tel:${PHONE}`}>Call Now</a>
            </div>
            <div className="hero-checks">
              <span><i>✓</i> Free Purity Testing</span>
              <span><i>✓</i> Transparent Valuation</span>
              <span><i>✓</i> Convenient Payment</span>
              <span><i>✓</i> No Obligation to Sell</span>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-arch">
              <img src="/images/photo-gold2.webp" alt="Gold bars, necklace and bangles with cash — sell gold, silver and diamonds at Bharat Gold Buyer, South Extension, Delhi" width="600" height="700" fetchpriority="high" />
            </div>
            <p className="hero-caption">Illustrative jewellery photograph from the existing website.</p>
          </div>
        </div>
      </section>

      {/* FEATURE STRIP — dark maroon band */}
      <section className="feat-band">
        <div className="ctr feat-band-grid">
          {FEATURES6.map(([icon, t], i) => (
            <div className="feat-band-item" key={i}><div className="feat-band-icon">{icon}</div><div className="feat-band-title">{t}</div></div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="sec" style={{ paddingTop: "44px", paddingBottom: "54px" }}>
        <div className="ctr">
          <div className="stats-grid" style={{ marginTop: 0 }}>
            {STATS6.map(([num, lbl, sub], i) => (
              <div className="stat-card" key={i}><div className="stat-num">{num}</div><div className="stat-lbl">{lbl}</div><div className="stat-sub">{sub}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUY */}
      <section className="sec" style={{ paddingTop: "10px" }}>
        <div className="ctr">
          <div className="eyebrow">What We Buy</div>
          <h2 className="sec-title">We Buy Gold, Silver, Diamonds &amp; Coins</h2>
          <div className="buy-cards cols-3">
            {BUY6.map(([img, t, d, u, link], i) => (
              <div className="buy-card stack" key={i}>
<div className="bc-media"><img src={img} alt={t + " – Bharat Gold Buyer, Delhi"} style={{width:"100%", height:"100%", objectFit:"cover", display:"block"}} /></div>                <div className="bc-body"><h3>{t}</h3><p>{d}</p><a href={u}>{link}</a></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WATCH */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">Watch</div>
          <h2 className="sec-title">Bharat Gold Buyer in Action</h2>
          <p className="sec-desc">Two short films on how selling your gold, silver and diamonds works with us — free purity testing, transparent valuation and payment in the same visit.</p>
          <div className="watch-grid">
            <div className="film-card">
              <div className="film-media">
                <span className="film-tag">Promo Film · 0:12</span>
                <video controls preload="none" poster="/images/photo-gold2.webp" aria-label="Sona Lao, Paise Pao — Bharat Gold Buyer promotional film">
                  <source src="/videos/sona-lao-paise-pao.mp4" type="video/mp4" />
                </video>
                <div className="film-caption">Sona Lao, Paise Pao — turn unused gold into money</div>
              </div>
              <div className="film-body">
                <h3>Sona Lao, Paise Pao</h3>
                <p>Old gold sitting unused? See how Bharat Gold Buyer tests it, values it transparently and pays you — with no obligation to sell.</p>
              </div>
            </div>
            <div className="film-card">
              <div className="film-media">
                <a className="film-poster" href="/process" aria-label="How selling works — 3 simple steps">
                  <img src={IMG.coins} alt="How selling gold works at Bharat Gold Buyer — visit, free testing and valuation, payment in the same visit" loading="lazy" />
                  <span className="film-tag">Promo Film · 0:12</span>
                  <span className="play-badge">▶</span>
                  <span className="film-caption">Step 1 — Walk in any day, 10 AM–8 PM. No appointment needed</span>
                </a>
              </div>
              <div className="film-body">
                <h3>How Selling Works — 3 Simple Steps</h3>
                <p>Visit, get tested and valued free, then decide. Watch the whole process before you visit our South Extension branch.</p>
              </div>
            </div>
          </div>
          <p className="film-note">Promotional films with illustrative jewellery imagery — not footage of our branch or staff. Visit us in South Extension to see the real process.</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec sec-dark" id="about">
        <div className="ctr">
          <div className="eyebrow">About Us</div>
          <h2 className="sec-title">About Bharat Gold Buyer</h2>
          <div className="sell-now-wrap" style={{ marginTop: "28px" }}>
            <div className="img-box">
<SkeletonImg className="skel-fill" src="/images/571bb39c-0cdd-46ac-823b-3008a68c049d.webp" alt="Gold valuation using German Karat Meter at Bharat Gold Buyer in South Extension Delhi" width="500" height="375" />            </div>
            <div>
              <p style={{ fontSize: "15px", color: "var(--body)", lineHeight: "1.8" }}>
                <strong>Sona Lao, Paise Pao.</strong> Bharat Gold Buyer is a trusted gold, silver and diamond buyer at Wazir Nagar, South Extension, Delhi. We help you turn unused jewellery, coins and articles into money — with professional purity testing, a transparent valuation explained in front of you, and convenient payment in the same visit.
              </p>
              <ul className="hero-checks about-checks" style={{ marginTop: "20px" }}>
                <span><i>✓</i> German Karat Meter (XRF) purity testing — non-destructive</span>
                <span><i>✓</i> Valuation calculated and explained in front of you</span>
                <span><i>✓</i> Free testing and valuation, with no obligation to sell</span>
                <span><i>✓</i> Convenient payment by cash, cheque or bank transfer</span>
                <span><i>✓</i> A customer-first approach at a real, visitable South Delhi store</span>
              </ul>
              <div style={{ marginTop: "26px" }}>
                <a className="btn-outline" href="/about">Learn More About Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GOLD VALUE CALCULATOR */}
      <section className="sec" id="calculator">
        <div className="ctr">
          <div className="eyebrow">Gold Value Calculator</div>
          <h2 className="sec-title">Estimate the Value of Your Gold</h2>
          <p className="sec-desc">Enter your jewellery's weight, purity and today's pure-gold buying rate (ask us for today's rate) to estimate its value.</p>
          <GoldCalculator />
        </div>
      </section>

      {/* AREAS WE SERVE */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow">Areas We Serve</div>
          <h2 className="sec-title">One Branch in South Extension — Serving All of Delhi</h2>
          <p className="sec-desc" style={{ maxWidth: "760px" }}>
            Bharat Gold Buyer has a <strong>single physical branch</strong> — in South Extension. The areas below are <strong>areas we serve, not separate branches</strong>: customers travel from across Delhi to our one branch for German Karat Meter testing, a transparent valuation and convenient payment.
          </p>
          <div className="chip-list" style={{ justifyContent: "flex-start", marginTop: "26px" }}>
            {AREAS.slice(0, 13).map(([u, n]) => (
              <a className="chip chip-link" key={u} href={"/" + u}>{n}</a>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">Gallery</div>
          <h2 className="sec-title">A Look at What We Value</h2>
          <div className="gallery-grid cols-4">
            {GALLERY4.map(([src, cap], i) => (
              <figure className="gallery-item" key={i}>
                <div className="g-img"><SkeletonImg src={src} alt={cap + " — Bharat Gold Buyer, South Extension, Delhi"} className="skel-fill" /></div>
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a className="btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">View Reviews on Google</a>
            <a className="btn-outline" href="/gallery">View the Full Gallery</a>
          </div>
        </div>
      </section>

      {/* FIND OUR SHOP */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow">Find Our Shop</div>
          <h2 className="sec-title">Bharat Gold Buyer — South Extension</h2>
          <div className="location-wrap" style={{ marginTop: "28px" }}>
            <div className="loc-info">
              <div className="loc-rows">
                <div className="loc-row"><strong>Address</strong><span>1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003</span></div>
                <div className="loc-row"><strong>Hours</strong><span>Monday to Sunday — {HOURS_D} (Open All 7 Days)</span></div>
                <div className="loc-row"><strong>Phone</strong><span><a href={`tel:${PHONE}`}>{PHONE_D}</a> · <a href="tel:+919821598950">{PHONE2_D}</a></span></div>
                <div className="loc-row"><strong>Email</strong><span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></span></div>
                <div className="loc-row"><strong>Nearest Metro</strong><span>South Extension (Pink Line)</span></div>
              </div>
              <div className="loc-btns">
                <a className="btn-gold" href={`tel:${PHONE}`}>Call</a>
                <a className="btn-maroon-solid" href={WA} target="_blank" rel="noreferrer">WhatsApp</a>
                <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
              </div>
            </div>
            <div>
              <a className="map-card map-stylised" href={MAPS_URL} target="_blank" rel="noreferrer" aria-label="Open Bharat Gold Buyer location in Google Maps">
                <span className="map-road r1"></span><span className="map-road r2"></span>
                <span className="map-road r3"></span><span className="map-road r4"></span>
                <span className="map-label l1">South Extension</span>
                <span className="map-label l2">Kotla Mubarakpur</span>
                <span className="map-label l3">Ring Road</span>
                <span className="map-pin">📍</span>
                <span className="map-bar">
                  <span>📍 1515, Wazir Nagar, South Ex Part I</span>
                  <span className="map-dir-btn">Directions ↗</span>
                </span>
              </a>
              <p className="film-note" style={{ textAlign: "left" }}>Tap the map or "Get Directions" to open our location in Google Maps and navigate to the branch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">From Our Blog</div>
          <h2 className="sec-title">Latest Articles</h2>
          <div className="blog-grid cols-4">
            {latestBlogs.map((b) => (
              <a className="blog-card" href={"/" + b.slug} key={b.slug}>
                <SkeletonImg className="blog-thumb" src={b.img} alt={b.h1} />
                <div className="blog-cat">{fmtDate(b.date)} · {b.cat}</div>
                <h3>{b.h1}</h3>
                <p>{b.desc}</p>
                <span className="read-more">Read More →</span>
              </a>
            ))}
          </div>
          <div style={{ marginTop: "28px", display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
            <a className="btn-outline" href="/blog">View All Blogs</a>
            <span style={{ fontSize: "13.5px", color: "var(--muted)" }}>
              Also on the blog: {[...BLOGS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(4, 7).map((b, i) => (
                <React.Fragment key={b.slug}>{i > 0 ? " · " : ""}<a href={"/" + b.slug}>{b.h1}</a></React.Fragment>
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow">FAQs</div>
          <h2 className="sec-title">Frequently Asked Questions</h2>
          <FaqBlock faqs={HOME_FAQS} prefix="home" />
          <p style={{ marginTop: "22px" }}><a href="/faq">Read all FAQs →</a></p>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="sec" id="enquire">
        <div className="ctr" style={{ maxWidth: "860px" }}>
          <div className="eyebrow">Free Valuation Enquiry</div>
          <h2 className="sec-title">Request a Free Valuation</h2>
          <p className="sec-desc" style={{ marginBottom: "26px" }}>Tell us what you want to sell — we'll call you back with today's rate. No spam, no obligation.</p>
          <ValuationForm />
        </div>
      </section>
    </>
  );
}
