import React from "react";

export default function GoldRateToday() {
  return (
    <section className="sec" style={{ paddingTop: "30px", paddingBottom: "30px" }}>
      <div className="ctr">
        <div style={{ position: "relative", lineHeight: 0, borderRadius: "18px", overflow: "hidden", boxShadow: "0 10px 34px rgba(48,11,11,.14)" }}>
          <img
            src="/images/gold-rate-today.png"
            alt="Gold Rate Today - MCX Gold Market Rate, Know What Your Gold Is Worth"
            style={{ width: "100%", height: "auto", display: "block" }}
            loading="lazy"
          />
          <a href="https://www.moneycontrol.com/commodity/mcx-gold-price/?type=futures&exp=2027-02-05" target="_blank" rel="noopener noreferrer" aria-label="Check Gold Rate on MCX"
            style={{ position: "absolute", left: "35%", top: "55%", width: "30%", height: "11%" }} />
          <a href="https://wa.me/919990780499?text=Hi%2C%20please%20share%20today%27s%20gold%20buying%20rate" target="_blank" rel="noopener noreferrer" aria-label="Get Today's Buying Rate"
            style={{ position: "absolute", left: "69%", top: "55%", width: "27%", height: "11%" }} />
        </div>
      </div>
    </section>
  );
}
