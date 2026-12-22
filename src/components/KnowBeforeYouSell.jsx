import React from "react";

const ROWS = [
  ["Purity Testing", "Free German Karat Meter testing", "Is testing done in front of you?"],
  ["Jewellery Safety", "Non-destructive purity testing", "Will testing damage your jewellery?"],
  ["Gold Valuation", "Weight, purity and buying rate explained", "Are all deductions disclosed?"],
  ["Payment Options", "Cash, cheque or bank transfer", "When and how will you be paid?"],
  ["Purchase Bill", "Evaluation even without a bill*", "What documents are required?"],
  ["Freedom to Decide", "No obligation to sell", "Can you decline the offer?"],
];

const CSS = `
.kb-sec{padding:76px 20px;background:linear-gradient(180deg,#fffdf7,#fdf3df)}
.kb-wrap{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:400px 1fr;gap:48px;align-items:center}
.kb-photo{min-height:600px;border-radius:220px 220px 26px 26px;background-image:url("/images/image-d35ccf3a.png");background-repeat:no-repeat;background-size:auto 118%;background-position:left center;box-shadow:0 28px 60px rgba(90,60,20,.28);border:4px solid #f0d9a0}
.kb-title{font-size:clamp(30px,4vw,46px);line-height:1.15;margin:0 0 10px;color:#300B0B}
.kb-sub{font-size:clamp(17px,2vw,21px);margin:0 0 26px;color:#6b4a1f;font-weight:600}
.kb-tablewrap{overflow-x:auto;border-radius:18px;box-shadow:0 18px 44px rgba(90,60,20,.14)}
.kb-table{width:100%;border-collapse:collapse;background:#fff;font-size:15.5px;min-width:560px}
.kb-table th,.kb-table td{padding:14px 16px;text-align:left;vertical-align:top;border-bottom:1px solid #f0e2c4;line-height:1.45;color:#3a2a1a}
.kb-table thead th{background:#300B0B;color:#f7d98a;font-size:16px}
.kb-table td:first-child{font-weight:700;color:#300B0B;white-space:nowrap}
.kb-table td:nth-child(2),.kb-table th:nth-child(2){background:#fdf0cd}
.kb-table thead th:nth-child(2){background:#5a3410;color:#ffe9ad}
.kb-tick{color:#c98a12;font-weight:900;margin-right:8px}
.kb-note{font-size:13px;color:#7a6748;margin:16px 0 24px;line-height:1.55}
.kb-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap}
.kb-btn{display:inline-block;background:#300B0B;color:#f7d98a;padding:15px 32px;border-radius:999px;font-weight:700;text-decoration:none;box-shadow:0 14px 30px rgba(48,11,11,.3)}
.kb-link{color:#300B0B;font-weight:700;text-decoration:underline;text-underline-offset:4px}
@media(max-width:900px){.kb-wrap{grid-template-columns:1fr;gap:30px}.kb-photo{min-height:440px;max-width:440px;width:100%;margin:0 auto;background-size:auto 122%}}
@media(max-width:640px){.kb-sec{padding:52px 14px}.kb-photo{min-height:400px}.kb-table{font-size:13.5px;min-width:0}.kb-table th,.kb-table td{padding:10px 9px}.kb-table td:first-child{white-space:normal}.kb-actions{gap:16px}}
`;

export default function KnowBeforeYouSell() {
  return (
    <section className="kb-sec" id="know-before-you-sell" aria-label="Know before you sell your gold">
      <style>{CSS}</style>
      <div className="kb-wrap">
        <div className="kb-photo" role="img" aria-label="Woman wearing gold jewellery" />
        <div>
          <h2 className="kb-title">Know Before You Sell Your Gold</h2>
          <p className="kb-sub">Compare the process, not just the price.</p>
          <div className="kb-tablewrap">
            <table className="kb-table">
              <thead><tr><th>What Matters</th><th>Bharat Gold Buyer</th><th>Ask Any Gold Buyer</th></tr></thead>
              <tbody>
                {ROWS.map(([a, b, c]) => (
                  <tr key={a}><td>{a}</td><td><span className="kb-tick">✓</span>{b}</td><td>{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="kb-note">*Purchase subject to identity and ownership verification. Payment subject to applicable requirements.</p>
          <div className="kb-actions">
            <a className="kb-btn" href="#enquire">Get Free Gold Valuation</a>
            <a className="kb-link" href="/process">Explore Our Gold Buying Process</a>
          </div>
        </div>
      </div>
    </section>
  );
}
