import React, { useState, useEffect } from "react";
import {
  PHONE, PHONE_D, PHONE2_D, WA, EMAIL, HOURS_D, MAPS_URL, ADDRESS_LINE,
  SERVICES, AREAS, POPULAR, IMG,
} from "../config.js";
import { BLOGS } from "../data/core.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";
import AiAssistant from "./AiAssistant.jsx";

// Topbar + header (dark theme, 2026-12-06): thin dark topbar, dark header,
// white header, round gold BGB logo, services dropdown, gold quote button.
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false); const [mobileServices, setMobileServices] = useState(false); const [openSection, setOpenSection] = useState("gold");
  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <span className="topbar-addr">South Extension, New Delhi</span>
          <span>Open All 7 Days · {HOURS_D}</span>
          <a href={`tel:${PHONE}`}>{PHONE_D}</a>
          <a href="tel:+919821598950">{PHONE2_D}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <nav className="site-nav">
        <div className="nav-inner">
          <a className="logo" href="/" aria-label="Bharat Gold Buyer — home">
            <img src="/images/logo.png" alt="Bharat Gold Buyer logo" width="44" height="44" style={{ borderRadius: "50%" }} />
            <span className="logo-text">Bharat Gold Buyer<small>Sona Lao, Paise Pao</small></span>
          </a>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li className="dropdown">
              <a href="/what-we-buy">Our Services ▾</a>
              <div className="dropdown-menu mega-menu"><div className="mega-cols"><div className="mega-col"><div className="mega-head"><span className="mega-img mega-img-gold" role="img" aria-label="Gold bangles"></span><h3>Gold</h3></div><a href="/cash-for-gold">Cash for Gold</a><a href="/sell-gold">Cash Against Gold</a><a href="/sell-old-gold">Sell Old Gold Jewellery</a><a href="/sell-broken-gold">Sell Broken Gold Jewellery</a><a href="/sell-coins">Sell Gold Coins &amp; Bars</a><a href="/scrap-gold-buyer">Sell Scrap Gold</a><a href="/release-pledged-gold">Release Pledged Gold</a></div><div className="mega-col"><div className="mega-head"><span className="mega-img mega-img-silver" role="img" aria-label="Silver bowl and coins"></span><h3>Silver</h3></div><a href="/sell-silver">Cash for Silver</a><a href="/silver-buyer-in-delhi">Sell Silver Jewellery</a><a href="/sell-silver">Sell Silver Coins &amp; Utensils</a></div><div className="mega-col"><div className="mega-head"><span className="mega-img mega-img-diamond" role="img" aria-label="Diamond ring"></span><h3>Diamond</h3></div><a href="/sell-diamonds">Cash for Diamonds</a><a href="/diamond-buyer-in-delhi">Sell Diamond Jewellery</a><a href="/sell-diamonds">Diamond Valuation</a></div></div><div className="mega-testing"><h3>Testing &amp; Valuation</h3><a href="/gold-purity-testing">Gold Purity Testing</a><a href="/gold-valuation">Gold Valuation</a></div></div>
            </li>
            <li className="dropdown">
              <a href="/our-locations">Our Locations ▾</a>
              <div className="dropdown-menu">
                <a className="dd-all" href="/our-locations">All Locations &amp; Branch</a>
                {AREAS.slice(0, 13).map(([u, n]) => (<a key={u} href={"/" + u}>Gold Buyer in {n}</a>))}
              </div>
            </li>
            <li><a href="/why-choose-us">Why Choose Us</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
          <a className="nav-phone nav-phone-desktop" href="/contact">Get a Free Quote</a>
          <button className="hamburger" aria-expanded={menuOpen} aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
        <div className={"mobile-menu" + (menuOpen ? " open" : "")} onClick={() => setMenuOpen(false)}>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <button type="button" className="mm-services-btn" onClick={(e) => { e.stopPropagation(); setMobileServices(true); }}>Our Services <span>›</span></button>{mobileServices && (<div className="mobile-services" onClick={(e) => e.stopPropagation()}><div className="ms-top"><a className="ms-logo" href="/"><img src="/images/logo.png" alt="Bharat Gold Buyer logo" width="40" height="40" /><span>Bharat Gold Buyer<small>SONA LAO, PAISE PAO</small></span></a><button type="button" className="ms-close" aria-label="Close" onClick={() => { setMobileServices(false); setMenuOpen(false); }}>×</button></div><div className="ms-title"><button type="button" aria-label="Back" onClick={() => setMobileServices(false)}>←</button><h2>Our Services</h2></div><div className="ms-box"><button type="button" className="ms-head" onClick={() => setOpenSection(openSection === "gold" ? "" : "gold")}><span className="mega-img mega-img-gold" role="img" aria-label="Gold bangles"></span><span className="ms-name">Gold</span><span className="ms-arrow">{openSection === "gold" ? "⌃" : "⌄"}</span></button>{openSection === "gold" && (<div className="ms-items"><a href="/cash-for-gold">Cash for Gold</a><a href="/sell-gold">Cash Against Gold</a><a className="ms-highlight" href="/sell-old-gold">Sell Old Gold Jewellery <span>›</span></a><a href="/sell-broken-gold">Sell Broken Gold Jewellery</a><a href="/sell-coins">Sell Gold Coins &amp; Bars</a><a href="/scrap-gold-buyer">Sell Scrap Gold</a><a href="/release-pledged-gold">Release Pledged Gold</a></div>)}</div><div className="ms-box"><button type="button" className="ms-head" onClick={() => setOpenSection(openSection === "silver" ? "" : "silver")}><span className="mega-img mega-img-silver" role="img" aria-label="Silver bowl and coins"></span><span className="ms-name">Silver</span><span className="ms-arrow">{openSection === "silver" ? "⌃" : "⌄"}</span></button>{openSection === "silver" && (<div className="ms-items"><a href="/sell-silver">Cash for Silver</a><a href="/silver-buyer-in-delhi">Sell Silver Jewellery</a><a href="/sell-silver">Sell Silver Coins &amp; Utensils</a></div>)}</div><div className="ms-box"><button type="button" className="ms-head" onClick={() => setOpenSection(openSection === "diamond" ? "" : "diamond")}><span className="mega-img mega-img-diamond" role="img" aria-label="Diamond ring"></span><span className="ms-name">Diamond</span><span className="ms-arrow">{openSection === "diamond" ? "⌃" : "⌄"}</span></button>{openSection === "diamond" && (<div className="ms-items"><a href="/sell-diamonds">Cash for Diamonds</a><a href="/diamond-buyer-in-delhi">Sell Diamond Jewellery</a><a href="/sell-diamonds">Diamond Valuation</a></div>)}</div><div className="ms-box"><button type="button" className="ms-head" onClick={() => setOpenSection(openSection === "testing" ? "" : "testing")}><span className="ms-name">Testing &amp; Valuation</span><span className="ms-arrow">{openSection === "testing" ? "⌃" : "⌄"}</span></button>{openSection === "testing" && (<div className="ms-items"><a href="/gold-purity-testing">Gold Purity Testing</a><a href="/gold-valuation">Gold Valuation</a></div>)}</div><a className="ms-quote" href="/contact">Get a Free Quote</a></div>)}<a href="/what-we-buy">What We Buy</a>
          <a href="/sell-gold">Cash Against Gold</a>
          <a href="/sell-silver">Cash For Silver</a>
          <a href="/sell-diamonds">Cash For Diamond</a>
          <a href="/sell-coins">Sell Gold &amp; Silver Coins</a>
          <a href="/gold-buyer-near-me">Gold Buyer Near Me</a>
          <a href="/instant-cash-for-gold">Instant Cash for Gold</a>
          <a href="/release-pledged-gold">Release Pledged Gold</a>
          <a href="/gold-rate-today">Gold Rate Today</a>
          <a href="/process">How It Works</a>
          <a href="/our-locations">Our Locations</a>
          <span className="mm-label">Areas We Serve</span>
          {AREAS.map(([u, n]) => (<a key={u} href={"/" + u}>Gold Buyer in {n}</a>))}
          <a href="/why-choose-us">Why Choose Us</a>
          <a href="/gallery">Gallery</a>
          <a href="/faq">FAQs</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact Us</a>
        </div>
      </nav>
    </>
  );
}

