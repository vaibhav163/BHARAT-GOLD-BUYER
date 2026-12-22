import React from "react";

// Coded stats strip (2026-12-22) — replaces the pasted stats-strip.png image,
// sized to the site's proportions per user feedback ("image jyada badi lag
// rahi hai, site ke hisab se customize karo"). Figures are the user's own.
const ICONS = {
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4 M7.5 14h2.5M11 14h2.5M14.5 14h2.5M7.5 17h2.5M11 17h2.5",
  users: "M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3 2.8-4.5 5.5-4.5S12.7 17 13.5 20 M16 4.6a3.5 3.5 0 0 1 0 6.8 M17.5 15.7c2 .4 3.5 1.8 4 4.3",
  scale: "M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z",
  pin: "M12 21s-7-7.8-7-13a7 7 0 0 1 14 0c0 5.2-7 13-7 13z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

const STATS = [
  ["calendar", "5+ Years", "Industry Experience"],
  ["users", "2,000+", "Customers Served"],
  ["star", "4.8 / 5", "Google Rating · 49 Reviews"],
  ["calendar", "7 Days", "Open Every Week"],
  ["scale", "Free Testing", "Gold Purity & Valuation"],
  ["pin", "South Extension", "Our Delhi Branch"],
];

export default function StatsStrip() {
  return (
    <section className="stats-strip" aria-label="Bharat Gold Buyer at a glance">
      <div className="stats-grid">
        {STATS.map(([icon, num, label]) => (
          <div className="stat-cell" key={label}>
            {icon === "star" ? (
              <svg className="stat-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
              </svg>
            ) : (
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={ICONS[icon]} />
              </svg>
            )}
            <div className="stat-num2">{num}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
