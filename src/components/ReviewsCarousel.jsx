import React, { useEffect, useState } from "react";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Bharat+Gold+Buyer/@28.5691322,77.2257865,17z/data=!4m8!3m7!1s0x390ce35a1d470653:0x24fca5337846f7e8!8m2!3d28.5691322!4d77.2257865!9m1!1b1!16s%2Fg%2F11y020ycc7";

const REVIEWS = [
  { name: "Rakshit Tokas", text: "It was great got good amount of my product" },
  { name: "Gautam Khatik", text: "Great services" },
  { name: "shivam kaushik", text: "Best experience hassle free payment" },
  { name: "Ravi Sharma", text: "Gave best price of my silver jewellery very polite staff and instant payment of my silver jewellery" },
  { name: "kushal verma", text: "I visited bharat gold buyer recently in south extension they provide highest valution in near by area and very polite staff and they provide instant payment in 5 minuts . I really recommend every one to visit Bharat Gold Buyer" },
  { name: "Ashish Kumar", text: "Very good service and staff members behaviour is good. I am fully satisfied and they provide maximum valuation of my gold." },
];

const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

const CSS = `
.rc-sec{padding:72px 0 64px;background:linear-gradient(180deg,#fffaf0,#fdf3df);overflow:hidden}
.rc-head{text-align:center;padding:0 20px}
.rc-title{font-size:clamp(28px,4vw,42px);margin:0 0 14px;color:#300B0B}
.rc-rating{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;font-size:18px;color:#3a2a1a}
.rc-g{font-weight:800;font-size:26px;line-height:1}
.rc-g b:nth-child(1){color:#4285F4}.rc-g b:nth-child(2){color:#EA4335}.rc-g b:nth-child(3){color:#FBBC05}.rc-g b:nth-child(4){color:#4285F4}.rc-g b:nth-child(5){color:#34A853}.rc-g b:nth-child(6){color:#EA4335}
.rc-stars{color:#e8a812;letter-spacing:3px;font-size:20px}
.rc-stage{position:relative;height:400px;max-width:1200px;margin:34px auto 6px;perspective:1200px}
.rc-card{position:absolute;top:50%;left:50%;width:min(480px,84vw);min-height:290px;box-sizing:border-box;padding:36px 38px;border-radius:22px;text-align:center;transition:transform .65s ease,opacity .65s ease;will-change:transform}
.rc-card.center{background:#300B0B;color:#fff6e3;box-shadow:0 28px 60px rgba(48,11,11,.38);z-index:3}
.rc-card.side{background:#fff8ea;color:#3a2a1a;box-shadow:0 18px 40px rgba(90,60,20,.18);z-index:1;opacity:.92}
.rc-ava{width:62px;height:62px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;background:linear-gradient(135deg,#f3c34d,#c98a12);color:#300B0B;border:2px solid rgba(255,255,255,.65)}
.rc-name{font-size:21px;font-weight:700;margin:0;color:inherit}
.rc-src{font-size:13px;opacity:.75;margin:4px 0 10px}
.rc-text{font-size:17px;line-height:1.65;margin:12px 0 0;overflow-wrap:break-word}
.rc-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:48px;height:48px;border-radius:50%;border:1px solid #e3c98f;background:#fff;color:#300B0B;font-size:24px;cursor:pointer;box-shadow:0 8px 22px rgba(90,60,20,.22)}
.rc-arrow:hover{background:#300B0B;color:#f3c34d}
.rc-prev{left:max(12px,4vw)}.rc-next{right:max(12px,4vw)}
.rc-dots{display:flex;justify-content:center;gap:9px;margin:14px 0 26px}
.rc-dot{width:11px;height:11px;border-radius:50%;border:none;padding:0;background:#d9bd85;cursor:pointer}
.rc-dot.on{background:#300B0B;transform:scale(1.25)}
.rc-actions{text-align:center;padding:0 20px}
.rc-btn{display:inline-block;background:#300B0B;color:#f7d98a;padding:15px 32px;border-radius:999px;font-weight:700;text-decoration:none;box-shadow:0 14px 30px rgba(48,11,11,.3)}
.rc-write{display:block;margin-top:16px;color:#300B0B;font-weight:600;text-decoration:underline}
@media(max-width:640px){.rc-stage{height:460px}.rc-card{width:88vw;padding:30px 24px;min-height:340px}.rc-card.side{opacity:0;pointer-events:none}.rc-text{font-size:16px}.rc-prev{left:4px}.rc-next{right:4px}.rc-arrow{width:42px;height:42px}}
`;

export default function ReviewsCarousel() {
  const [active, setActive] = useState(0);
  const go = (i) => setActive(((i % REVIEWS.length) + REVIEWS.length) % REVIEWS.length);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % REVIEWS.length), 4000);
    return () => clearInterval(t);
  }, [active]);
  return (
    <section className="rc-sec" id="reviews" aria-label="Google reviews">
      <style>{CSS}</style>
      <div className="rc-head">
        <h2 className="rc-title">What Our Customers Say</h2>
        <div className="rc-rating">
          <span className="rc-g" aria-label="Google"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></span>
          <strong>4.8 / 5</strong>
          <span className="rc-stars" aria-label="4.8 out of 5 stars">★★★★★</span>
          <span>49 Google reviews</span>
        </div>
      </div>
      <div className="rc-stage">
        <button type="button" className="rc-arrow rc-prev" aria-label="Previous review" onClick={() => go(active - 1)}>‹</button>
        {REVIEWS.map((r, i) => {
          let off = i - active;
          if (off > REVIEWS.length / 2) off -= REVIEWS.length;
          if (off < -REVIEWS.length / 2) off += REVIEWS.length;
          const shown = Math.abs(off) <= 1;
          const transform = off === 0
            ? "translate(-50%,-50%) scale(1)"
            : `translate(calc(-50% + ${off * 56}%),-50%) scale(.82) rotateY(${off < 0 ? 18 : -18}deg)`;
          return (
            <article key={r.name} className={"rc-card " + (off === 0 ? "center" : "side")}
              style={{ transform, opacity: shown ? undefined : 0, pointerEvents: shown ? "auto" : "none" }}
              aria-hidden={off !== 0}>
              <div className="rc-ava">{initials(r.name)}</div>
              <h3 className="rc-name">{r.name}</h3>
              <p className="rc-src">Google review</p>
              <div className="rc-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p className="rc-text">“{r.text}”</p>
            </article>
          );
        })}
        <button type="button" className="rc-arrow rc-next" aria-label="Next review" onClick={() => go(active + 1)}>›</button>
      </div>
      <div className="rc-dots">
        {REVIEWS.map((r, i) => (
          <button key={r.name} type="button" className={"rc-dot" + (i === active ? " on" : "")}
            aria-label={"Show review by " + r.name} onClick={() => go(i)} />
        ))}
      </div>
      <div className="rc-actions">
        <a className="rc-btn" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">View All Google Reviews</a>
        <a className="rc-write" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">Write a Review</a>
      </div>
    </section>
  );
}