export function LeadPopup() {
  const [status, setStatus] = useState(null);
  const [open, setOpen] = useState(false);
  // Popup behaviour wired INSIDE React (not the external /js/main.js), so it
  // works identically in `npm run dev` and in the prerendered production
  // build, on desktop and mobile: auto-opens once per browser session,
  // 5 seconds after the homepage loads.
  useEffect(() => {
    let shown = false;
    try { shown = !!sessionStorage.getItem("bgb_popup_shown"); } catch (e) {}
    if (shown) return undefined;
    const t = setTimeout(() => {
      setOpen(true);
      try { sessionStorage.setItem("bgb_popup_shown", "1"); } catch (e) {}
    }, 5000);
    return () => clearTimeout(t);
  }, []);
  const close = () => setOpen(false);
  const onSubmit = makeSubmitHandler(
    (form) => "Free Gold Valuation Request — wants to sell: " + ((form.item && form.item.value) || "Gold Jewellery"),
    setStatus,
    () => setTimeout(close, 1500)
  );
  const scrollToForm = () => {
    close();
    setTimeout(() => {
      const el = document.getElementById("enquire");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };
  return (
    <div className={"popup-overlay" + (open ? " open" : "")} id="lead-popup" role="dialog" aria-modal="true" aria-labelledby="popup-title"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="popup-modal">
        <button className="popup-close" aria-label="Close popup" onClick={close}>×</button>
        <div className="popup-media">
          <img src={IMG.popup} alt="Gold jewellery and cash — sell your old gold, silver and diamonds at Bharat Gold Buyer, South Extension, Delhi" loading="lazy" />
        </div>
        <div className="popup-panel">
          <div className="popup-eyebrow">Bharat Gold Buyer · South Extension</div>
          <h3 id="popup-title">Sell Your Old Gold, Silver &amp; Diamonds</h3>
          <p className="pop-sub">Free German Karat Meter purity testing, transparent valuation and instant payment at our South Extension branch. No obligation to sell.</p>
          <div className="popup-chips">
            <span>🏆 5+ Years</span>
            <span>👥 2000+ Customers</span>
            <span>📅 Open All 7 Days</span>
          </div>
          <div className="popup-actions">
            <button type="button" className="btn-gold" onClick={scrollToForm}>Get Free Valuation</button>
            <div className="popup-2btns">
              <a className="btn-outline" href={`tel:${PHONE}`}>📞 Call Now</a>
              <a className="btn-wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp</a>
            </div>
          </div>
          <div className="popup-body">
            <div className="pop-form-title">Or Request a Callback</div>
            <form id="lead-popup-form" onSubmit={onSubmit}>
              <input type="text" name="name" placeholder="Your Full Name" required />
              <input type="tel" name="phone" placeholder="Mobile Number" required pattern="[0-9]{10}" maxLength="10" />
              <select name="item" defaultValue="Gold Jewellery" aria-label="What do you want to sell?">
                <option>Gold Jewellery</option>
                <option>Silver Items</option>
                <option>Diamond Jewellery</option>
                <option>Gold / Silver Coins</option>
                <option>Other</option>
              </select>
              <button type="submit" className="btn-gold">Request a Callback</button>
            </form>
            <p className="popup-note" id="popup-status"><EnquiryStatus status={status} defaultText="We'll call you back — no spam, ever." /></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <>
      <section className="cta-band" id="contact-cta">
        <h2 className="sec-title center" style={{ maxWidth: "640px" }}>Ready to Sell Your Old Gold?</h2>
        <p className="cta-sub">
          Walk in to our South Extension branch or call now. Free German Karat Meter valuation, no obligation, convenient payment when you accept. Open all 7 days, {HOURS_D}.
        </p>
        <div className="cta-btns">
          <a className="btn-gold" href="/#enquire">Get Free Valuation</a>
          <a className="btn-outline-light" href={`tel:${PHONE}`}>Call Now</a>
          <a className="btn-outline-light" href={WA} target="_blank" rel="noreferrer">WhatsApp Us</a>
          <a className="btn-outline-light" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
        </div>
      </section>
      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-logo-row">
              <img src="/images/logo.png" alt="Bharat Gold Buyer logo" width="46" height="46" style={{ borderRadius: "50%" }} />
              <div className="footer-brand">Bharat Gold Buyer<small>Sona Lao, Paise Pao</small></div>
            </div>
            <p className="footer-desc">
              Sona Lao, Paise Pao. We buy gold, silver, diamonds and coins with free German Karat Meter purity testing, transparent valuation and convenient payment at our South Extension branch in New Delhi.
            </p>
          </div>
          <div className="f-col">
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/what-we-buy">What We Buy</a>
            <a href="/process">How It Works</a>
            <a href="/why-choose-us">Why Choose Us</a>
            <a href="/gallery">Gallery</a>
            <a href="/blog">Blog</a>
            <a href="/faq">FAQs</a>
            <a href="/contact">Contact Us</a>
            <a href="/sitemap">Sitemap</a>
          </div>
          <div className="f-col">
            <h4>Our Services</h4>
            <a href="/sell-gold">Cash Against Gold</a>
            <a href="/cash-for-gold">Cash for Gold</a>
            <a href="/sell-old-gold">Sell Old Gold</a>
            <a href="/sell-broken-gold">Sell Broken Gold Jewellery</a>
            <a href="/scrap-gold-buyer">Scrap Gold Buyer</a>
            <a href="/gold-purity-testing">Gold Purity Testing</a>
            <a href="/gold-valuation">Gold Valuation</a>
            <a href="/gold-exchange">Gold Exchange Service</a>
            <a href="/instant-cash-for-gold">Instant Cash for Gold</a>
            <a href="/gold-buyer-near-me">Gold Buyer Near Me</a>
            <a href="/sell-silver">Cash for Silver</a>
            <a href="/sell-diamonds">Cash for Diamond</a>
            <a href="/sell-coins">Sell Gold &amp; Silver Coins</a>
            <a href="/release-pledged-gold">Release Pledged Gold</a>
            <a href="/best-gold-buyer-in-delhi">Best Gold Buyer in Delhi</a>
            <a href="/gold-rate-today">Gold Rate Today</a>
            <a href="/where-to-sell-gold">How &amp; Where to Sell Gold</a>
          </div>
          <div className="f-col">
            <h4>Areas We Serve</h4>
            {AREAS.slice(0, 13).map(([u, n]) => (<a key={u} href={"/" + u}>Gold Buyer in {n}</a>))}
            <a href="/our-locations">All Areas &amp; Branch →</a>
          </div>
          <div className="f-col">
            <h4>Latest Blogs</h4>
            {[...BLOGS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4).map((b) => (
              <a key={b.slug} href={"/" + b.slug}>{b.h1}</a>
            ))}
            <a href="/blog">All Articles →</a>
          </div>
          <div className="f-col">
            <h4>Contact &amp; Hours</h4>
            <p className="footer-desc">{ADDRESS_LINE}</p>
            <p className="footer-desc">
              <a href={`tel:${PHONE}`}>{PHONE_D}</a><br />
              <a href="tel:+919821598950">{PHONE2_D}</a><br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
              Open All 7 Days: {HOURS_D}<br />
              Nearest Metro: South Extension (Pink Line)
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Bharat Gold Buyer. All Rights Reserved. | {ADDRESS_LINE}</span>
        </div>
      </footer>
      <AiAssistant />
      <div className="sticky-call">
        <a href={`tel:${PHONE}`} className="sc-call">📞 Call {PHONE_D}</a>
        <a href={WA} target="_blank" rel="noreferrer" className="sc-wa">💬 WhatsApp</a>
      </div>
    </>
  );
}

export default function Layout({ children, popup = false }) {
  return (
    <>
      <Header />
      <main id="main">
        {popup ? <LeadPopup /> : null}
        {children}
      </main>
      <Footer />
    </>
  );
}
