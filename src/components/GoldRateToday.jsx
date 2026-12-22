import React from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap');
.gr-sec{padding:84px 20px;background:linear-gradient(180deg,#fffaf0,#fdf3df)}
.gr-wrap{max-width:1180px;margin:0 auto}
.gr-top{display:grid;grid-template-columns:.85fr 1.6fr;gap:44px;align-items:center}
.gr-photo{width:100%;height:100%;min-height:380px;object-fit:cover;border-radius:20px;display:block;box-shadow:0 18px 40px rgba(92,10,24,.18)}
.gr-title{font-family:'Playfair Display',Georgia,serif;font-size:clamp(40px,5vw,62px);line-height:1.1;color:#141b33;margin:0 0 14px;font-weight:800;text-align:center}
.gr-sub{font-size:18.5px;line-height:1.55;color:#3c4257;margin:0 auto 18px;max-width:640px;text-align:center}
.gr-divider{display:flex;align-items:center;gap:16px;max-width:560px;margin:0 auto 30px}
.gr-divider::before,.gr-divider::after{content:"";flex:1;height:1px;background:#d9b96a}
.gr-divider svg{width:26px;height:26px;flex-shrink:0}
.gr-cards{display:grid;grid-template-columns:1.15fr .85fr;gap:26px;align-items:stretch}
.gr-mcx{background:linear-gradient(145deg,#0d1b3e,#081228);border-radius:20px;padding:34px 34px 30px;color:#fff;display:flex;flex-direction:column;justify-content:center}
.gr-mcx-head{display:flex;gap:20px;align-items:center;margin-bottom:16px}
.gr-mcx-head svg{width:74px;height:60px;flex-shrink:0}
.gr-mcx h3{font-family:'Poppins',sans-serif;font-size:clamp(26px,2.6vw,34px);line-height:1.2;margin:0;font-weight:800;color:#fff}
.gr-mcx p{margin:0 0 26px;font-size:17px;color:#d7deef}
.gr-btn-mcx{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(180deg,#f0cd6b,#d9a441);color:#1d1403;font-family:'Poppins',sans-serif;font-weight:800;font-size:17.5px;border-radius:12px;padding:16px 26px;text-decoration:none}
.gr-btn-mcx:hover{filter:brightness(1.06)}
.gr-worth{background:#fffdf7;border:1.5px solid #d9b96a;border-radius:20px;padding:30px 32px;display:flex;flex-direction:column}
.gr-worth h3{font-family:'Poppins',sans-serif;font-size:clamp(23px,2.3vw,29px);line-height:1.25;margin:0 0 18px;font-weight:800;color:#141b33;text-align:center}
.gr-worth ul{list-style:none;margin:0 0 24px;padding:0}
.gr-worth li{display:flex;align-items:center;gap:16px;padding:14px 2px;border-top:1px solid #ead9ae;font-size:17.5px;color:#241a10;font-weight:600}
.gr-worth li svg{width:34px;height:34px;flex-shrink:0}
.gr-btn-rate{margin-top:auto;display:inline-flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(180deg,#7a1224,#5c0a18);color:#fff;font-family:'Poppins',sans-serif;font-weight:800;font-size:17.5px;border-radius:12px;padding:16px 24px;text-decoration:none}
.gr-btn-rate:hover{filter:brightness(1.12)}
.gr-points{display:grid;grid-template-columns:repeat(4,1fr);margin:44px 0 26px}
.gr-point{display:flex;align-items:center;justify-content:center;gap:16px;padding:6px 18px;position:relative;font-family:'Poppins',sans-serif;font-size:18px;font-weight:700;color:#241a10;line-height:1.35}
.gr-point+.gr-point::before{content:"";position:absolute;left:0;top:10%;height:80%;width:1px;background:#d9b96a}
.gr-point svg{width:46px;height:46px;flex-shrink:0}
.gr-note{display:flex;gap:12px;align-items:flex-start;background:#f3e7cf;border-radius:14px;padding:16px 22px;font-size:15px;line-height:1.6;color:#4a3a20}
.gr-note svg{width:22px;height:22px;flex-shrink:0;margin-top:2px}
@media(max-width:1000px){.gr-top{grid-template-columns:1fr}.gr-photo{min-height:0;height:300px}.gr-cards{grid-template-columns:1fr}.gr-points{grid-template-columns:repeat(2,1fr);gap:26px 0}.gr-point:nth-child(3)::before{display:none}}
@media(max-width:560px){.gr-sec{padding:56px 14px}.gr-photo{height:230px}.gr-mcx,.gr-worth{padding:26px 22px}.gr-points{grid-template-columns:1fr;gap:18px}.gr-point{justify-content:flex-start;padding:0 6px}.gr-point::before{display:none!important}.gr-btn-mcx,.gr-btn-rate{width:100%}}
`;

const Diamond = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.4" strokeLinejoin="round">
    <path d="M10 16l6-8h16l6 8-14 24z" /><path d="M10 16h28M24 40L17 16l4-8M24 40l7-24-4-8" />
  </svg>
);
const Chart = () => (
  <svg viewBox="0 0 80 64" aria-hidden="true">
    <path d="M6 22L30 10l14 8L68 4" fill="none" stroke="#e8bc4a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M56 2h14v14" fill="none" stroke="#e8bc4a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="8" y="40" width="11" height="20" rx="2" fill="#e8bc4a" />
    <rect x="27" y="32" width="11" height="28" rx="2" fill="#e8bc4a" />
    <rect x="46" y="24" width="11" height="36" rx="2" fill="#e8bc4a" />
    <rect x="65" y="14" width="11" height="46" rx="2" fill="#e8bc4a" opacity="0.55" />
  </svg>
);
const Weight = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="10" r="5" /><path d="M14 40l4-20h12l4 20z" />
  </svg>
);
const Coins = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.6">
    <ellipse cx="20" cy="34" rx="13" ry="6" /><path d="M7 34v-7c0 3.3 5.8 6 13 6s13-2.7 13-6v7" />
    <ellipse cx="28" cy="18" rx="13" ry="6" /><path d="M15 18v-6c0 3.3 5.8 6 13 6s13-2.7 13-6v6" />
  </svg>
);
const Shield = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" /><path d="M16 24l6 6 11-12" />
  </svg>
);
const Scales = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="6" r="3" /><path d="M24 9v29M6 13h36M10 13L4 26M10 13l6 13M38 13l-6 13M38 13l6 13" />
    <path d="M2 26h14c0 5-3 8-7 8s-7-3-7-8zM32 26h14c0 5-3 8-7 8s-7-3-7-8zM14 42h20" />
  </svg>
);
const Bolt = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.6" strokeLinejoin="round">
    <path d="M27 3L10 28h11l-4 17 19-26H24z" />
  </svg>
);
const Pin = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#c99612" strokeWidth="2.6">
    <path d="M24 44S10 30 10 19a14 14 0 1128 0c0 11-14 25-14 25z" /><circle cx="24" cy="19" r="5.5" />
  </svg>
);
const Info = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#8a5f08" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><path d="M12 11v6M12 7.5v.5" />
  </svg>
);

export default function GoldRateToday() {
  return (
    <section className="gr-sec" id="gold-rate-today" aria-label="Gold rate today">
      <style>{CSS}</style>
      <div className="gr-wrap">
        <div className="gr-top">
          <img
            className="gr-photo"
            src="/images/297d15a0-0e19-4801-b4f1-60b2850275d6.png"
            alt="Gold bangles and jewellery valued at Bharat Gold Buyer, South Extension, Delhi"
            loading="lazy"
          />
          <div>
            <h2 className="gr-title">Gold Rate Today</h2>
            <p className="gr-sub">Stay updated with live market prices and know the value of your gold before you sell.</p>
            <div className="gr-divider"><Diamond /></div>
            <div className="gr-cards">
              <div className="gr-mcx">
                <div className="gr-mcx-head">
                  <Chart />
                  <h3>MCX Gold<br />Market Rate</h3>
                </div>
                <p>Latest Exchange Quote · ₹ per 10 Grams</p>
                <a className="gr-btn-mcx" href="https://www.mcxindia.com/market-data/market-watch" target="_blank" rel="noreferrer">
                  Check Gold Rate on MCX <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="gr-worth">
                <h3>Know What Your<br />Gold Is Worth</h3>
                <ul>
                  <li><Diamond /> Gold Purity (Karat)</li>
                  <li><Weight /> Net Gold Weight</li>
                  <li><Coins /> Applicable Buying Rate</li>
                </ul>
                <a className="gr-btn-rate" href="#enquire">Get Today’s Buying Rate <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </div>
        <div className="gr-points">
          <div className="gr-point"><Shield /><span>Accurate<br />Valuation</span></div>
          <div className="gr-point"><Scales /><span>Transparent<br />Process</span></div>
          <div className="gr-point"><Bolt /><span>Instant<br />Payment</span></div>
          <div className="gr-point"><Pin /><span>Visit Us in<br />South Extension</span></div>
        </div>
        <div className="gr-note">
          <Info />
          <span>MCX gold futures prices are market reference rates, not our final jewellery purchase price. Quotes may be delayed. Final offer follows physical evaluation.</span>
        </div>
      </div>
    </section>
  );
}
