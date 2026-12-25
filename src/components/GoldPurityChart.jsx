import React from "react";

// Gold Purity Chart section (2026-12-25) — coded recreation of the owner's
// reference, replacing the homepage "Watch Bharat Gold Buyer in Action"
// video section. Real table text; karat meter photo cropped from the
// reference (photo area only, no baked-in text).
const ROWS = [
  ["24KF", "999", "99.9%"],
  ["24KS", "995", "99.5%"],
  ["23K", "958", "95.8%"],
  ["22K", "916", "91.6%"],
  ["20K", "833", "83.3%"],
  ["18K", "750", "75.0%"],
  ["14K", "585", "58.5%"],
];

export default function GoldPurityChart() {
  return (
    <section className="sec pc-sec">
      <div className="ctr">
        <div className="pc-eyebrow"><span aria-hidden="true"></span>Know Your Gold<span aria-hidden="true"></span></div>
        <h2 className="pc-title">Gold Purity Chart</h2>
        <p className="pc-sub">Match the mark on your jewellery to its gold content.</p>
        <div className="pc-grid">
          <div className="pc-table-card">
            <table className="pc-table">
              <thead>
                <tr>
                  <th scope="col">Karat</th>
                  <th scope="col">Fineness</th>
                  <th scope="col">Minimum Gold Content</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([k, f, c]) => (
                  <tr key={k} className={k === "22K" ? "pc-highlight" : undefined}>
                    <td>{k}</td>
                    <td>{f}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="pc-footnote">Fineness is measured in parts per thousand.</p>
          </div>
          <div className="pc-photo-card">
            <img src="/images/purity-karat-meter.webp" width="742" height="384" loading="lazy"
              alt="German Karat Meter (XRF) purity testing machine with a gold bangle inside, at Bharat Gold Buyer" />
            <div className="pc-photo-cta">
              <p>Unsure about your gold?</p>
              <a className="pc-btn" href="/gold-purity-testing">Get a Free Purity Test <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
