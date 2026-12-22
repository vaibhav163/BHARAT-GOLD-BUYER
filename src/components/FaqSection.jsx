import React, { useState } from "react";
import { PHONE, WA } from "../config.js";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap');
.fq-sec{padding:84px 20px;background:linear-gradient(180deg,#fffaf0,#fdf3df)}
.fq-wrap{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:.92fr 1.35fr;gap:56px;align-items:start}
.fq-title{font-family:'Playfair Display',Georgia,serif;font-size:clamp(38px,4.6vw,58px);line-height:1.12;color:#6d0f1d;margin:0 0 18px;font-weight:800}
.fq-line{width:110px;height:3px;background:#d9a441;border:none;margin:0 0 20px}
.fq-sub{font-size:18px;line-height:1.55;color:#1d1712;margin:0 0 26px;max-width:420px}
.fq-img{width:100%;height:280px;object-fit:cover;border-radius:14px;display:block;margin:0 0 26px}
.fq-card{background:#5c0a18;border-radius:14px;padding:26px 28px;color:#fff}
.fq-card-top{display:flex;gap:20px;align-items:center;margin:0 0 22px}
.fq-card-top svg{width:56px;height:44px;flex-shrink:0}
.fq-card-divider{width:1px;align-self:stretch;background:rgba(217,164,65,.7)}
.fq-card h3{font-family:'Playfair Display',Georgia,serif;font-size:27px;margin:0 0 6px;font-weight:700}
.fq-card p{margin:0;font-size:15.5px;color:#f7ead2}
.fq-btns{display:flex;gap:16px;flex-wrap:wrap}
.fq-btn{display:inline-flex;align-items:center;gap:10px;border-radius:10px;padding:13px 26px;font-size:16.5px;font-weight:700;text-decoration:none}
.fq-btn svg{width:22px;height:22px}
.fq-btn-wa{background:linear-gradient(180deg,#e3b93e,#c99612);color:#2b1a05}
.fq-btn-wa svg{fill:#2b1a05}
.fq-btn-call{border:1.5px solid #d9a441;color:#fff;background:transparent}
.fq-btn-call svg{fill:#fff}
.fq-btn:hover{filter:brightness(1.08)}
.fq-list{display:grid}
.fq-item{border-bottom:1px solid #e3cf9f}
.fq-item.open{background:#f7ead0;border-radius:14px;border-bottom:none;padding:6px 22px 18px}
.fq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;background:none;border:none;cursor:pointer;text-align:left;padding:20px 4px;font-family:'Poppins',sans-serif;font-size:clamp(17px,1.8vw,21px);font-weight:700;color:#2b1408}
.fq-item.open .fq-q{padding-left:0;padding-right:0}
.fq-sign{color:#c98a12;font-size:28px;font-weight:400;line-height:1;flex-shrink:0}
.fq-a{font-size:16.5px;line-height:1.65;color:#2b2118;margin:0;padding:0 44px 20px 4px}
.fq-item.open .fq-a{padding-left:0;padding-bottom:4px}
.fq-all{display:inline-block;margin-top:26px;color:#6d0f1d;font-size:16.5px;font-weight:600;text-decoration:underline;text-underline-offset:4px}
@media(max-width:900px){.fq-sec{padding:56px 16px}.fq-wrap{grid-template-columns:1fr;gap:36px}.fq-img{height:220px}.fq-a{padding-right:8px}.fq-card{padding:22px}.fq-btns .fq-btn{flex:1;justify-content:center}}
`;

const FAQS = [
  ["Do I need an appointment to visit your branch?",
   "No. You can walk into our South Extension branch during business hours for a free valuation."],
  ["What types of gold items do you buy?",
   "We purchase all types of gold items including jewellery (rings, necklaces, bracelets, earrings, bangles and chains), gold coins, gold bars, broken or old gold jewellery, and any other gold items regardless of condition. We also buy silver items and diamond jewellery. Gold of all purities is accepted and tested in front of you."],
  ["How do you determine the price of my gold?",
   "We use a German Karat Meter machine that determines the exact purity of your gold without damaging it. Our pricing is based on the current market rate, the weight of your items, and their tested purity. You see the entire evaluation process and receive a transparent breakdown of the pricing before you decide."],
  ["Is gold purity testing free?",
   "Yes. There are absolutely no charges for testing, evaluation, or consultation. Our expert evaluation is completely free, and you're under no obligation to sell. We believe in transparent, honest service with no hidden fees."],
  ["How soon will I get paid?",
   "Payment is instant. Once you accept our offer, you can choose to receive payment via cash, cheque, or bank transfer immediately, at the counter, in the same visit."],
  ["What documents do I need to sell my gold?",
   "You'll need a valid government-issued photo ID (Aadhaar Card, PAN Card, Driving License, or Passport) and address proof. For high-value transactions, additional documentation may be required as per government regulations — PAN is required for transactions of ₹2 lakh and above."],
  ["Is it safe to sell gold at Bharat Gold Buyer?",
   "Yes. We are an established gold buyer with a fixed branch at Wazir Nagar, South Extension. All transactions are conducted transparently at the counter, with proper documentation and receipts. Our premises are secure, and we follow all government regulations for precious metal trading."],
];

const ChatIcon = () => (
  <svg viewBox="0 0 56 44" fill="none" stroke="#d9a441" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 6h30a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H20l-9 8v-8H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" transform="translate(2 0)" />
    <circle cx="17" cy="18" r="1.8" fill="#d9a441" stroke="none" />
    <circle cx="25" cy="18" r="1.8" fill="#d9a441" stroke="none" />
    <circle cx="33" cy="18" r="1.8" fill="#d9a441" stroke="none" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>
);

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="fq-sec" aria-label="Frequently asked questions about selling gold at Bharat Gold Buyer">
      <style>{CSS}</style>
      <div className="fq-wrap">
        <div>
          <h2 className="fq-title">Frequently Asked Questions</h2>
          <hr className="fq-line" />
          <p className="fq-sub">Everything you need to know before selling your gold.</p>
          <img className="fq-img" src="/images/297d15a0-0e19-4801-b4f1-60b2850275d6.png" alt="Gold bangles and jewellery valued at Bharat Gold Buyer, South Extension, Delhi" loading="lazy" />
          <div className="fq-card">
            <div className="fq-card-top">
              <ChatIcon />
              <span className="fq-card-divider" aria-hidden="true" />
              <div>
                <h3 style={{ color: "#fff" }}>Still have a question?</h3>
                <p>Talk to our team in South Extension.</p>
              </div>
            </div>
            <div className="fq-btns">
              <a className="fq-btn fq-btn-wa" href={WA} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp Us</a>
              <a className="fq-btn fq-btn-call" href={`tel:${PHONE}`}><PhoneIcon /> Call Now</a>
            </div>
          </div>
        </div>
        <div>
          <div className="fq-list">
            {FAQS.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div className={"fq-item" + (isOpen ? " open" : "")} key={q}>
                  <button type="button" className="fq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{q}</span>
                    <span className="fq-sign" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && <p className="fq-a">{a}</p>}
                </div>
              );
            })}
          </div>
          <a className="fq-all" href="/faq">View All FAQs</a>
        </div>
      </div>
    </section>
  );
}
