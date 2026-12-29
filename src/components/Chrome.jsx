import React, { useState, useEffect } from "react";
import {
  PHONE, PHONE_D, PHONE2_D, WA, EMAIL, HOURS_D, MAPS_URL, ADDRESS_LINE,
  SERVICES, AREAS, POPULAR, IMG,
} from "../config.js";
import { BLOGS } from "../data/core.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";
import AiAssistant from "./AiAssistant.jsx";

// Topbar + header: thin maroon topbar, cream header, round gold BGB logo,
// mega-menu dropdowns for Our Services / Our Locations (2026-12-25,
// recreated from owner references — real coded panels, product photo crops
// only), gold quote button. Hover opens with intent delay + invisible
// bridge so the mouse path never crosses a gap; click toggles; Esc and
// outside click close. Mobile uses accordion submenus with the same links.
const SERVICE_MENU = [
  {
    title: "Gold", img: "/images/menu-gold.webp", alt: "Pair of engraved gold bangles",
    links: [
      ["Cash for Gold", "/cash-for-gold"],
      ["Cash Against Gold", "/sell-gold"],
      ["Sell Old Gold Jewellery", "/sell-old-gold"],
      ["Sell Broken Gold Jewellery", "/sell-broken-gold"],
      ["Sell Gold Coins & Bars", "/sell-coins"],
      ["Sell Scrap Gold", "/scrap-gold-buyer"],
      ["Release Pledged Gold", "/release-pledged-gold"],
    ],
  },
  {
    title: "Silver", img: "/images/menu-silver.webp", alt: "Engraved silver bowl with silver coins",
    links: [
      ["Cash for Silver", "/sell-silver"],
      ["Sell Silver Jewellery", "/silver-buyer-in-delhi"],
      ["Sell Silver Coins & Utensils", "/sell-coins"],
    ],
  },
  {
    title: "Diamond", img: "/images/menu-diamond.webp", alt: "Solitaire diamond ring",
    links: [
      ["Cash for Diamonds", "/sell-diamonds"],
      ["Sell Diamond Jewellery", "/diamond-buyer-in-delhi"],
      ["Diamond Valuation", "/diamond-buyer-in-delhi"],
    ],
  },
];

const LOCATION_MENU = [
  [
    ["Delhi", "/gold-buyer-in-delhi"],
    ["South Delhi", "/sell-gold-in-south-delhi"],
    ["South Extension", "/gold-buyer-in-south-extension"],
    ["Lajpat Nagar", "/gold-buyer-in-lajpat-nagar"],
    ["Defence Colony", "/gold-buyer-in-defence-colony"],
  ],
  [
    ["Greater Kailash", "/gold-buyer-in-greater-kailash"],
    ["Saket", "/gold-buyer-in-saket"],
    ["Kotla Mubarakpur", "/gold-buyer-in-kotla-mubarakpur"],
    ["Hauz Khas", "/gold-buyer-in-hauz-khas"],
    ["Nehru Place", "/gold-buyer-in-nehru-place"],
  ],
  [
    ["Kalkaji", "/gold-buyer-in-kalkaji"],
    ["Malviya Nagar", "/gold-buyer-in-malviya-nagar"],
    ["Green Park", "/gold-buyer-in-green-park"],
    ["Sarita Vihar", "/gold-buyer-in-sarita-vihar"],
    ["Okhla", "/gold-buyer-in-okhla"],
  ],
];

const ScaleMenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18M6 21h12M12 6H5m7 0h7M5 6 2.5 12a3.5 3.5 0 0 0 5 0L5 6zm14 0L16.5 12a3.5 3.5 0 0 0 5 0L19 6z" /></svg>
);
const MicroscopeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3v6M8 3h4M10 9a5 5 0 0 0 5 5h1M6 21h13M9 21c0-3 1-5 3-6M14 14l3.5-3.5" /></svg>
);
const GoldBarsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 8h6l1.5 4h-9L9 8zM4.5 15h6L12 19H3l1.5-4zM13.5 15h6L21 19h-9l1.5-4z" /></svg>
);
const PinMenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
);
const NavArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>
);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileSub, setMobileSub] = useState(null);
  const closeTimer = React.useRef(null);

  const openNow = (name) => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    setOpenMenu(name);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 280);
  };
  const toggleMenu = (name) => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    setOpenMenu(openMenu === name ? null : name);
  };

  useEffect(() => {
    if (!openMenu) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpenMenu(null); };
    const onClick = (e) => {
      if (!e.target.closest(".mega-item")) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [openMenu]);

  const megaItem = (name, label, panel) => (
    <li
      className={"mega-item" + (openMenu === name ? " open" : "")}
      onMouseEnter={() => openNow(name)}
      onMouseLeave={closeSoon}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeSoon(); }}
    >
      <button
        type="button"
        className="mega-trigger"
        aria-expanded={openMenu === name}
        aria-haspopup="true"
        onClick={() => toggleMenu(name)}
      >
        {label}
        <span className="mega-chevron" aria-hidden="true">▾</span>
      </button>
      <div className="mega-bridge" aria-hidden={openMenu !== name}>
        <div className="mega-panel" role="menu" aria-label={label}>
          {panel}
        </div>
      </div>
    </li>
  );

  const servicesPanel = (
    <div className="mega-services">
      {SERVICE_MENU.map((col) => (
        <div key={col.title} className={"mega-col mega-col-" + col.title.toLowerCase()}>
          <div className="mega-col-head">
            <img src={col.img} alt={col.alt} width="242" height="154" loading="lazy" />
            <div>
              <span className="mega-col-title">{col.title}</span>
              <span className="mega-col-rule" aria-hidden="true"></span>
            </div>
          </div>
          <div className="mega-links">
            {col.links.map(([label, href]) => (
              <a key={label} href={href} role="menuitem">
                <span>{label}</span>
                <span className="mega-link-arrow" aria-hidden="true"><NavArrowIcon /></span>
              </a>
            ))}
          </div>
        </div>
      ))}
      <div className="mega-testing">
        <div className="mega-testing-head">
          <span className="mega-testing-icon"><ScaleMenuIcon /></span>
          <span className="mega-testing-title">Testing &amp; Valuation</span>
          <span className="mega-testing-rule" aria-hidden="true"></span>
        </div>
        <div className="mega-testing-links">
          <a href="/gold-purity-testing" role="menuitem">
            <span className="mega-testing-link-icon"><MicroscopeIcon /></span>
            Gold Purity Testing
          </a>
          <a href="/gold-valuation" role="menuitem">
            <span className="mega-testing-link-icon"><GoldBarsIcon /></span>
            Gold Valuation
          </a>
        </div>
      </div>
    </div>
  );

  const locationsPanel = (
    <div className="mega-locations">
      <aside className="mega-branch">
        <p className="mega-branch-eyebrow"><span className="mega-branch-pin"><PinMenuIcon /></span> Our Branch</p>
        <p className="mega-branch-name">South Extension Part I</p>
        <p className="mega-branch-addr">1515, Upper Ground Floor,<br />Wazir Nagar, New Delhi 110003</p>
        <a className="mega-directions" href={MAPS_URL} target="_blank" rel="noreferrer" role="menuitem">
          <span className="mega-directions-icon" aria-hidden="true">➤</span> Get Directions
        </a>
        <img className="mega-skyline" src="/images/menu-skyline.webp" width="414" height="100" loading="lazy"
          alt="" aria-hidden="true" />
      </aside>
      <div className="mega-areas">
        <p className="mega-areas-title">Areas We Serve</p>
        <span className="mega-col-rule mega-areas-rule" aria-hidden="true"></span>
        <div className="mega-areas-cols">
          {LOCATION_MENU.map((col, i) => (
            <div key={i} className="mega-links mega-area-col">
              {col.map(([label, href]) => (
                <a key={label} href={href} role="menuitem">
                  <span>{label}</span>
                  <span className="mega-link-arrow" aria-hidden="true"><NavArrowIcon /></span>
                </a>
              ))}
            </div>
          ))}
        </div>
        <a className="mega-view-all" href="/our-locations" role="menuitem">
          View All Areas <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );

  const mobileAccordion = (name, label, content) => (
    <div className={"mm-acc" + (mobileSub === name ? " open" : "")}>
      <button
        type="button"
        className="mm-acc-btn"
        aria-expanded={mobileSub === name}
        onClick={(e) => { e.stopPropagation(); setMobileSub(mobileSub === name ? null : name); }}
      >
        {label}
        <span className="mega-chevron" aria-hidden="true">▾</span>
      </button>
      {mobileSub === name ? <div className="mm-acc-body">{content}</div> : null}
    </div>
  );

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
            {megaItem("services", "Our Services", servicesPanel)}
            {megaItem("locations", "Our Locations", locationsPanel)}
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
          {mobileAccordion("services", "Our Services", (
            <>
              {SERVICE_MENU.map((col) => (
                <React.Fragment key={col.title}>
                  <span className="mm-label">{col.title}</span>
                  {col.links.map(([label, href]) => (<a key={label} href={href}>{label}</a>))}
                </React.Fragment>
              ))}
              <span className="mm-label">Testing &amp; Valuation</span>
              <a href="/gold-purity-testing">Gold Purity Testing</a>
              <a href="/gold-valuation">Gold Valuation</a>
            </>
          ))}
          {mobileAccordion("locations", "Our Locations", (
            <>
              <span className="mm-label">Areas We Serve</span>
              {LOCATION_MENU.flat().map(([label, href]) => (<a key={label} href={href}>{label}</a>))}
              <a href="/our-locations">View All Areas →</a>
            </>
          ))}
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
      
      <footer className="bgb-footer">
        <div className="bgb-foot-grid">
          <div className="bgb-foot-col bgb-foot-brand">
            <div className="footer-logo-row">
              <img src="/images/logo.png" alt="Bharat Gold Buyer logo" width="46" height="46" style={{ borderRadius: "50%", objectFit: "cover" }} />
              <div className="footer-brand">Bharat Gold Buyer<small>SONA LAO, PAISE PAO</small></div>
            </div>
            <p>Sona Lao, Paise Pao. We buy gold, silver, diamonds and coins with free German Karat Meter purity testing, transparent valuation and convenient payment at our South Extension branch in New Delhi.</p>
          </div>
          {[
            ["QUICK LINKS", [["Home", "/"], ["About Us", "/about"], ["What We Buy", "/what-we-buy"], ["Why Choose Us", "/why-choose-us"], ["Blog", "/blog"], ["FAQs", "/faq"], ["Contact Us", "/contact"], ["Sitemap", "/sitemap"]]],
            ["GOLD SERVICES", [["Cash for Gold", "/cash-for-gold"], ["Cash Against Gold", "/sell-gold"], ["Sell Old Gold Jewellery", "/sell-old-gold"], ["Sell Broken Gold Jewellery", "/sell-broken-gold"], ["Sell Gold Coins & Bars", "/sell-coins"], ["Sell Scrap Gold", "/scrap-gold-buyer"], ["Release Pledged Gold", "/release-pledged-gold"]]],
            ["SILVER & DIAMONDS", [["Cash for Silver", "/sell-silver"], ["Sell Silver Jewellery", "/silver-buyer-in-delhi"], ["Sell Silver Coins & Utensils", "/sell-coins"], ["Cash for Diamonds", "/sell-diamonds"], ["Sell Diamond Jewellery", "/diamond-buyer-in-delhi"], ["Diamond Valuation", "/diamond-buyer-in-delhi"]]],
            ["TESTING & VALUATION", [["Gold Purity Testing", "/gold-purity-testing"], ["Gold Valuation", "/gold-valuation"]]],
          ].map(([heading, links]) => (
            <nav className="bgb-foot-col" key={heading} aria-label={heading}>
              <h4>{heading}</h4>
              {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </nav>
          ))}
          <div className="bgb-foot-col bgb-foot-contact">
            <h4>CONTACT &amp; HOURS</h4>
            <p><span className="bgb-ico" aria-hidden="true">📍</span><span>1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, New Delhi – 110003</span></p>
            <a href="tel:+919990780499"><span className="bgb-ico" aria-hidden="true">📞</span>+91 9990780499</a>
            <a href="https://wa.me/919821598950" target="_blank" rel="noreferrer"><span className="bgb-ico" aria-hidden="true">💬</span>+91 9821598950</a>
            <a href="mailto:bharatgoldbuyer@gmail.com"><span className="bgb-ico" aria-hidden="true">✉️</span>bharatgoldbuyer@gmail.com</a>
            <p><span className="bgb-ico" aria-hidden="true">🕙</span><span>Open all 7 days, 10:00 AM – 8:00 PM</span></p>
            <a className="bgb-directions" href="https://www.google.com/maps/dir/?api=1&amp;destination=Bharat+Gold+Buyer%2C+1515+Upper+Ground+Floor%2C+Wazir+Nagar%2C+South+Extension+Part+I%2C+New+Delhi+110003" target="_blank" rel="noreferrer"><span className="bgb-ico" aria-hidden="true">📍</span>Get Directions</a>
          </div>
        </div>
        <div className="bgb-areas">
          <div className="bgb-areas-label">AREAS WE SERVE</div>
          <div className="bgb-areas-links">
            <div>{[["Delhi", "/gold-buyer-in-delhi"], ["South Delhi", "/sell-gold-in-south-delhi"], ["South Extension", "/gold-buyer-in-south-extension"], ["Lajpat Nagar", "/gold-buyer-in-lajpat-nagar"], ["Defence Colony", "/gold-buyer-in-defence-colony"]].map(([label, href]) => <a key={label} href={href}><span className="bgb-ico" aria-hidden="true">📍</span>{label}</a>)}</div>
            <div>{[["Greater Kailash", "/gold-buyer-in-greater-kailash"], ["Saket", "/gold-buyer-in-saket"], ["Kotla Mubarakpur", "/gold-buyer-in-kotla-mubarakpur"], ["Hauz Khas", "/gold-buyer-in-hauz-khas"]].map(([label, href]) => <a key={label} href={href}><span className="bgb-ico" aria-hidden="true">📍</span>{label}</a>)}</div>
          </div>
          <a className="bgb-view-areas" href="/our-locations">View All Areas →</a>
        </div>
        <div className="bgb-copy">© 2026 Bharat Gold Buyer. All Rights Reserved. | 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, New Delhi – 110003, India</div>
      </footer>
      <AiAssistant />
      <div className="sticky-call">
        <a href={`tel:${PHONE}`} className="sc-call">📞 Call {PHONE_D}</a>
        <a href={WA} target="_blank" rel="noreferrer" className="sc-wa">💬 WhatsApp</a>
      </div>
    </>
  );
}


// Floating Call + WhatsApp (preview 2026-12-28, Eldeco final small size).
// Stack sits clear ABOVE the AI Assistant pill (desktop bottom:24 /
// mobile bottom:66, right side) so nothing overlaps; z-index 1500 stays
// below the AI panel (1600) and lead popup overlay (2000). Primary
// number only: +91 9990780499 (never the shared/Samridhi numbers).
const FLOAT_PHONE_PATH =
  "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z";
const FLOAT_WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.174 6.599 3.063a9.82 9.82 0 012.893 6.827c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

export function FloatingButtons() {
  return (
    <div className="float-stack">
      <a className="float-btn float-call" href="tel:+919990780499" aria-label="Call +91 9990780499">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={FLOAT_PHONE_PATH} fill="currentColor" /></svg>
        <span>Call Now</span>
      </a>
      <a
        className="float-btn float-wa"
        href="https://wa.me/919990780499?text=Hello%20Bharat%20Gold%20Buyer%2C%20I%20want%20to%20sell%20my%20gold.%20Please%20share%20details."
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp +91 9990780499"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={FLOAT_WA_PATH} fill="currentColor" /></svg>
        <span>WhatsApp</span>
      </a>
    </div>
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
      <FloatingButtons />
    </>
  );
}
