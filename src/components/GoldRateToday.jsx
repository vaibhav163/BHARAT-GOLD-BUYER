import React from "react";

export default function GoldRateToday() {
  return (
    <section style={{ padding: 0, margin: 0, lineHeight: 0, position: "relative" }}>
      <img
        src="/images/gold-rate-today.png"
        alt="Gold Rate Today - MCX Gold Market Rate, Know What Your Gold Is Worth"
        style={{ width: "100%", height: "auto", display: "block" }}
        loading="lazy"
      />
      <a href="https://www.mcxindia.com/products/energy/gold" target="_blank" rel="noopener noreferrer" aria-label="Check Gold Rate on MCX"
        style={{ position: "absolute", left: "35%", top: "55%", width: "30%", height: "11%" }} />
      <a href="https://wa.me/919990780499?text=Hi%2C%20please%20share%20today%27s%20gold%20buying%20rate" target="_blank" rel="noopener noreferrer" aria-label="Get Today's Buying Rate"
        style={{ position: "absolute", left: "69%", top: "55%", width: "27%", height: "11%" }} />
    </section>
  );
}
