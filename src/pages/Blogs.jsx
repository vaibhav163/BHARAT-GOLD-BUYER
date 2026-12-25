import React, { useMemo, useState } from "react";
import { DOMAIN, PHONE, PHONE_D } from "../config.js";
import { Crumbs, SkeletonImg } from "../components/Blocks.jsx";
import { SearchIcon } from "./pgShared.jsx";
import { BLOGS } from "../data/core.js";
import { breadcrumbLd } from "../lib/schema.js";

export function blogPostSchemas(b) {
  return [
    breadcrumbLd([["Home", ""], ["Blog", "blog"], [b.h1, b.slug]]),
    {
      "@type": "BlogPosting",
      headline: b.h1,
      description: b.desc,
      image: DOMAIN + b.img,
      datePublished: b.date,
      dateModified: b.date,
      author: { "@id": DOMAIN + "/#localbusiness" },
      publisher: { "@id": DOMAIN + "/#localbusiness" },
      mainEntityOfPage: DOMAIN + "/" + b.slug,
    },
  ];
}

function blogBody(paras) {
  return paras.map((p, i) => {
    if (p.startsWith("## ")) return <h2 key={i}>{p.slice(3)}</h2>;
    if (p.startsWith("<div")) return <div key={i} dangerouslySetInnerHTML={{ __html: p }} />;
    if (p.startsWith("**") && p.indexOf("**", 2) > 0) {
      const end = p.indexOf("**", 2);
      const bold = p.slice(2, end);
      const rest = p.slice(end + 2);
      return (
        <p key={i}>
          <strong>{bold}</strong>
          <span dangerouslySetInnerHTML={{ __html: rest }} />
        </p>
      );
    }
    return <p key={i} dangerouslySetInnerHTML={{ __html: p }} />;
  });
}

export function BlogPostPage({ blog: b }) {
  return (
    <section className="sec">
      <div className="ctr">
        <Crumbs items={[["Home", ""], ["Blog", "blog"], [b.h1, null]]} />
        <div className="blog-body">
          <div className="blog-cat">{b.cat} · {b.date} · {b.read}</div>
          <h1 className="sec-title">{b.h1}</h1>
          <SkeletonImg
            src={b.img}
            alt={b.alt || `${b.h1} — Bharat Gold Buyer, South Extension, Delhi`}
            className="skel-auto"
            style={{ width: "100%", borderRadius: "14px", margin: "14px 0 22px" }}
            eager
          />
          {blogBody(b.paras)}
          <p style={{ marginTop: "26px" }}>
            <a className="btn-gold" href={`tel:${PHONE}`}>📞 Get a Free Valuation — {PHONE_D}</a>
          </p>
          <p style={{ marginTop: "14px" }}><a href="/blog">← Back to all articles</a></p>
        </div>
      </div>
    </section>
  );
}

