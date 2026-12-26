import React, { useMemo, useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";
import { PinIcon, PhoneIcon, WaIcon, ClockIcon, SearchIcon, LockIcon } from "./pgShared.jsx";

// /faq recreated from the owner's 9 design-reference images (2026-12-26):
// REAL coded sections, photos only cropped photo areas (public/images/fq-*.webp).
// Content: owner's docx Bharat-Gold-Buyer-48-FAQs.docx VERBATIM — 48 Q&As in
// 7 categories (Selling Gold 8, Silver & Coins 7, Diamonds 7, Testing &
// Valuation 8, Payments & Documents 7, Pledged Gold 5, Branch & Support 6).
// Answer segments: ["t", text] regular, ["b", text] bold phrase,
// ["a", href, text] internal link, ["x", href, text] external link.
// Initial render contains ALL 48 questions + answers in the DOM (closed
// accordions use the hidden attribute) for prerender/SEO; category filter
// and search are client state only and hide via the hidden attribute.
// Callback form submits through the existing enquiry path (Bharat's own
// EmailJS). PREVIEW ONLY — coordinator wires route + fq.css into style.css.

const CATEGORIES = [
  {
    id: "gold", pill: "Selling Gold", side: "Selling Gold", title: "Selling Gold",
    sub: "Find out what you can sell and what to expect before visiting us.",
    img: "/images/fq-cat-gold.webp", alt: "Gold necklace and bangles on maroon velvet",
    explore: ["Explore Cash Against Gold", "/sell-gold"],
    items: [
            [
                  "Where can I sell my old gold for cash in Delhi?",
                  [
                        [
                              "t",
                              "Visit "
                        ],
                        [
                              "b",
                              "Bharat Gold Buyer"
                        ],
                        [
                              "t",
                              " in "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " for "
                        ],
                        [
                              "b",
                              "free evaluation"
                        ],
                        [
                              "t",
                              " of old jewellery, coins and ornaments. See our "
                        ],
                        [
                              "a",
                              "/sell-gold",
                              "cash against gold"
                        ],
                        [
                              "t",
                              " service."
                        ]
                  ]
            ],
            [
                  "Can I sell gold jewellery without the original purchase bill?",
                  [
                        [
                              "t",
                              "Yes, we can evaluate gold without its original invoice. Purchase is subject to lawful ownership, "
                        ],
                        [
                              "b",
                              "identity verification"
                        ],
                        [
                              "t",
                              " and applicable documentation requirements."
                        ]
                  ]
            ],
            [
                  "Can I sell gold without a hallmark or HUID?",
                  [
                        [
                              "t",
                              "Yes. "
                        ],
                        [
                              "x",
                              "https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/mandatory/?lang=en",
                              "BIS consumer guidance"
                        ],
                        [
                              "t",
                              " allows consumers to sell old unhallmarked jewellery. We assess its actual gold content before making an offer."
                        ]
                  ]
            ],
            [
                  "Do you buy broken or damaged gold jewellery?",
                  [
                        [
                              "t",
                              "Yes. Broken chains, damaged bangles and single earrings can be evaluated without repairing them first. Their value depends on "
                        ],
                        [
                              "b",
                              "tested purity"
                        ],
                        [
                              "t",
                              " and "
                        ],
                        [
                              "b",
                              "net weight"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Can I sell inherited gold jewellery?",
                  [
                        [
                              "t",
                              "Yes, bring inherited ornaments for evaluation. We may request supporting information or documents to establish ownership before completing the sale."
                        ]
                  ]
            ],
            [
                  "Does old gold jewellery lose value after 20–30 years?",
                  [
                        [
                              "t",
                              "Age alone does not reduce gold’s intrinsic metal value. Your "
                        ],
                        [
                              "a",
                              "/sell-old-gold",
                              "old gold jewellery"
                        ],
                        [
                              "t",
                              " is assessed by "
                        ],
                        [
                              "b",
                              "tested purity"
                        ],
                        [
                              "t",
                              ", "
                        ],
                        [
                              "b",
                              "net weight"
                        ],
                        [
                              "t",
                              " and the "
                        ],
                        [
                              "b",
                              "applicable buying rate"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Can I sell 18K, 22K and 24K gold jewellery?",
                  [
                        [
                              "t",
                              "Yes, we evaluate gold of different purities, including 18K, 22K and 24K. The offer reflects the tested gold content, not just its stamp."
                        ]
                  ]
            ],
            [
                  "Is it better to sell gold to a jeweller or a professional gold buyer?",
                  [
                        [
                              "t",
                              "Compare the final payable amount, testing method, deductions and payment terms. Choose a buyer who explains the valuation clearly rather than relying on advertised rates alone."
                        ]
                  ]
            ]
      ],
  },
  {
    id: "silver", pill: "Silver & Coins", side: "Silver & Coins", title: "Selling Silver & Coins",
    sub: "Find answers about selling silver jewellery, utensils, coins and bars.",
    img: "/images/fq-cat-silver.webp", alt: "Silver glass, bowl, anklet and coins on maroon velvet",
    explore: ["Explore Cash for Silver", "/sell-silver"],
    items: [
            [
                  "Where can I sell old silver for cash in Delhi?",
                  [
                        [
                              "t",
                              "Visit our "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " branch for a free assessment of silver jewellery, utensils, coins and bars. Learn more about "
                        ],
                        [
                              "a",
                              "/sell-silver",
                              "cash for silver"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Do you buy silver utensils and pooja articles?",
                  [
                        [
                              "t",
                              "Yes, we evaluate silver glasses, bowls, plates, lamps, idols and pooja sets. Each item is assessed according to its silver content and weight."
                        ]
                  ]
            ],
            [
                  "Can I sell 925 sterling silver jewellery?",
                  [
                        [
                              "t",
                              "Yes, sterling silver jewellery can be evaluated. A "
                        ],
                        [
                              "b",
                              "925"
                        ],
                        [
                              "t",
                              " grade indicates 92.5% silver; we assess actual purity and weight before confirming the offer."
                        ]
                  ]
            ],
            [
                  "Does tarnished or blackened silver have resale value?",
                  [
                        [
                              "t",
                              "Yes. Surface tarnish does not automatically remove the silver’s intrinsic value. We evaluate the actual silver content and condition of the item."
                        ]
                  ]
            ],
            [
                  "Do you buy silver coins and silver bars?",
                  [
                        [
                              "t",
                              "Yes, we evaluate investment, gift and commemorative silver coins and bars. Their offer depends on assessed purity, "
                        ],
                        [
                              "b",
                              "net weight"
                        ],
                        [
                              "t",
                              " and the "
                        ],
                        [
                              "b",
                              "applicable buying rate"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Is there a minimum quantity of silver I can sell?",
                  [
                        [
                              "t",
                              "Please contact us on +91 9990780499 with your approximate silver weight. Our team will confirm whether your quantity is eligible before you visit."
                        ]
                  ]
            ],
            [
                  "Do you buy silver-plated utensils or only solid silver?",
                  [
                        [
                              "t",
                              "Silver-plated items contain a surface layer of silver over another material. Contact our team to confirm eligibility; plated articles are not valued as solid silver."
                        ]
                  ]
            ]
      ],
  },
  {
    id: "diamonds", pill: "Diamonds", side: "Selling Diamonds", title: "Selling Diamonds",
    sub: "Find answers about selling diamond jewellery, certificates and resale value.",
    img: "/images/fq-cat-diamonds.webp", alt: "Diamond ring, earrings and pendant on maroon velvet",
    explore: ["Explore Cash for Diamonds", "/sell-diamonds"],
    items: [
            [
                  "Where can I sell my old diamond jewellery in Delhi?",
                  [
                        [
                              "t",
                              "Bring your diamond jewellery to "
                        ],
                        [
                              "b",
                              "Bharat Gold Buyer"
                        ],
                        [
                              "t",
                              " in "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              ". Our "
                        ],
                        [
                              "a",
                              "/sell-diamonds",
                              "cash for diamonds"
                        ],
                        [
                              "t",
                              " service includes assessment of the stones and "
                        ],
                        [
                              "b",
                              "precious-metal setting"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Can I sell diamonds without a grading certificate?",
                  [
                        [
                              "t",
                              "Yes, uncertified diamonds can be assessed. A grading report may help the evaluation, but the final offer depends on physical examination and verification."
                        ]
                  ]
            ],
            [
                  "How is the resale value of a diamond calculated?",
                  [
                        [
                              "t",
                              "Diamond valuation considers cut, colour, clarity, carat weight, condition and market demand. The metal setting is assessed separately where applicable."
                        ]
                  ]
            ],
            [
                  "Do you buy single diamond rings and loose diamonds?",
                  [
                        [
                              "t",
                              "We evaluate single diamond rings. For loose stones, please call us with the available details so our team can confirm acceptance and testing requirements."
                        ]
                  ]
            ],
            [
                  "Is the gold in my diamond jewellery valued separately?",
                  [
                        [
                              "t",
                              "Yes. We assess the diamond and the "
                        ],
                        [
                              "b",
                              "precious-metal setting"
                        ],
                        [
                              "t",
                              " separately, then explain how both components contribute to the final purchase offer."
                        ]
                  ]
            ],
            [
                  "Can I sell small diamonds or old diamond ornaments?",
                  [
                        [
                              "t",
                              "Bring old diamond ornaments for assessment, including pieces with small stones. The offer depends on the stones’ characteristics, condition and setting."
                        ]
                  ]
            ],
            [
                  "Do you buy natural diamonds as well as lab-grown diamonds?",
                  [
                        [
                              "t",
                              "We assess diamond jewellery and its stone type. Please contact us to confirm eligibility for "
                        ],
                        [
                              "b",
                              "lab-grown diamonds"
                        ],
                        [
                              "t",
                              " before visiting, as resale markets and valuation differ."
                        ]
                  ]
            ]
      ],
  },
  {
    id: "testing", pill: "Testing & Valuation", side: "Testing & Valuation", title: "Purity Testing, Rates & Valuation",
    sub: "Understand how your jewellery is tested, weighed and valued.",
    img: "/images/fq-cat-testing.webp", alt: "German Karat Meter purity testing machine with gold bangle and weighing scale",
    explore: ["Explore Gold Valuation", "/gold-valuation"],
    items: [
            [
                  "How do you calculate the selling price of gold?",
                  [
                        [
                              "t",
                              "We assess "
                        ],
                        [
                              "b",
                              "tested purity"
                        ],
                        [
                              "t",
                              ", net gold-bearing metal weight and the "
                        ],
                        [
                              "b",
                              "applicable buying rate"
                        ],
                        [
                              "t",
                              ". Our "
                        ],
                        [
                              "a",
                              "/gold-valuation",
                              "gold valuation"
                        ],
                        [
                              "t",
                              " includes an explanation of any deductions."
                        ]
                  ]
            ],
            [
                  "What is today’s gold buying rate in Delhi?",
                  [
                        [
                              "t",
                              "Gold prices fluctuate. Call +91 9990780499 for our current buying rate or visit "
                        ],
                        [
                              "a",
                              "/gold-rate-today",
                              "Gold Rate Today"
                        ],
                        [
                              "t",
                              ". Final valuation follows physical assessment."
                        ]
                  ]
            ],
            [
                  "How does a German Karat Meter test gold purity?",
                  [
                        [
                              "t",
                              "We use "
                        ],
                        [
                              "b",
                              "X-ray fluorescence (XRF)"
                        ],
                        [
                              "t",
                              " technology to assess metal composition without cutting the jewellery. Learn more about our "
                        ],
                        [
                              "a",
                              "/gold-purity-testing",
                              "gold purity testing"
                        ],
                        [
                              "t",
                              " process."
                        ]
                  ]
            ],
            [
                  "Will my jewellery get damaged during purity testing?",
                  [
                        [
                              "t",
                              "Our "
                        ],
                        [
                              "b",
                              "German Karat Meter"
                        ],
                        [
                              "t",
                              " test is non-destructive: it does not require scratching, acid or melting. We explain any additional assessment needed before proceeding."
                        ]
                  ]
            ],
            [
                  "Is gold purity testing and valuation free?",
                  [
                        [
                              "t",
                              "Yes, our Karat Meter testing and valuation are free of charge at the "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " branch. You are under "
                        ],
                        [
                              "b",
                              "no obligation to sell"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Can I get my gold tested without selling it?",
                  [
                        [
                              "t",
                              "Yes. You may visit for a "
                        ],
                        [
                              "b",
                              "free valuation"
                        ],
                        [
                              "t",
                              " and understand your jewellery’s assessed purity and value before deciding whether to accept an offer."
                        ]
                  ]
            ],
            [
                  "Are making charges and GST recovered when selling old gold?",
                  [
                        [
                              "t",
                              "The original purchase price may include making charges and taxes. These are generally not recovered in the resale metal value, which depends on the assessment."
                        ]
                  ]
            ],
            [
                  "How are stones, beads and other non-gold components deducted?",
                  [
                        [
                              "t",
                              "We account for non-gold components when determining net metal weight. Eligible diamonds are assessed separately, and we explain applicable deductions before you decide."
                        ]
                  ]
            ]
      ],
  },
  {
    id: "payments", pill: "Payments & Documents", side: "Payments & Documents", title: "Payments, Documents & Safety",
    sub: "Understand the documentation, verification and payment process before selling.",
    img: "/images/fq-cat-payments.webp", alt: "Bharat Gold Buyer staff handing a receipt to a customer",
    explore: ["Read Our Gold Selling Documents Guide", "/blog-documents-needed-to-sell-gold"],
    items: [
            [
                  "What documents are required to sell gold in India?",
                  [
                        [
                              "t",
                              "Carry valid government-issued photo ID, address proof and the invoice if available. Further "
                        ],
                        [
                              "b",
                              "ownership verification"
                        ],
                        [
                              "t",
                              " may apply; see our "
                        ],
                        [
                              "a",
                              "/blog-documents-needed-to-sell-gold",
                              "documents guide"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "How soon will I receive payment after selling my jewellery?",
                  [
                        [
                              "t",
                              "Payment can be arranged during the same visit after you accept the offer and complete verification, subject to the available payment method."
                        ]
                  ]
            ],
            [
                  "What payment methods does Bharat Gold Buyer offer?",
                  [
                        [
                              "t",
                              "We offer cash, cheque and "
                        ],
                        [
                              "b",
                              "bank transfer"
                        ],
                        [
                              "t",
                              " options, subject to applicable transaction requirements and legal limits. Our team confirms the available method before completing your sale."
                        ]
                  ]
            ],
            [
                  "Is a PAN card mandatory when selling gold?",
                  [
                        [
                              "b",
                              "PAN"
                        ],
                        [
                              "t",
                              " requirements depend on the transaction and applicable tax rules. Please carry your "
                        ],
                        [
                              "b",
                              "PAN"
                        ],
                        [
                              "t",
                              " card if available and contact us to confirm the required documents."
                        ]
                  ]
            ],
            [
                  "Can I sell jewellery belonging to a family member?",
                  [
                        [
                              "t",
                              "We must verify lawful ownership and authority to sell. Contact us to discuss the owner’s consent and required documentation before bringing another person’s jewellery."
                        ]
                  ]
            ],
            [
                  "Will I receive a receipt after selling my gold?",
                  [
                        [
                              "t",
                              "Yes. Once your transaction is completed, we provide a receipt for the purchase. Keep it with your payment and transaction records."
                        ]
                  ]
            ],
            [
                  "What happens if I am not satisfied with the offered price?",
                  [
                        [
                              "t",
                              "There is "
                        ],
                        [
                              "b",
                              "no obligation to sell"
                        ],
                        [
                              "t",
                              " after our "
                        ],
                        [
                              "b",
                              "free valuation"
                        ],
                        [
                              "t",
                              ". If the offer does not suit you, you can take your jewellery back."
                        ]
                  ]
            ]
      ],
  },
  {
    id: "pledged", pill: "Pledged Gold", side: "Pledged Gold", title: "Release Pledged Gold",
    sub: "Understand the process before releasing and selling jewellery pledged against a gold loan.",
    img: "/images/fq-cat-pledged.webp", alt: "Gold necklace and bangles in a presentation tray with envelope",
    explore: ["Explore Release Pledged Gold", "/release-pledged-gold"],
    items: [
            [
                  "Can Bharat Gold Buyer help me release my pledged gold?",
                  [
                        [
                              "t",
                              "Our "
                        ],
                        [
                              "a",
                              "/release-pledged-gold",
                              "pledged gold service"
                        ],
                        [
                              "t",
                              " can help you explore settlement and release options, subject to the lender’s approval, verification and applicable requirements."
                        ]
                  ]
            ],
            [
                  "Can I sell my gold after closing an existing gold loan?",
                  [
                        [
                              "t",
                              "Once your lender has released the jewellery and you have authority to sell it, bring it for valuation. Purchase is subject to verification."
                        ]
                  ]
            ],
            [
                  "What documents are required to release pledged gold?",
                  [
                        [
                              "t",
                              "Bring your gold loan receipt or statement, identification and the lender’s current settlement details. Additional documents may be required by the lender."
                        ]
                  ]
            ],
            [
                  "Can you assist with gold pledged at a bank or an NBFC?",
                  [
                        [
                              "t",
                              "Contact us with your lender’s details and outstanding loan statement. Assistance depends on the lender’s release procedures, consent and settlement requirements."
                        ]
                  ]
            ],
            [
                  "How is the remaining amount calculated after loan settlement?",
                  [
                        [
                              "t",
                              "The balance depends on the agreed purchase value less the amount settled with the lender and any applicable disclosed charges. Review the figures before proceeding."
                        ]
                  ]
            ]
      ],
  },
  {
    id: "branch", pill: "Branch & Support", side: "Branch & Support", title: "Branch, Location & Customer Support",
    sub: "Plan your visit to our South Extension branch in New Delhi.",
    img: "/images/fq-cat-branch.webp", alt: "Gold necklace and silver bangle in a tray beside a phone showing a location pin",
    explore: ["View Branch Details & Directions", "/contact"],
    items: [
            [
                  "Where is Bharat Gold Buyer located in Delhi?",
                  [
                        [
                              "t",
                              "Our only branch is at 1515, Upper Ground Floor, Wazir Nagar, "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " Part I, Kotla Mubarakpur, New Delhi 110003. See "
                        ],
                        [
                              "a",
                              "/contact",
                              "branch details"
                        ],
                        [
                              "t",
                              "."
                        ]
                  ]
            ],
            [
                  "Which metro station is nearest to Bharat Gold Buyer?",
                  [
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " Metro Station on the Pink Line is the nearest station. Contact us for directions to our Wazir Nagar branch."
                        ]
                  ]
            ],
            [
                  "Is Bharat Gold Buyer open on Sundays?",
                  [
                        [
                              "t",
                              "Yes, our "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " branch is open all seven days, including Sundays, from 10 AM to 8 PM."
                        ]
                  ]
            ],
            [
                  "Do I need an appointment to visit the branch?",
                  [
                        [
                              "t",
                              "No appointment is required during business hours. You can call +91 9990780499 beforehand if you have several items or a specific enquiry."
                        ]
                  ]
            ],
            [
                  "Can I visit from Noida, Gurgaon or other parts of Delhi NCR?",
                  [
                        [
                              "t",
                              "Yes, customers across Delhi NCR are welcome at our "
                        ],
                        [
                              "b",
                              "South Extension"
                        ],
                        [
                              "t",
                              " branch. We have one physical branch, not separate outlets in Noida or Gurgaon."
                        ]
                  ]
            ],
            [
                  "Can I get an estimated valuation over the phone or WhatsApp?",
                  [
                        [
                              "t",
                              "Share the approximate weight and known purity on +91 9990780499 for an indicative estimate. The final purchase offer is confirmed after physical assessment."
                        ]
                  ]
            ]
      ],
  },
];

// 48 Q&As total (8+7+7+8+7+5+6) — plain text for FAQPage schema.
export const FAQ_ALL = CATEGORIES.flatMap((c) =>
  c.items.map(([q, segs]) => [q, segs.map((s) => s[s.length - 1]).join("")])
);
export const FAQ_CATEGORY_COUNTS = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.items.length])
);

const plainOf = (segs) => segs.map((s) => s[s.length - 1]).join("");

function Answer({ segs }) {
  return (
    <p>
      {segs.map((s, i) => {
        if (s[0] === "b") return <strong key={i}>{s[1]}</strong>;
        if (s[0] === "a") return <a key={i} href={s[1]}>{s[2]}</a>;
        if (s[0] === "x")
          return (
            <a key={i} href={s[1]} target="_blank" rel="noreferrer">{s[2]}</a>
          );
        return <React.Fragment key={i}>{s[1]}</React.Fragment>;
      })}
    </p>
  );
}

// Category icons (stroke style matching the reference pill cards).
const ico = {
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6",
  strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
};
const ICONS = {
  all: (
    <svg {...ico}><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z" /><path d="M9.8 9.2a2.3 2.3 0 1 1 3.4 2c-.7.3-1.2.8-1.2 1.8" /><circle cx="12" cy="16.4" r=".4" fill="currentColor" /></svg>
  ),
  gold: (
    <svg {...ico}><path d="M9 5h6l1.5 4h-9L9 5zM3.5 13h6L11 17H2L3.5 13zM14.5 13h6L22 17h-9l1.5-4z" /><path d="M12 2v1M6.5 3.5l.7.8M17.5 3.5l-.7.8" /></svg>
  ),
  silver: (
    <svg {...ico}><ellipse cx="9" cy="6" rx="6" ry="2.6" /><path d="M3 6v4c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6V6M3 10v4c0 1.4 2.7 2.6 6 2.6 1 0 2-.1 2.8-.3" /><circle cx="17.5" cy="16.5" r="4.5" /><path d="M17.5 14v5M15.8 15.2h2.4a1.2 1.2 0 0 1 0 2.4h-1.9" /></svg>
  ),
  diamonds: (
    <svg {...ico}><path d="M7 4h10l3.5 5L12 20 3.5 9 7 4z" /><path d="M3.5 9h17M12 20 8.5 9l2-5m1 16 3.5-11-2-5" /><path d="M12 1.5v1M5 2.5l.6.8M19 2.5l-.6.8" /></svg>
  ),
  testing: (
    <svg {...ico}><path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" /></svg>
  ),
  payments: (
    <svg {...ico}><path d="M6 2.5h8L19 7.5v14H6v-19z" /><path d="M14 2.5v5h5M9 11h6M9 14.5h4" /><circle cx="17" cy="17.5" r="3.6" fill="var(--fq-ico-bg,#fdf6e9)" /><path d="m15.6 17.5 1 1 1.9-2" /></svg>
  ),
  pledged: (
    <svg {...ico}><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" /><circle cx="12" cy="15" r="1.6" /><path d="M12 16.4v1.6" /></svg>
  ),
  branch: (
    <svg {...ico}><path d="M12 21.5s-7-6.2-7-11.5a7 7 0 0 1 14 0c0 5.3-7 11.5-7 11.5z" /><circle cx="12" cy="10" r="2.8" /></svg>
  ),
};
const TABS = [{ id: "all", pill: "All Questions", side: "All Questions" }, ...CATEGORIES];

export default function FaqPageNew() {
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");
  // First item of each section open by default (as in the references).
  const [open, setOpen] = useState(
    () => new Set(CATEGORIES.map((c) => `${c.id}-0`))
  );
  const [status, setStatus] = useState(null);

  const q = query.trim().toLowerCase();
  const searching = q.length > 0;

  const matches = useMemo(() => {
    if (!searching) return null;
    const set = new Set();
    CATEGORIES.forEach((c) =>
      c.items.forEach(([question, segs], i) => {
        if ((question + " " + plainOf(segs)).toLowerCase().includes(q))
          set.add(`${c.id}-${i}`);
      })
    );
    return set;
  }, [q, searching]);

  const matchCount = matches ? matches.size : 0;

  const onSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    const needle = value.trim().toLowerCase();
    if (!needle) {
      setOpen(new Set(CATEGORIES.map((c) => `${c.id}-0`)));
      return;
    }
    // First match opens; the rest stay togglable.
    for (const c of CATEGORIES) {
      const idx = c.items.findIndex(([question, segs]) =>
        (question + " " + plainOf(segs)).toLowerCase().includes(needle)
      );
      if (idx >= 0) {
        setOpen(new Set([`${c.id}-${idx}`]));
        return;
      }
    }
    setOpen(new Set());
  };

  const clearSearch = () => {
    setQuery("");
    setOpen(new Set(CATEGORIES.map((c) => `${c.id}-0`)));
  };

  const pickCategory = (id) => {
    setCat(id);
    if (searching) clearSearch();
  };

  const toggle = (key) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const activeCat =
    CATEGORIES.find((c) => c.id === cat) || CATEGORIES[0];

  const sectionVisible = (c) => {
    if (searching)
      return c.items.some((_, i) => matches.has(`${c.id}-${i}`));
    return cat === "all" || cat === c.id;
  };
  const itemVisible = (c, i) =>
    searching ? matches.has(`${c.id}-${i}`) : cat === "all" || cat === c.id;

  const onSubmit = makeSubmitHandler((form) => {
    const question = (form.question.value || "").trim();
    return question
      ? `FAQ page callback — Question: ${question}`
      : "FAQ page callback";
  }, setStatus);

  return (
    <div className="dl-page fq-page">
      {/* ---------- Hero + category pills ---------- */}
      <section className="dl-cream fq-hero">
        <img className="fq-hero-img fq-hero-img-l" src="/images/fq-hero-gold.webp"
          alt="Gold bangles and chain on cream silk" width="305" height="333" />
        <img className="fq-hero-img fq-hero-img-r" src="/images/fq-hero-silver.webp"
          alt="Silver glass and diamond ring on a marble slab" width="330" height="230" />
        <div className="dl-container fq-hero-in">
          <nav className="dl-breadcrumb fq-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">FAQs</span>
          </nav>
          <h1 className="fq-h1">Frequently Asked Questions</h1>
          <p className="fq-hero-sub">
            Find answers about selling gold, silver and diamonds, from purity
            testing to payments.
          </p>
          <div className="fq-search">
            <SearchIcon size={22} />
            <input
              type="search" value={query} onChange={onSearch}
              placeholder="Search your question..."
              aria-label="Search frequently asked questions"
            />
            {searching && (
              <button type="button" className="fq-search-clear" onClick={clearSearch} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
          {searching && (
            <p className="fq-result-count" aria-live="polite">
              {matchCount === 1 ? "1 question found" : `${matchCount} questions found`}
              {" · "}
              <button type="button" className="fq-clear-link" onClick={clearSearch}>
                Clear search
              </button>
            </p>
          )}
          <p className="fq-assist">
            <span>Need personal assistance?</span>
            <span className="fq-assist-sep" aria-hidden="true" />
            <a href={`tel:${PHONE}`}><PhoneIcon size={17} /> Call Us</a>
            <a href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
          </p>
          <div className="fq-pills" role="tablist" aria-label="FAQ categories">
            {TABS.map((t) => (
              <button
                key={t.id} type="button" role="tab"
                aria-selected={!searching && cat === t.id}
                className={"fq-pill" + (!searching && cat === t.id ? " fq-pill-active" : "")}
                onClick={() => pickCategory(t.id)}
              >
                <span className="fq-pill-ico">{ICONS[t.id]}</span>
                <span>{t.pill}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Sidebar + category sections ---------- */}
      <section className="dl-section fq-main">
        <div className="dl-container fq-layout">
          <aside className="fq-side">
            <div className="fq-side-card">
              <h2 className="fq-side-title">Browse by Topic</h2>
              <nav className="fq-side-nav" aria-label="Browse FAQ topics">
                {TABS.map((t) => (
                  <button
                    key={t.id} type="button"
                    aria-current={!searching && cat === t.id ? "true" : undefined}
                    className={"fq-side-item" + (!searching && cat === t.id ? " fq-side-active" : "")}
                    onClick={() => pickCategory(t.id)}
                  >
                    <span className="fq-side-ico">{ICONS[t.id]}</span>
                    <span>{t.side}</span>
                  </button>
                ))}
              </nav>
              <img className="fq-side-img" src={activeCat.img} alt={activeCat.alt}
                width="344" height="242" loading="lazy" />
              <p className="fq-side-help">Need help?</p>
              <a className="fq-side-wa" href={WA} target="_blank" rel="noreferrer">
                <WaIcon /> WhatsApp
              </a>
            </div>
          </aside>

          <div className="fq-content">
            {searching && matchCount === 0 && (
              <div className="fq-noresults">
                <p>No questions match “{query.trim()}”.</p>
                <p>Try different words, or ask our team directly.</p>
                <button type="button" className="dl-btn-gold fq-noresults-btn" onClick={clearSearch}>
                  Clear search
                </button>
              </div>
            )}
            {CATEGORIES.map((c) => (
              <section
                key={c.id} className="fq-cat" id={`fq-${c.id}`}
                hidden={!sectionVisible(c)} aria-label={c.title}
              >
                <h2 className="dl-h2 fq-cat-title">{c.title}</h2>
                <p className="fq-cat-sub">{c.sub}</p>
                <div className="fq-items">
                  {c.items.map(([question, segs], i) => {
                    const key = `${c.id}-${i}`;
                    const isOpen = open.has(key);
                    return (
                      <div
                        key={key}
                        className={"fq-item" + (isOpen ? " fq-item-open" : "")}
                        hidden={!itemVisible(c, i)}
                      >
                        <h3 className="fq-q-wrap">
                          <button
                            type="button" className="fq-q"
                            aria-expanded={isOpen}
                            aria-controls={`fq-a-${key}`}
                            id={`fq-q-${key}`}
                            onClick={() => toggle(key)}
                          >
                            <span>{question}</span>
                            <span className="fq-sign" aria-hidden="true">
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                        </h3>
                        <div
                          className="fq-a" id={`fq-a-${key}`}
                          role="region" aria-labelledby={`fq-q-${key}`}
                          hidden={!isOpen}
                        >
                          <Answer segs={segs} />
                          {i === 0 && (
                            <p className="fq-explore">
                              <a href={c.explore[1]}>{c.explore[0]}</a>
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Still Have Questions? ---------- */}
      <section className="fq-cta">
        <div className="dl-container fq-cta-grid">
          <div className="fq-cta-left">
            <h2 className="dl-h2 dl-h2-light fq-cta-title">
              Still Have <em>Questions?</em>
            </h2>
            <p className="fq-cta-copy">
              Our team is here to help you with gold, silver and diamond
              selling, valuation and branch enquiries.
            </p>
            <div className="fq-cta-cards">
              <a className="fq-cta-card" href={`tel:${PHONE}`}>
                <span className="fq-cta-card-ico"><PhoneIcon size={26} /></span>
                <span className="fq-cta-card-text">
                  <span>Speak to Our Team</span>
                  <strong>{PHONE_D}</strong>
                </span>
              </a>
              <a className="fq-cta-card" href={WA} target="_blank" rel="noreferrer">
                <span className="fq-cta-card-ico"><WaIcon /></span>
                <span className="fq-cta-card-text">
                  <span>Chat on WhatsApp</span>
                  <strong>Send Your Question</strong>
                </span>
              </a>
            </div>
            <p className="fq-cta-meta">
              <span><PinIcon size={18} /> South Extension Part I, New Delhi</span>
              <span className="fq-cta-meta-sep" aria-hidden="true" />
              <span><ClockIcon size={18} /> Open all 7 days | 10 AM – 8 PM</span>
            </p>
            <p className="fq-directions">
              <a href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
            </p>
            <img className="fq-cta-img" src="/images/fq-cta.webp"
              alt="Gold bangle, silver glass and diamond ring on maroon velvet"
              width="645" height="221" loading="lazy" />
          </div>

          <div className="fq-form-card" id="fq-callback">
            <h2 className="fq-form-title">Request a Callback</h2>
            <p className="fq-form-sub">Leave your details and we’ll get back to you.</p>
            <form onSubmit={onSubmit}>
              <label className="fq-field">
                Full Name
                <input name="name" type="text" placeholder="Enter your name"
                  required autoComplete="name" />
              </label>
              <label className="fq-field">
                Mobile Number
                <input name="phone" type="tel" placeholder="Enter 10-digit mobile number"
                  required pattern="[0-9]{10}" maxLength="10" inputMode="numeric"
                  autoComplete="tel" />
              </label>
              <label className="fq-field">
                Your Question (optional)
                <textarea name="question" placeholder="How can we help?" rows="3" />
              </label>
              <label className="fq-consent">
                <input type="checkbox" required />
                <span>I agree to be contacted about my enquiry.</span>
              </label>
              <button type="submit" className="dl-btn-gold fq-form-btn">
                Request a Callback
              </button>
              <p className="fq-form-note">
                <LockIcon /> We’ll only contact you about your enquiry.
              </p>
              <p className="fq-form-status" aria-live="polite">
                <EnquiryStatus status={status} defaultText="" />
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
