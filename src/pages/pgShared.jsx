import React, { useState } from "react";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

// Shared icons + callback form for the Blog / Contact / Why Choose Us
// recreation (2026-12-24). Forms submit through the existing enquiry path
// (Bharat's own EmailJS); enquiry.jsx is untouched.

export const PinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);
export const PhoneIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" />
  </svg>
);
export const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="#25D366" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z" />
  </svg>
);
export const ClockIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />
  </svg>
);
export const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);
export const SearchIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6" />
  </svg>
);
export const MetroIcon = () => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="3" width="14" height="13" rx="3" /><path d="M5 10h14M8.5 20l2-4m5 4-2-4" /><circle cx="9" cy="13.2" r=".6" fill="currentColor" /><circle cx="15" cy="13.2" r=".6" fill="currentColor" />
  </svg>
);
export const LockIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

// Cream "Request a Callback" card. `detailed` adds item-type dropdown +
// optional message (Contact page); the compact variant is name/mobile only
// (Why Choose Us final section). Consent checkbox is required in both.
export function CallbackCard({ id, title, sub, detailed = false, note }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((form) => {
    const item = detailed && form.item ? form.item.value : "Callback request";
    const msg = detailed && form.message ? form.message.value.trim() : "";
    return msg ? `${item} — Message: ${msg}` : item;
  }, setStatus);
  return (
    <div className="pg-form-card" id={id}>
      <h2>{title}</h2>
      <p className="pg-form-sub">{sub}</p>
      <form onSubmit={onSubmit}>
        <div className="pg-form-grid">
          <label className="pg-field">
            Full Name *
            <input id={id + "-name"} name="name" type="text" placeholder="Enter your name" required autoComplete="name" />
          </label>
          <label className="pg-field">
            Mobile Number *
            <input name="phone" type="tel" placeholder="Enter 10-digit mobile number" required pattern="[0-9]{10}" maxLength="10" inputMode="numeric" autoComplete="tel" />
          </label>
          {detailed && (
            <>
              <label className="pg-field full">
                What would you like to sell?
                <select name="item" defaultValue="Gold Jewellery">
                  <option>Gold Jewellery</option>
                  <option>Silver Articles</option>
                  <option>Diamond Jewellery</option>
                  <option>Gold Coins</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="pg-field full">
                Message (optional)
                <textarea name="message" placeholder="Anything you would like us to know?" />
              </label>
            </>
          )}
        </div>
        <label className="pg-consent">
          <input type="checkbox" required />
          <span>I agree to be contacted about {detailed ? "this" : "my"} enquiry.</span>
        </label>
        <button type="submit" className="dl-btn-gold pg-form-btn">Request a Callback</button>
        <p className="pg-form-note"><LockIcon /> {note}</p>
        <p className="pg-form-status" aria-live="polite">
          <EnquiryStatus status={status} defaultText="" />
        </p>
      </form>
    </div>
  );
}

// Scroll to a callback form card and focus its name field.
export function scrollToForm(id) {
  return (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    const input = document.getElementById(id + "-name");
    if (input) setTimeout(() => input.focus({ preventScroll: true }), 550);
  };
}