// Filter buckets shown as pills/chips on the blog index. The article data
// keeps its original categories (Selling Guide / Gold Testing Guide / Gold
// Market Guide); each slug is mapped to one of the four display buckets.
const BUCKETS = ["All Articles", "Gold Selling Guides", "Gold Purity Testing", "Gold Rates & Valuation", "Documents & Safety"];
const BUCKET_OF = {
  "how-to-compare-gold-buyers-in-delhi": "Gold Selling Guides",
  "can-you-sell-only-part-of-your-gold-jewellery-set": "Gold Selling Guides",
  "things-to-know-before-selling-old-gold-jewellery-delhi": "Gold Selling Guides",
  "blog-questions-before-selling-gold": "Gold Selling Guides",
  "blog-sell-inherited-gold-jewellery": "Gold Selling Guides",
  "does-gold-jewellery-have-value-even-without-a-hallmark": "Gold Purity Testing",
  "gold-purity-tested-without-damaging-jewellery": "Gold Purity Testing",
  "blog-german-karat-meter-vs-old-purity-test": "Gold Purity Testing",
  "blog-how-to-check-gold-purity-at-home": "Gold Purity Testing",
  "does-old-gold-jewellery-lose-value-after-20-30-years": "Gold Rates & Valuation",
  "blog-how-gold-price-is-calculated": "Gold Rates & Valuation",
  "blog-why-gold-prices-are-high": "Gold Rates & Valuation",
  "blog-best-time-to-sell-old-gold": "Gold Rates & Valuation",
  "blog-documents-needed-to-sell-gold": "Documents & Safety",
};
const bucketOf = (b) => BUCKET_OF[b.slug] || "Gold Selling Guides";
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[m - 1]} ${String(d).padStart(2, "0")}, ${y}`;
};
const PillIcon = ({ bucket }) => {
  const paths = {
    "All Articles": <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
    "Gold Selling Guides": <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></>,
    "Gold Purity Testing": <><path d="M10 3h4M11 3v6l-5.5 9A2.4 2.4 0 0 0 7.6 21h8.8a2.4 2.4 0 0 0 2.1-3L13 9V3" /><path d="M8.5 15h7" /></>,
    "Gold Rates & Valuation": <><path d="M4 20h16M7 16v-5m5 5V8m5 8v-8" /></>,
    "Documents & Safety": <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 13l2 2 4-4" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[bucket]}
    </svg>
  );
};

export function BlogIndexPage() {
  const [query, setQuery] = useState("");
  const [bucket, setBucket] = useState("All Articles");
  const [sort, setSort] = useState("latest");
  const featured = useMemo(
    () => [...BLOGS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4),
    []
  );
  const [featIdx, setFeatIdx] = useState(() =>
    Math.max(0, featured.findIndex((b) => b.slug === "does-old-gold-jewellery-lose-value-after-20-30-years"))
  );
  const feat = featured[featIdx];
  const goFeat = (i) => setFeatIdx(((i % featured.length) + featured.length) % featured.length);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BLOGS.filter((b) => {
      if (bucket !== "All Articles" && bucketOf(b) !== bucket) return false;
      if (!q) return true;
      return (b.h1 + " " + b.desc + " " + b.cat + " " + bucketOf(b)).toLowerCase().includes(q);
    });
    return list.sort((a, b) =>
      sort === "latest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
  }, [query, bucket, sort]);

  return (
    <div className="pg-page">
      <div className="dl-container pg-blog-head">
        <p className="pg-crumb"><a href="/">Home</a> &nbsp;/&nbsp; <span>Blog</span></p>
        <div className="pg-blog-top">
          <div className="pg-blog-titlewrap">
            <h1 className="pg-h1">Gold Selling <span className="pg-gold">Tips &amp; Guides</span></h1>
            <p className="pg-sub">Practical advice on gold purity, valuation and selling your jewellery with confidence.</p>
          </div>
          <form className="pg-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search articles..."
              aria-label="Search articles"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" aria-label="Search"><SearchIcon /></button>
          </form>
        </div>

        <div className="pg-pills" role="tablist" aria-label="Article categories">
          {BUCKETS.map((b) => (
            <button
              key={b}
              type="button"
              role="tab"
              aria-selected={bucket === b}
              className={"pg-pill" + (bucket === b ? " on" : "")}
              onClick={() => setBucket(b)}
            >
              <PillIcon bucket={b} /> {b}
            </button>
          ))}
        </div>

        <section className="pg-featured" aria-label="Featured article">
          <img src={feat.img} alt={feat.alt || feat.h1} />
          <div className="pg-featured-copy">
            <span className="pg-featured-tag">★ FEATURED ARTICLE</span>
            <h2>{feat.h1}</h2>
            <p>{feat.desc}</p>
            <a className="dl-btn-maroon" href={"/" + feat.slug}>Read Article →</a>
          </div>
          <div className="pg-feat-nav left">
            <button type="button" className="pg-round-btn" aria-label="Previous featured article" onClick={() => goFeat(featIdx - 1)}>‹</button>
          </div>
          <div className="pg-feat-dots">
            {featured.map((b, i) => (
              <button key={b.slug} type="button" className={"pg-feat-dot" + (i === featIdx ? " on" : "")}
                aria-label={"Show featured article: " + b.h1} onClick={() => goFeat(i)} />
            ))}
          </div>
          <div className="pg-feat-nav right">
            <button type="button" className="pg-round-btn" aria-label="Next featured article" onClick={() => goFeat(featIdx + 1)}>›</button>
          </div>
        </section>

        <div className="pg-latest-head">
          <h2>Latest Articles</h2>
          <label className="pg-sort">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort articles">
              <option value="latest">Latest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
        </div>

        <div className="pg-blog-grid">
          {visible.length === 0 ? (
            <div className="pg-empty">
              <strong>No articles found</strong>
              Try a different search word or category — or call us on {PHONE_D} with your question.
            </div>
          ) : (
            visible.map((b) => (
              <a className="pg-blog-card" href={"/" + b.slug} key={b.slug}>
                <div className="pg-blog-thumb">
                  <img src={b.img} alt={b.alt || b.h1} loading="lazy" />
                  <span className="pg-blog-chip">{bucketOf(b)}</span>
                </div>
                <div className="pg-blog-body">
                  <h3>{b.h1}</h3>
                  <p>{b.desc}</p>
                  <div className="pg-blog-meta">
                    <span>📅 {fmtDate(b.date)}</span>
                    <span>|</span>
                    <span>◷ {b.read}</span>
                    <span className="pg-read">Read Article →</span>
                  </div>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
