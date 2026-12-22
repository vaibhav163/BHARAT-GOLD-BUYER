import React from "react";

const CSS = `
.ss-sec{background:radial-gradient(120% 160% at 50% 0%,#6d0f1d 0%,#4a0812 55%,#38050d 100%);padding:56px 20px}
.ss-wrap{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:repeat(6,1fr)}
.ss-item{text-align:center;padding:6px 18px;position:relative}
.ss-item+.ss-item::before{content:"";position:absolute;left:0;top:8%;height:84%;width:1px;background:linear-gradient(180deg,transparent,#c99612 25%,#c99612 75%,transparent)}
.ss-icon{height:86px;display:flex;align-items:flex-end;justify-content:center;margin-bottom:18px}
.ss-icon svg{height:82px;width:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}
.ss-num{font-family:'Poppins',sans-serif;font-size:clamp(24px,2.4vw,34px);font-weight:800;color:#f3d98b;line-height:1.15;margin-bottom:8px;white-space:nowrap}
.ss-lbl{font-family:'Poppins',sans-serif;font-size:15.5px;color:#f7ead2;line-height:1.45}
@media(max-width:1000px){.ss-wrap{grid-template-columns:repeat(3,1fr);gap:38px 0}.ss-item:nth-child(4)::before{display:none}}
@media(max-width:560px){.ss-sec{padding:44px 14px}.ss-wrap{grid-template-columns:repeat(2,1fr)}.ss-item{padding:4px 10px}.ss-item:nth-child(odd)::before{display:none}.ss-item:nth-child(4)::before{display:block}.ss-icon{height:66px;margin-bottom:12px}.ss-icon svg{height:62px}.ss-num{font-size:22px}.ss-lbl{font-size:13.5px}}
`;

const G = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#ffe9a8" />
      <stop offset="45%" stopColor="#e8bc4a" />
      <stop offset="100%" stopColor="#b57f0e" />
    </linearGradient>
  </defs>
);

const CalendarIcon = ({ id }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><G id={id} />
    <rect x="38" y="6" width="7" height="20" rx="3.5" fill={`url(#${id})`} />
    <rect x="56" y="6" width="7" height="20" rx="3.5" fill={`url(#${id})`} />
    <rect x="14" y="16" width="72" height="70" rx="12" fill={`url(#${id})`} />
    <rect x="22" y="38" width="56" height="40" rx="6" fill="#4a0812" opacity="0.88" />
    {[0, 1, 2].map((c) => [0, 1].map((r) => (
      <rect key={c + "-" + r} x={28 + c * 17} y={44 + r * 16} width="11" height="10" rx="2" fill={`url(#${id})`} />
    )))}
  </svg>
);

const PeopleIcon = ({ id }) => (
  <svg viewBox="0 0 120 100" aria-hidden="true"><G id={id} />
    <circle cx="26" cy="42" r="13" fill={`url(#${id})`} />
    <circle cx="94" cy="42" r="13" fill={`url(#${id})`} />
    <circle cx="60" cy="30" r="17" fill={`url(#${id})`} />
    <path d="M6 84c0-14 9-22 20-22s20 8 20 22z" fill={`url(#${id})`} />
    <path d="M74 84c0-14 9-22 20-22s20 8 20 22z" fill={`url(#${id})`} />
    <path d="M32 88c0-20 12-32 28-32s28 12 28 32z" fill={`url(#${id})`} />
  </svg>
);

const StarIcon = ({ id }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><G id={id} />
    <path d="M50 4l13.5 29.5L95 37l-23.5 21.5L78 90 50 74 22 90l6.5-31.5L5 37l31.5-3.5z" fill={`url(#${id})`} stroke="#8a5f08" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const ScalesIcon = ({ id }) => (
  <svg viewBox="0 0 120 100" aria-hidden="true"><G id={id} />
    <circle cx="60" cy="10" r="6" fill={`url(#${id})`} />
    <rect x="57" y="14" width="6" height="62" rx="3" fill={`url(#${id})`} />
    <rect x="12" y="20" width="96" height="6" rx="3" fill={`url(#${id})`} />
    <path d="M18 26L6 52M18 26l12 26M102 26L90 52M102 26l12 26" stroke={`url(#${id})`} strokeWidth="3.5" strokeLinecap="round" fill="none" />
    <path d="M2 52h32c0 10-7 16-16 16S2 62 2 52z" fill={`url(#${id})`} />
    <path d="M86 52h32c0 10-7 16-16 16s-16-6-16-16z" fill={`url(#${id})`} />
    <path d="M40 90c2-8 10-12 20-12s18 4 20 12z" fill={`url(#${id})`} />
    <rect x="34" y="90" width="52" height="6" rx="3" fill={`url(#${id})`} />
  </svg>
);

const PinIcon = ({ id }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><G id={id} />
    <path d="M50 4c17 0 30 13 30 29 0 22-30 52-30 52S20 55 20 33C20 17 33 4 50 4z" fill={`url(#${id})`} />
    <circle cx="50" cy="33" r="12" fill="#4a0812" />
    <ellipse cx="50" cy="92" rx="30" ry="6" fill={`url(#${id})`} opacity="0.9" />
  </svg>
);

const ITEMS = [
  { icon: <CalendarIcon id="ssg1" />, num: "5+ Years", lbl: "Industry Experience" },
  { icon: <PeopleIcon id="ssg2" />, num: "2,000+", lbl: "Customers Served" },
  { icon: <StarIcon id="ssg3" />, num: "4.8 / 5", lbl: "Google Rating · 49 Reviews" },
  { icon: <CalendarIcon id="ssg4" />, num: "7 Days", lbl: "Open Every Week" },
  { icon: <ScalesIcon id="ssg5" />, num: "Free Testing", lbl: "Gold Purity & Valuation" },
  { icon: <PinIcon id="ssg6" />, num: "South Extension", lbl: "Our Delhi Branch" },
];

export default function StatsStrip() {
  return (
    <section className="ss-sec" aria-label="Bharat Gold Buyer at a glance">
      <style>{CSS}</style>
      <div className="ss-wrap">
        {ITEMS.map((it) => (
          <div className="ss-item" key={it.num}>
            <div className="ss-icon">{it.icon}</div>
            <div className="ss-num">{it.num}</div>
            <div className="ss-lbl">{it.lbl}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
