import React, { useState } from "react";
import { PHONE, PHONE_D, WA } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap');
.cb-sec{position:relative;padding:84px 20px;background:linear-gradient(180deg,#fffaf0,#fdf3df);overflow:hidden}
.cb-sec::before{content:"";position:absolute;left:-120px;top:0;width:340px;height:100%;background:url("/images/297d15a0-0e19-4801-b4f1-60b2850275d6.png") left center/cover no-repeat;opacity:.16;mask-image:linear-gradient(90deg,#000 30%,transparent);-webkit-mask-image:linear-gradient(90deg,#000 30%,transparent);pointer-events:none}
.cb-wrap{position:relative;max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr 1.05fr;gap:56px;align-items:center}
.cb-orn{display:flex;align-items:center;gap:14px;justify-content:center;max-width:340px;margin:0 auto 18px;color:#c98a12}
.cb-orn::before,.cb-orn::after{content:"";height:1px;flex:1;background:#d9a441}
.cb-title{font-family:'Playfair Display',Georgia,serif;font-size:clamp(36px,4.6vw,58px);line-height:1.12;color:#6d0f1d;margin:0 0 20px;font-weight:800}
.cb-sub{font-size:17px;line-height:1.65;color:#2b2118;margin:0 0 30px;max-width:520px}
.cb-points{list-style:none;margin:0 0 30px;padding:0;display:grid;gap:20px}
.cb-points li{display:flex;align-items:center;gap:18px;font-size:19px;color:#1d1712;font-weight:500}
.cb-points svg{width:40px;height:40px;flex-shrink:0}
.cb-divider{border:none;border-top:1px solid #d9b96a;margin:0 0 22px;max-width:560px}
.cb-direct{font-size:16px;color:#2b2118;margin:0 0 14px}
.cb-btns{display:flex;gap:16px;flex-wrap:wrap}
.cb-btn{display:inline-flex;align-items:center;gap:10px;border:1.5px solid #6d0f1d;color:#6d0f1d;background:rgba(255,255,255,.55);border-radius:10px;padding:13px 24px;font-size:17px;font-weight:700;text-decoration:none}
.cb-btn svg{width:24px;height:24px;fill:#6d0f1d}
.cb-btn:hover{background:#6d0f1d;color:#fff}
.cb-btn:hover svg{fill:#fff}
.cb-card{background:#fffdf8;border:1px solid #ecd9ac;border-radius:20px;box-shadow:0 24px 60px rgba(90,60,20,.16);padding:38px 40px 30px}
.cb-card h2{font-family:'Playfair Display',Georgia,serif;font-size:clamp(30px,3.4vw,42px);color:#6d0f1d;margin:0 0 8px;font-weight:800;line-height:1.15}
.cb-card>p{font-size:16.5px;color:#2b2118;margin:0 0 26px}
.cb-form{display:grid;gap:18px}
.cb-2col{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.cb-label{display:grid;gap:8px;font-size:15.5px;font-weight:700;color:#1d1712}
.cb-label em{color:#c0392b;font-style:normal}
.cb-label input,.cb-label select{border:1px solid #cbbfae;border-radius:8px;padding:13px 14px;font-family:'Poppins',sans-serif;font-size:15px;background:#fff;color:#2b2118;width:100%;box-sizing:border-box}
.cb-label input::placeholder{color:#8a7d6d}
.cb-label input:focus,.cb-label select:focus{outline:2px solid #d9a441;border-color:#d9a441}
.cb-radio-label{font-size:15.5px;font-weight:700;color:#1d1712;margin:0 0 10px}
.cb-radios{display:flex;gap:34px;flex-wrap:wrap}
.cb-radios label{display:inline-flex;align-items:center;gap:9px;font-size:16px;color:#1d1712;cursor:pointer}
.cb-radios input{width:21px;height:21px;accent-color:#6d0f1d;margin:0}
.cb-consent{display:flex;align-items:flex-start;gap:11px;font-size:15.5px;color:#2b2118;cursor:pointer}
.cb-consent input{width:21px;height:21px;flex-shrink:0;accent-color:#6d0f1d;margin:1px 0 0}
.cb-submit{background:linear-gradient(180deg,#d9a92e,#b8860b);color:#fff;border:none;border-radius:10px;padding:17px;font-family:'Poppins',sans-serif;font-size:19px;font-weight:700;cursor:pointer;width:100%}
.cb-submit:hover{filter:brightness(1.06)}
.cb-note{display:flex;align-items:center;justify-content:center;gap:8px;font-size:14.5px;color:#2b2118;margin:0;text-align:center}
.cb-note svg{width:17px;height:17px;flex-shrink:0}
@media(max-width:900px){.cb-sec{padding:56px 16px}.cb-wrap{grid-template-columns:1fr;gap:40px}.cb-card{padding:28px 22px 24px}.cb-2col{grid-template-columns:1fr}.cb-points li{font-size:17px}.cb-sec::before{opacity:.08}}
`;

const ScaleIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#c98a12" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M24 6v30M14 42h20M24 12H10M24 12h14" />
    <path d="M10 12l-6 12h12l-6-12zM38 12l-6 12h12l-6-12z" />
    <path d="M4 24a6 6 0 0 0 12 0M32 24a6 6 0 0 0 12 0" />
    <circle cx="24" cy="6" r="2.4" fill="#c98a12" />
  </svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#c98a12" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 16l8-5 10 7 10-7 8 5-4 10-6-4" />
    <path d="M14 24l8 8a4 4 0 0 0 6 0l6-6" />
    <path d="M10 30l6 6M38 30l-4 4" />
  </svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#c98a12" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="10" width="30" height="30" rx="4" />
    <path d="M6 19h30M14 5v8M28 5v8" />
    <path d="M33 33c1 4 4 7 8 8l3-3-5-3-2 2c-2-1-3-2-4-4l2-2-3-5-3 3c0 1 2 3 4 4z" fill="#fdf3df" />
  </svg>
);
const LotusIcon = () => (
  <svg width="34" height="22" viewBox="0 0 34 22" fill="none" stroke="#c98a12" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M17 3c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10z" />
    <path d="M7 7c3.5.5 6 3 7 6.5C10.5 13 8 10.5 7 7zM27 7c-3.5.5-6 3-7 6.5C23.5 13 26 10.5 27 7z" />
    <path d="M4 16c4 3 8.5 4.5 13 4.5S26 19 30 16" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>
);
const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#c98a12" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <rect x="5" y="10" width="14" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    <circle cx="12" cy="15" r="1.6" fill="#c98a12" stroke="none" />
  </svg>
);

export default function CallbackSection() {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler((f) => {
    const parts = [f.item.value];
    const method = f.querySelector('input[name="contactMethod"]:checked');
    if (method) parts.push("Preferred contact: " + method.value);
    parts.push("Callback request (homepage)");
    return parts.join(" | ");
  }, setStatus);
  return (
    <section className="cb-sec" id="enquire" aria-label="Request a callback from Bharat Gold Buyer">
      <style>{CSS}</style>
      <div className="cb-wrap">
        <div>
          <div className="cb-orn" aria-hidden="true"><LotusIcon /></div>
          <h2 className="cb-title">Curious About Your Gold&rsquo;s Value?</h2>
          <p className="cb-sub">Not sure whether to sell? Talk to us first. We&rsquo;ll explain the process and help you understand your jewellery&rsquo;s value — with no pressure to sell.</p>
          <ul className="cb-points">
            <li><ScaleIcon /> Free Valuation</li>
            <li><HandshakeIcon /> No Obligation to Sell</li>
            <li><CalendarIcon /> We&rsquo;ll Call at Your Convenience</li>
          </ul>
          <hr className="cb-divider" />
          <p className="cb-direct">Prefer to talk directly?</p>
          <div className="cb-btns">
            <a className="cb-btn" href={WA} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp Us</a>
            <a className="cb-btn" href={`tel:${PHONE}`}><PhoneIcon /> {PHONE_D}</a>
          </div>
        </div>
        <div className="cb-card">
          <h2>Let Us Call You Back</h2>
          <p>Share a few details and our team will get in touch.</p>
          <form className="cb-form" id="callback-form" onSubmit={onSubmit}>
            <div className="cb-2col">
              <label className="cb-label">Full Name <em>*</em>
                <input type="text" name="name" placeholder="Enter your full name" required autoComplete="name" />
              </label>
              <label className="cb-label">Mobile Number <em>*</em>
                <input type="tel" name="phone" placeholder="Enter your mobile number" required pattern="[0-9]{10}" maxLength="10" inputMode="numeric" autoComplete="tel" />
              </label>
            </div>
            <label className="cb-label">What would you like to sell? <em>*</em>
              <select name="item" required defaultValue="">
                <option value="" disabled>Select an item</option>
                <option>Gold Jewellery</option>
                <option>Silver Items</option>
                <option>Diamond Jewellery</option>
                <option>Gold / Silver Coins</option>
                <option>Pledged Gold Release</option>
                <option>Other</option>
              </select>
            </label>
            <div>
              <p className="cb-radio-label">Preferred Contact Method (Optional)</p>
              <div className="cb-radios">
                <label><input type="radio" name="contactMethod" value="Phone Call" defaultChecked /> Phone Call</label>
                <label><input type="radio" name="contactMethod" value="WhatsApp" /> WhatsApp</label>
              </div>
            </div>
            <label className="cb-consent">
              <input type="checkbox" name="consent" required />
              <span>I agree to be contacted about my enquiry.</span>
            </label>
            <button type="submit" className="cb-submit">Request a Callback</button>
            <p className="cb-note"><LockIcon /> <EnquiryStatus status={status} defaultText="Only about your enquiry. No obligation to sell." /></p>
          </form>
        </div>
      </div>
    </section>
  );
}
