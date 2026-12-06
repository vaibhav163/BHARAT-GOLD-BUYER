import React from "react";
import { PHONE, PHONE_D, WA, EMAIL, HOURS_D, MAPS_URL, MAP_EMBED, ADDRESS_LINE, IMG, AREAS } from "../config.js";
import {
  ProcessSteps, AreasSection, FaqBlock, SkeletonImg, GoldCalculator, ValuationForm,
} from "../components/Blocks.jsx";
import { HOME_FAQS, BLOGS } from "../data/core.js";

const FEATURES6 = [
  ["🔬", "German Karat Meter Testing"],
  ["🧮", "Free Gold Valuation"],
  ["🏷️", "Transparent Pricing"],
  ["🛡️", "Non-Destructive Testing"],
  ["📅", "Open All 7 Days"],
  ["🤝", "No Obligation to Sell"],
];

const STATS6 = [
  ["13", "Areas Served", "Across Delhi — all served from our one South Extension branch"],
  ["21", "Services", "Cash for gold, silver, diamonds, coins & pledged gold release"],
  ["7 Days", "Open Every Week", "Mon–Sun, 10 AM–8 PM"],
  ["3", "Precious Metals We Buy", "Gold · Silver · Diamond"],
  ["5+", "Years of Experience", "Buying gold, silver & diamonds in Delhi"],
  ["2000+", "Customers Served", "At our South Extension branch"],
];

const BUY6 = [
  [IMG.gold, "Gold Jewellery", "Rings, chains, bangles, necklaces and earrings — valued by tested purity at the day's rate.", "/sell-gold", "Sell Gold Jewellery →"],
  [IMG.silver, "Silver Jewellery & Articles", "Silver jewellery, utensils, pooja articles and ornaments, weighed in front of you.", "/sell-silver", "Sell Silver Items →"],
  [IMG.diamond, "Diamond Jewellery", "Diamond rings, solitaires, earrings and set jewellery, evaluated carefully by trained staff.", "/sell-diamonds", "Sell Diamond Jewellery →"],
  [IMG.coins, "Gold & Silver Coins", "Bank, investment, temple and commemorative coins and bars, valued by weight and purity.", "/sell-coins", "Sell Coins →"],
  [IMG.about, "Broken or Damaged Gold", "Broken chains, single earrings, dented bangles — condition does not matter, the metal does.", "/sell-broken-gold", "Sell Broken Gold →"],
  [IMG.store, "Pledged Gold Release Assistance", "Gold pledged against a loan? We help you settle, release it and keep the difference.", "/release-pledged-gold", "Release Pledged Gold →"],
];

const WHY8 = [
  ["🧮", "Professional Valuation", "Weight, purity and the day's rate — calculated in front of you."],
  ["🛡️", "Transparent Process", "Testing to pricing, explained clearly before you decide."],
  ["🔬", "Free Testing", "German Karat Meter purity test — free, always."],
  ["👨‍💼", "Experienced Staff", "Evaluations by certified, trained professionals."],
  ["⚡", "Convenient Payment", "Cash, cheque or bank transfer — in the same visit, once you accept."],
  ["📍", "Physical Store in South Delhi", "A fixed branch at Wazir Nagar, South Extension — walk in any day."],
  ["🤝", "Customer-Friendly Service", "No pressure, no hurry — decide at your own pace."],
  ["↩️", "No Obligation", "Don't like the offer? Take your items back, free of charge."],
];

const GALLERY6 = [
  [IMG.hero, "Gold jewellery and cash — what we buy at Bharat Gold Buyer"],
  [IMG.gold, "Gold jewellery we buy — necklaces, bangles and earrings"],
  [IMG.silver, "Silver items we buy — utensils, bangles and articles"],
  [IMG.diamond, "Diamond jewellery we buy — rings and solitaires"],
  [IMG.coins, "Gold and silver coins we buy"],
  [IMG.testing, "German Karat Meter purity testing at our counter"],
];

