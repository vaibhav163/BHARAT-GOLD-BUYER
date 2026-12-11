import React, { useState, useRef, useEffect } from "react";
import { PHONE, PHONE_D, WA, MAPS_URL } from "../config.js";

// Rule-based assistant (no AI API, no keys). Answers only from approved
// business information; never quotes a gold rate — directs to call/visit.
const ANSWERS = [
  [/without bill|no bill|bill nahi/i, "Yes, you can sell gold without the original bill at our South Extension branch. Bring one valid government photo ID (Aadhaar, PAN, driving licence or passport). Purity is decided by the free German Karat Meter test, not the paperwork."],
  [/document|id proof|aadhaar|pan card/i, "You need one valid government photo ID — Aadhaar, PAN, driving licence or passport. A PAN card is needed if the transaction is ₹2 lakh or above. Original bills are helpful if you have them, but not compulsory."],
  [/rate|price|bhav|kitna milega|value/i, "Gold rates change every day, so we don't print a rate on the website — it would be stale within hours. Call or WhatsApp us on " + PHONE_D + " for today's buying rate, or use the Gold Value Calculator on this page with the rate we share. Your final valuation is calculated in front of you at the counter."],
  [/silver|chandi/i, "Yes, we buy silver jewellery, utensils, pooja articles and coins. They are weighed in front of you and valued by weight and purity. Walk in any day, 10 AM–8 PM — no appointment needed."],
  [/diamond|heera/i, "Yes, we buy diamond jewellery — rings, solitaires, earrings and sets. Diamonds are assessed alongside the gold or platinum setting by our trained staff, and the figures are explained before you decide."],
  [/pledged|loan|girvi/i, "Yes, we offer pledged gold release assistance. We help you settle the loan, release the gold and keep the difference. Call us on " + PHONE_D + " with your loan details and we'll guide you."],
  [/coin/i, "Yes, we buy gold and silver coins — bank, investment, temple and commemorative coins and bars — valued by weight and purity at the day's rate."],
  [/broken|damaged|toota/i, "Broken or damaged gold is welcome — broken chains, single earrings, dented bangles. Condition does not matter; the metal and its tested purity decide the value."],
  [/branch|address|location|where|kahan|direction|metro/i, "Our only branch: 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi 110003. Nearest metro: South Extension (Pink Line). Open all 7 days, 10:00 AM – 8:00 PM."],
  [/time|open|hour|timing|kab/i, "We are open all 7 days, Monday to Sunday, 10:00 AM – 8:00 PM. No appointment is needed — just walk in."],
  [/payment|pay|cash|bank|cheque/i, "Once you accept our offer, payment is made in the same visit by cash, cheque or bank transfer, with a proper invoice. If you don't accept, you take your items back — free, no obligation."],
  [/test|purity|karat|machine/i, "Purity is tested free on a German Karat Meter (XRF) — completely non-destructive, no acid, no scratching. The measured purity is shown on screen in front of you."],
  [/sell|bechna|gold/i, "Selling is simple: visit our South Extension branch with your items and one photo ID, get free German Karat Meter testing and a transparent valuation, and receive payment in the same visit if you accept. No obligation to sell."],
  [/human|team|call|phone|talk|speak/i, "You can speak to our team directly — call " + PHONE_D + " or tap the WhatsApp button below. Open all 7 days, 10 AM–8 PM."],
];
const FALLBACK = "I can help with selling gold, silver and diamonds, documents, testing, payment and reaching our branch. For anything else, call us on " + PHONE_D + " — open all 7 days, 10 AM–8 PM.";
const CHIPS = ["Sell My Gold", "Check Gold Value", "Sell Silver", "Sell Diamonds", "Sell Gold Without Bill", "Required Documents", "Today's Gold Buying Rate", "Locate Our Branch", "Speak to Our Team"];

function answerFor(text) {
  for (const [re, a] of ANSWERS) if (re.test(text)) return a;
  return FALLBACK;
}

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Namaste! I'm the Bharat Gold Buyer assistant. Ask me about selling gold, silver or diamonds, documents, testing or reaching our South Extension branch." },
  ]);
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs, open]);

  const ask = (text) => {
    const q = (text || "").trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "bot", text: answerFor(q) }]);
    setInput("");
  };

  return (
    <>
      {open ? (
        <div className="ai-panel" role="dialog" aria-label="Bharat Gold Buyer AI Assistant">
          <div className="ai-head">
            <div>
              <strong>Bharat Gold Buyer AI Assistant</strong>
              <span>Instant answers · Open all 7 days, 10 AM–8 PM</span>
            </div>
            <button type="button" className="ai-close" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="ai-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={"ai-msg " + m.from}>{m.text}</div>
            ))}
            <div className="ai-chips">
              {CHIPS.map((c) => (
                <button type="button" key={c} onClick={() => ask(c)}>{c}</button>
              ))}
            </div>
          </div>
          <form className="ai-input-row" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about selling gold, documents..." aria-label="Ask the assistant" />
            <button type="submit" className="ai-send">Send</button>
          </form>
          <div className="ai-actions">
            <a className="ai-call" href={`tel:${PHONE}`}>Call {PHONE_D}</a>
            <a className="ai-wa" href={WA} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <a className="ai-dir" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions to Our Branch →</a>
        </div>
      ) : null}
      <button type="button" className="ai-pill" aria-expanded={open} onClick={() => setOpen(!open)}>
        ✦ AI Assistant
      </button>
    </>
  );
}
