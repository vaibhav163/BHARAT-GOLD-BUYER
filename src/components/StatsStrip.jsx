import React from "react";

export default function StatsStrip() {
  return (
    <section style={{ background: "#4a000d", padding: "6px 0", margin: 0, lineHeight: 0 }}>
      <img
        src="/images/stats-strip.png"
        alt="5+ Years Industry Experience, 2,000+ Customers Served, 4.8/5 Google Rating 49 Reviews, 7 Days Open Every Week, Free Testing Gold Purity and Valuation, South Extension Our Delhi Branch"
        style={{ width: "100%", height: "85px", objectFit: "fill", display: "block" }}
        loading="lazy"
      />
    </section>
  );
}
