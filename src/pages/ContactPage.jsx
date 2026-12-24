import React from "react";
import { WA, PHONE, PHONE_D, PHONE2, PHONE2_D, EMAIL, MAPS_URL, MAP_EMBED } from "../config.js";
import {
  PinIcon, PhoneIcon, WaIcon, ClockIcon, MailIcon, MetroIcon, CallbackCard,
} from "./pgShared.jsx";

// /contact recreated from the owner's 5 design-reference images
// (2026-12-24): REAL coded sections, photos only cropped photo areas,
// real Google Map embed, working callback form via the existing enquiry
// path (Bharat's own EmailJS).

const IdIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="8.5" cy="11" r="2" /><path d="M5.8 16.5c.6-1.4 1.5-2 2.7-2s2.1.6 2.7 2M14.5 10h4M14.5 13.5h4" />
  </svg>
);
const SearchGoldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6M8.5 11h5M11 8.5v5" />
  </svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01" />
  </svg>
);
const RupeeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M9.5 7h5M9.5 10h5M9.5 7c2.8 0 4 1 4 3H9.5l4.5 5" />
  </svg>
);

export default function ContactPage() {
  return (
    <div className="pg-page">
      {/* hero */}
      <section className="pg-hero">
        <div className="dl-container">
          <p className="pg-crumb"><a href="/">Home</a> &nbsp;/&nbsp; <span>Contact Us</span></p>
          <div className="pg-hero-grid">
            <div>
              <h1 className="pg-h1">Contact<br />Bharat <span className="pg-gold">Gold Buyer</span></h1>
              <p className="pg-sub">
                Have a question about selling gold, silver or diamond jewellery? Our team is
                here to help you with free valuation, purity testing and the selling process.
              </p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
                <a className="pg-btn-outline" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
              </div>
              <div className="pg-hero-line">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <PinIcon size={19} /> South Extension Part I, New Delhi
                </span>
                <span className="pg-sep" />
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <ClockIcon size={19} /> Open all 7 days · 10 AM – 8 PM
                </span>
              </div>
            </div>
            <img className="pg-hero-photo" src="/images/contact-hero.webp"
              alt="Bharat Gold Buyer team member at the South Extension branch counter" />
          </div>

          <div className="pg-info-strip">
            <a href={`tel:${PHONE2}`}>
              <PhoneIcon size={34} />
              <span><small>Call Us</small><span>{PHONE2_D}</span></span>
            </a>
            <a href={`mailto:${EMAIL}`}>
              <MailIcon />
              <span><small>Email Us</small><span>{EMAIL}</span></span>
            </a>
            <a href={MAPS_URL} target="_blank" rel="noreferrer">
              <PinIcon size={34} />
              <span><small>Visit Us</small><span>Get Directions</span></span>
            </a>
          </div>
        </div>
      </section>

      {/* get in touch + callback form */}
      <section className="dl-section">
        <div className="dl-container pg-touch-grid">
          <div>
            <h2 className="dl-h2">Get in Touch With Us</h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#453322", margin: "0 0 14px" }}>
              Tell us what you would like to sell or ask about gold valuation. Our team will
              get back to you.
            </p>
            <div className="pg-contact-rows">
              <div className="pg-contact-row">
                <PhoneIcon size={34} />
                <div>
                  <h3>Call Us</h3>
                  <p><a href={`tel:${PHONE}`}>{PHONE_D}</a><br /><a href={`tel:${PHONE2}`}>{PHONE2_D}</a></p>
                </div>
              </div>
              <div className="pg-contact-row">
                <MailIcon />
                <div>
                  <h3>Email Us</h3>
                  <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                </div>
              </div>
              <div className="pg-contact-row">
                <ClockIcon size={34} />
                <div>
                  <h3>Business Hours</h3>
                  <p>Monday–Sunday · 10:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>
            <a className="pg-wa-link" href={WA} target="_blank" rel="noreferrer">
              <WaIcon /> <span style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>Prefer WhatsApp? Chat with us</span>
            </a>
          </div>
          <CallbackCard
            id="contact-callback"
            title="Request a Callback"
            sub="Share a few details and we will contact you about your enquiry."
            detailed
            note="We'll only contact you about your enquiry."
          />
        </div>
      </section>

      {/* visit branch + real map */}
      <section className="dl-section" style={{ paddingTop: 8 }}>
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Visit Our <span className="dl-gold">South Extension</span> Branch</h2>
          <p className="dl-intro">Bring your jewellery for a free valuation at our branch in New Delhi.</p>
          <div className="pg-visit-grid">
            <div className="pg-map-wrap">
              <div className="pg-map-card">
                <iframe title="Bharat Gold Buyer location — Wazir Nagar, South Extension, New Delhi"
                  src={MAP_EMBED} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div className="pg-metro-bar"><MetroIcon /> Nearest Metro: South Extension (Pink Line)</div>
            </div>
            <div>
              <img className="pg-branch-photo" src="/images/contact-branch.webp"
                alt="Inside the Bharat Gold Buyer South Extension branch" loading="lazy" />
              <div className="pg-branch-box">
                <h3>Our Branch Address</h3>
                <p>1515, Upper Ground Floor, Wazir Nagar,<br />
                  South Extension Part I, Kotla Mubarakpur,<br />
                  New Delhi – 110003</p>
                <p className="pg-hours">Open all 7 days · 10 AM – 8 PM</p>
                <div className="dl-actions" style={{ marginTop: 20 }}>
                  <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
                  <a className="dl-btn-outline-light" href={`tel:${PHONE}`}>Call Now</a>
                </div>
              </div>
            </div>
          </div>
          <div className="pg-visit-foot">
            <span>Call <a href={`tel:${PHONE}`}>{PHONE_D}</a> if you need help finding our branch.</span>
          </div>
        </div>
      </section>

      {/* before you visit */}
      <section className="dl-section" style={{ paddingTop: 8 }}>
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">Before You Visit Us</h2>
          <p className="dl-intro">Here is what you need to know for a comfortable gold selling experience.</p>
          <div className="pg-before-grid">
            <img className="pg-before-photo" src="/images/contact-visit.webp"
              alt="Gold jewellery with a photo ID, ready for a branch visit" loading="lazy" />
            <div className="pg-before-cards">
              <div className="pg-before-card">
                <IdIcon />
                <h3>What to Bring</h3>
                <p>Bring your jewellery, a valid photo ID and purchase bill if available. Additional verification may be required.</p>
              </div>
              <div className="pg-before-card">
                <SearchGoldIcon />
                <h3>Free Gold Evaluation</h3>
                <p>Get your jewellery evaluated and understand the offer before you decide to sell.</p>
              </div>
              <div className="pg-before-card">
                <CalendarIcon />
                <h3>Walk In or Call Ahead</h3>
                <p>Visit during business hours or call us before coming if you have questions.</p>
              </div>
              <div className="pg-before-card">
                <RupeeIcon />
                <h3>Payment Options</h3>
                <p>Payment is arranged after you accept the offer and complete the required verification.</p>
              </div>
            </div>
          </div>
          <div className="pg-doc-band">
            <span>Have questions about the documents you need?{" "}
              <a href="/blog-documents-needed-to-sell-gold">Read Our Selling Guide →</a>
            </span>
            <a className="pg-doc-call" href={`tel:${PHONE}`}>Call {PHONE_D}</a>
          </div>
        </div>
      </section>

      {/* final CTA */}
      <section className="dl-section" style={{ paddingTop: 8 }}>
        <div className="dl-container">
          <div className="pg-cta-banner">
            <img className="pg-cta-photo" src="/images/contact-cta.webp"
              alt="Bharat Gold Buyer team member speaking with a customer on the phone" loading="lazy" />
            <div className="pg-cta-shade" />
            <div className="pg-cta-copy">
              <h2>Still Have a Question?</h2>
              <p>
                Whether you want to know about gold valuation, purity testing or visiting our
                branch, we&rsquo;re happy to help.
              </p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
                <a className="dl-btn-outline-light" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
              </div>
              <a className="pg-cta-faq" href="/faq">Read Frequently Asked Questions</a>
            </div>
            <div className="pg-cta-strip">
              <div><ClockIcon size={22} /> Open all 7 days · 10 AM – 8 PM</div>
              <div><PinIcon size={22} /> South Extension, New Delhi</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
