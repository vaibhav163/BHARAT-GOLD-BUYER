import React from "react";

export default function StatsStrip() {
  return (
    <section className="sec" style={{ paddingTop: "10px", paddingBottom: "30px" }}>
      <div className="ctr">
        <div style={{ maxWidth: "1020px", margin: "0 auto", lineHeight: 0, borderRadius: "16px", overflow: "hidden", boxShadow: "0 10px 30px rgba(48,11,11,.16)" }}>
          <img
            src="/images/stats-strip.png"
            alt="5+ Years Industry Experience, 2,000+ Customers Served, 4.8/5 Google Rating 49 Reviews, 7 Days Open Every Week, Free Testing Gold Purity and Valuation, South Extension Our Delhi Branch"
            style={{ width: "100%", height: "auto", display: "block" }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
