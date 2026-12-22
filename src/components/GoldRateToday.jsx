import React from "react";

// Coded Gold Rate Today section (2026-12-22, user design reference) —
// replaces the pasted gold-rate-today.png image with invisible overlay
// links. Real text, real buttons; NO rate number is published — the MCX
// button opens the live exchange quote, the maroon button asks us on
// WhatsApp for today's buying rate.
const MCX_URL = "https://www.moneycontrol.com/commodity/mcx-gold-price/?type=futures&exp=2027-02-05";
const WA_RATE_URL = "https://wa.me/919990780499?text=Hi%2C%20please%20share%20today%27s%20gold%20buying%20rate";

const I = {
  chart: "M4 20V6 M4 20h16 M7 15l4-5 3 3 5-7 M15 6h4v4",
  gem: "M6 3h12l3 5-9 13L3 8l3-5z M3 8h18 M12 21L8.5 8 12 3l3.5 5L12 21",
  weight: "M9 7a3 3 0 1 1 6 0 M5 21l1.5-11h11L19 21H5z M9.5 16h5",
  coins: "M12 3a7 3 0 1 0 0 6 7 3 0 0 0 0-6z M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6 M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6",
  shield: "M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z M9 12l2 2 4-4",
  scale: "M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z",
  bolt: "M13 2L4 14h6l-1 8 9-12h-6l1-8z",
  pin: "M12 21s-7-7.8-7-13a7 7 0 0 1 14 0c0 5.2-7 13-7 13z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};
const Icon = ({ name, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={I[name]} />
  </svg>
);

export default function GoldRateToday() {
  return (
    <section className="grt" aria-label="Gold rate today">
      <div className="grt-inner">
        <h2 className="grt-title">Gold Rate Today</h2>
        <p className="grt-sub">Stay updated with live market prices and<br />know the value of your gold before you sell.</p>
        <div className="grt-divider" aria-hidden="true"><span></span><i>◆</i><span></span></div>

        <div className="grt-grid">
          <div className="grt-photo">
            <img src="/images/gold-rate-photo.webp" width="535" height="595" loading="lazy"
              alt="Gold bangles, necklace, ring and jhumka earrings on a maroon velvet tray" />
          </div>

          <div className="grt-mcx">
            <div className="grt-mcx-head">
              <Icon name="chart" className="grt-mcx-icon" />
              <h3>MCX Gold<br />Market Rate</h3>
            </div>
            <p>Latest Exchange Quote · ₹ per 10 Grams</p>
            <a className="grt-btn-gold" href={MCX_URL} target="_blank" rel="noopener noreferrer">
              Check Gold Rate on MCX <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="grt-worth">
            <h3>Know What Your<br />Gold Is Worth</h3>
            <ul>
              <li><Icon name="gem" /> Gold Purity (Karat)</li>
              <li><Icon name="weight" /> Net Gold Weight</li>
              <li><Icon name="coins" /> Applicable Buying Rate</li>
            </ul>
            <a className="grt-btn-maroon" href={WA_RATE_URL} target="_blank" rel="noopener noreferrer">
              Get Today's Buying Rate <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="grt-features">
          <div><Icon name="shield" /><span>Accurate<br />Valuation</span></div>
          <div><Icon name="scale" /><span>Transparent<br />Process</span></div>
          <div><Icon name="bolt" /><span>Instant<br />Payment</span></div>
          <div><Icon name="pin" /><span>Visit Us in<br />South Extension</span></div>
        </div>

        <p className="grt-disclaimer">
          <span aria-hidden="true">ⓘ</span> MCX gold futures prices are market reference rates, not our final
          jewellery purchase price. Quotes may be delayed. Final offer follows physical evaluation.
        </p>
      </div>
    </section>
  );
}