export default function HomePage() {
  const latestBlogs = [...BLOGS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4);
  return (
    <>
      {/* a. HERO */}
      <section className="hero" id="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-tag">Trusted Gold Buyer in Delhi</div>
            <h1 className="hero-title">Cash Against <span className="gold">Gold</span>, <span className="gold">Silver</span> &amp; <span className="gold">Diamonds</span> in Delhi</h1>
            <p className="hero-subtitle">
              Get a fair value for your gold, silver, diamonds and coins with free German Karat Meter purity testing, transparent valuation and instant payment at our South Extension branch. Sona Lao, Paise Pao.
            </p>
            <div className="hero-btns">
              <a className="btn-gold" href="#enquire">Get Free Valuation</a>
              <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">📍 Locate Our Branch</a>
              <a className="btn-ghost" href={`tel:${PHONE}`}>📞 Call Now</a>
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
              <img src={IMG.hero} alt="Cash paid over gold bars and jewellery — sell gold, silver and diamonds at Bharat Gold Buyer, South Extension, Delhi" width="600" height="700" fetchpriority="high" />
            </div>
          </div>
        </div>
      </section>

      {/* b. FEATURE STRIP */}
      <section className="sec" style={{ paddingTop: "44px", paddingBottom: "10px" }}>
        <div className="ctr">
          <div className="feat-strip">
            {FEATURES6.map(([icon, t], i) => (
              <div className="feat-card" key={i}><div className="feat-icon">{icon}</div><div className="feat-title">{t}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* c. STATS STRIP */}
      <section className="sec" style={{ paddingTop: "26px", paddingBottom: "54px" }}>
        <div className="ctr">
          <div className="stats-grid">
            {STATS6.map(([num, lbl, sub], i) => (
              <div className="stat-card" key={i}><div className="stat-num">{num}</div><div className="stat-lbl">{lbl}</div><div className="stat-sub">{sub}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* d. WHAT WE BUY */}
      <section className="sec sec-dark" style={{ paddingTop: "54px" }}>
        <div className="ctr">
          <div className="eyebrow center">Our Gold Buying Services</div>
          <h2 className="sec-title center">What We Buy</h2>
          <p className="sec-desc center" style={{ margin: "0 auto" }}>We purchase a wide range of valuable items and offer a fair, transparent price for each.</p>
          <div className="buy-cards cols-3">
            {BUY6.map(([img, t, d, u, link], i) => (
              <div className="buy-card stack" key={i}>
                <div className="bc-media"><SkeletonImg src={img} alt={t + " — Bharat Gold Buyer, Delhi"} className="skel-fill" /></div>
                <div className="bc-body"><h3>{t}</h3><p>{d}</p><a href={u}>{link}</a></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* e. WATCH */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow center">Watch</div>
          <h2 className="sec-title center">Bharat Gold Buyer in Action</h2>
          <div className="watch-grid">
            <div className="film-card">
              <div className="film-media">
                <video controls preload="none" poster={IMG.hero} aria-label="Sona Lao, Paise Pao — Bharat Gold Buyer promotional film">
                  <source src="/videos/sona-lao-paise-pao.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="film-body">
                <h3>Sona Lao, Paise Pao</h3>
                <p>Turn unused gold lying in the locker into money that works for you — old jewellery, coins and broken pieces, valued transparently at our counter.</p>
              </div>
            </div>
            <div className="film-card">
              <div className="film-media">
                <a className="film-poster" href="/process" aria-label="How selling works — 3 simple steps">
                  <img src={IMG.testing} alt="How selling gold works at Bharat Gold Buyer — German Karat Meter testing, valuation and instant payment" loading="lazy" />
                  <span className="film-tag">3 Steps</span>
                  <span className="play-badge">▶</span>
                </a>
              </div>
              <div className="film-body">
                <h3>How Selling Works — 3 Simple Steps</h3>
                <p>Visit our branch, get your gold evaluated on the German Karat Meter in front of you, and receive instant payment when you accept. See the full process →</p>
              </div>
            </div>
          </div>
          <p className="film-note">Promotional films with illustrative imagery — not footage of our branch. Visit us in South Extension to see the real process.</p>
        </div>
      </section>

      {/* f. ABOUT */}
      <section className="sec sec-dark" id="about">
        <div className="ctr">
          <div className="eyebrow">About Bharat Gold Buyer</div>
          <h2 className="sec-title">Best Gold, Silver &amp; Diamond Buyer in Delhi NCR</h2>
          <div className="sell-now-wrap">
            <div>
              <div className="img-box">
                <SkeletonImg className="skel-fill" src={IMG.about} alt="Gold bangle and diamond ring — Bharat Gold Buyer, South Extension, Delhi" width="500" height="375" />
              </div>
              <p style={{ marginTop: "12px", fontSize: "13px", color: "var(--gray)" }}>⭐⭐⭐⭐⭐ Rated by customers on Google — visit us and judge the process yourself.</p>
            </div>
            <div>
              <p style={{ fontSize: "15px", color: "var(--gray)", lineHeight: "1.8" }}>
                <strong>Sona Lao, Paise Pao — Trusted Gold Buyers Near You.</strong> Looking to sell gold for instant cash? Bharat Gold Buyer is a trusted gold, silver and diamond buyer in Delhi NCR, offering fair market value for your gold, silver and diamonds. If you are searching for cash for gold near me, or a reliable place to sell gold in South Delhi, we make the process quick, secure and transparent.
              </p>
              <p style={{ fontSize: "15px", color: "var(--gray)", lineHeight: "1.8", marginTop: "12px" }}>
                Our single branch at Wazir Nagar, South Extension, provides professional evaluation, instant payouts and complete transparency in every transaction — with no hidden charges. Customers travel to us from across South Delhi and Delhi NCR.
              </p>
              <ul className="sell-bullets" style={{ marginTop: "16px" }}>
                <li><span className="dot"></span><strong>Fair &amp; Transparent Valuation</strong> — get the right price for your jewellery, calculated in front of you.</li>
                <li><span className="dot"></span><strong>Certified Testing</strong> — purity checked on a German Karat Meter machine, without damaging your jewellery.</li>
                <li><span className="dot"></span><strong>Instant Payment</strong> — receive cash, cheque or bank transfer in the same visit, once you accept.</li>
              </ul>
              <div style={{ marginTop: "26px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a className="btn-gold" href="/about">Learn More About Us</a>
                <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">📍 Find Our Branch</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* g. GOLD VALUE CALCULATOR */}
      <section className="sec" id="calculator">
        <div className="ctr">
          <div className="eyebrow center">Gold Value Calculator</div>
          <h2 className="sec-title center">Estimate What Your Gold Is Worth</h2>
          <p className="sec-desc center" style={{ margin: "0 auto" }}>The same maths we use at the counter: net metal weight × purity × the day's buying rate. Try it with your own numbers.</p>
          <GoldCalculator />
        </div>
      </section>

      {/* h. HOW IT WORKS */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow center">How It Works</div>
          <h2 className="sec-title center">How to Sell Your Gold in 3 Easy Steps</h2>
          <p className="sec-desc center" style={{ margin: "0 auto" }}>A simple, transparent and secure process to get a fair value for your gold, silver or diamonds.</p>
          <ProcessSteps />
          <div style={{ textAlign: "center", marginTop: "26px", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn-gold" href={`tel:${PHONE}`}>📞 Call Now</a>
            <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">📍 Get Directions</a>
          </div>
        </div>
      </section>

      {/* i. PURITY TESTING COMPARISON */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow center">Purity Testing</div>
          <h2 className="sec-title center">German Karat Meter vs the Old Touchstone Test</h2>
          <p className="sec-desc center" style={{ margin: "0 auto" }}>Before price comes purity — and the method that produces the purity figure decides what you get paid.</p>
          <table className="compare-table">
            <thead>
              <tr><th></th><th>German Karat Meter (XRF)</th><th>Traditional Touchstone</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>How it works</td>
                <td>X-ray fluorescence (XRF): the machine analyses the reflected signal and measures the exact metal composition of your item.</td>
                <td>The item is rubbed on a black touchstone to leave a metal streak, acids of known strength are applied, and the reaction is judged by eye.</td>
              </tr>
              <tr>
                <td>Effect on jewellery</td>
                <td>Completely non-destructive — nothing is rubbed, scratched, cut, heated or dissolved. Your jewellery comes off the machine exactly as it went on.</td>
                <td>Physically scratches the piece and uses acid — the item is marked during the test itself.</td>
              </tr>
              <tr>
                <td>Reading</td>
                <td>A measured percentage shown on screen in front of you — for example 22K, 91.6% — which you can see, photograph and compare at another counter.</td>
                <td>An approximate karat, estimated by the tester's eye. It reads only the surface, and two testers can read the same streak differently.</td>
              </tr>
              <tr>
                <td>Good to know</td>
                <td>Because purity is measured and displayed, the rest is simple, checkable maths: pure-gold weight = item weight × measured purity, payout = pure-gold weight × the day's rate.</td>
                <td>When purity is estimated, the estimate protects the buyer — an uncertain piece is priced at the lower figure, and the difference comes out of your payout.</td>
              </tr>
            </tbody>
          </table>
          <p style={{ textAlign: "center", marginTop: "22px" }}><a href="/gold-purity-testing">See how our purity testing works →</a></p>
        </div>
      </section>

      {/* j. WHY CHOOSE US */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow center">Why Choose Us</div>
          <h2 className="sec-title center">Why Sellers Choose Bharat Gold Buyer</h2>
          <div className="why-grid">
            {WHY8.map(([icon, t, s], i) => (
              <div className="feat-card" key={i} style={{ width: "auto", textAlign: "left" }}>
                <div className="feat-icon">{icon}</div><div className="feat-title">{t}</div><div className="feat-sub">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* k. TODAY'S GOLD RATE BAND */}
      <section className="sec">
        <div className="ctr">
          <div className="rate-band">
            <div className="eyebrow center">Today's Gold Rate</div>
            <h2 className="sec-title center">Contact Us for Today's Buying Rate</h2>
            <p>Gold rates change every day. The rate you see in the news is a market reference rate — it is not a buying rate, and any number printed on a website would be stale within hours. We share today's actual buying rate directly when you call or message us, and your valuation at the counter is calculated with that day's rate, in front of you.</p>
            <div className="cta-btns">
              <a className="btn-gold" href={`tel:${PHONE}`}>📞 Call for Today's Rate</a>
              <a className="btn-wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp Us</a>
              <a className="btn-outline" href="/gold-rate-today">How the Rate Works →</a>
            </div>
          </div>
        </div>
      </section>

      {/* l. REVIEWS */}
      <section className="sec sec-dark">
        <div className="ctr" style={{ textAlign: "center" }}>
          <div className="eyebrow center">Customer Reviews</div>
          <h2 className="sec-title center">See What Our Customers Say</h2>
          <p className="sec-desc center" style={{ margin: "0 auto 26px" }}>Read genuine customer reviews on our Google Business listing — we link you straight to the source rather than copying testimonials here.</p>
          <a className="btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">⭐ View Reviews on Google</a>
        </div>
      </section>

      {/* m. GALLERY STRIP */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow center">Gallery</div>
          <h2 className="sec-title center">What We Buy, Up Close</h2>
          <div className="gallery-grid">
            {GALLERY6.map(([src, cap], i) => (
              <figure className="gallery-item" key={i}>
                <div className="g-img"><SkeletonImg src={src} alt={cap + " — Bharat Gold Buyer, South Extension, Delhi"} className="skel-fill" /></div>
                <figcaption>{cap} · Illustrative image</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: "22px" }}><a href="/gallery">View the full gallery →</a></p>
        </div>
      </section>

      {/* n. AREAS */}
      <AreasSection
        title="One Branch in South Extension — Serving All of Delhi"
        desc={<>Bharat Gold Buyer has a <strong>single physical branch</strong> — in South Extension. The areas below are <strong>areas we serve, not separate branches</strong>: customers travel from across Delhi to our one branch for German Karat Meter testing, a transparent valuation and instant payment.</>}
      />

      {/* o. FIND OUR SHOP */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow">Find Our Shop</div>
          <h2 className="sec-title">Our Branch — Find Us in South Extension, Delhi</h2>
          <div className="location-wrap">
            <div className="loc-info">
              <p style={{ fontSize: "15px", color: "var(--gray)", lineHeight: "1.8", marginBottom: "16px" }}>
                Our Delhi branch sits at Wazir Nagar, on the South Extension–Kotla Mubarakpur border — an easy walk-in for customers from South Extension, Kotla Mubarakpur, Wazir Nagar and nearby Lajpat Nagar looking for a trusted local gold buyer in South Delhi. This is our only branch.
              </p>
              <div className="loc-rows">
                <div className="loc-row"><strong>📍 Delhi Branch</strong><span>{ADDRESS_LINE}</span></div>
                <div className="loc-row"><strong>📞 Phone / WhatsApp</strong><span><a href={`tel:${PHONE}`}>{PHONE_D}</a></span></div>
                <div className="loc-row"><strong>✉️ Email</strong><span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></span></div>
                <div className="loc-row"><strong>🕐 Branch Timings</strong><span>Open all 7 days — {HOURS_D}</span></div>
                <div className="loc-row"><strong>🚇 Metro</strong><span>South Extension metro station (Pink Line) is the nearest station.</span></div>
              </div>
              <div className="loc-btns">
                <a className="btn-gold" href={`tel:${PHONE}`}>Call Now</a>
                <a className="btn-wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp</a>
                <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
              </div>
            </div>
            <div className="map-box">
              <iframe title="Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi" src={MAP_EMBED} loading="lazy" style={{ border: 0, width: "100%", height: "100%", minHeight: "320px" }} allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* p. LATEST ARTICLES */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow center">From Our Blog</div>
          <h2 className="sec-title center">Latest Articles</h2>
          <div className="blog-grid cols-4">
            {latestBlogs.map((b) => (
              <a className="blog-card" href={"/" + b.slug} key={b.slug}>
                <SkeletonImg className="blog-thumb" src={b.img} alt={b.h1} />
                <div className="blog-cat">{b.cat} · {b.date}</div>
                <h3>{b.h1}</h3>
                <p>{b.desc}</p>
                <span className="read-more">Read More →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* q. FAQS */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow center">FAQs</div>
          <h2 className="sec-title center">Frequently Asked Questions</h2>
          <p className="sec-desc center" style={{ margin: "0 auto" }}>Quick answers to common queries about selling gold, silver and diamonds at Bharat Gold Buyer.</p>
          <FaqBlock faqs={HOME_FAQS} prefix="home" />
          <p style={{ textAlign: "center", marginTop: "22px" }}><a href="/faq">Read all FAQs →</a></p>
        </div>
      </section>

      {/* r. ENQUIRY FORM */}
      <section className="sec" id="enquire">
        <div className="ctr" style={{ maxWidth: "680px" }}>
          <div className="eyebrow center">Free Valuation</div>
          <h2 className="sec-title center">Request a Free Valuation</h2>
          <p className="sec-desc center" style={{ margin: "0 auto 26px" }}>Tell us what you want to sell — we'll call you back with today's rate. No spam, no obligation.</p>
          <ValuationForm />
        </div>
      </section>
    </>
  );
}
