import React from "react";
import { PHONE, PHONE_D } from "../config.js";
import { ServicePage } from "../components/Layouts.jsx";
import { Crumbs, FaqBlock, ProcessSteps } from "../components/Blocks.jsx";
import { CORE_FAQS as F } from "../data/core.js";
import { CashGoldSections, ServiceSections } from "../components/BannerSections.jsx";
import { PAGE_TREATMENT } from "../data/servicePages.jsx";
import { ServiceHero, AreasSection } from "../components/Blocks.jsx";

const svc = (name, slug) => [["Home", ""], ["What We Buy", "what-we-buy"], [name, null]];
function make(props) { return function Page() { return <ServicePage crumbItems={svc(props.cname, props.slug)} {...props} />; }; }

// /sell-gold design treatment (special hero + coded sections + no legacy
// duplicates), content per page from data/servicePages.jsx.
const treated = (slug) => {
  const t = PAGE_TREATMENT[slug];
  return { hero: t.hero, formOptions: t.formOptions, extraAfterHero: <ServiceSections config={t.sections} />, hideLegacyBelow: true };
};

export const SellGoldPage = make({
//   cname: "Cash Against Gold", slug: "sell-gold", faqPrefix: "sg",
//   extraAfterHero: <CashGoldSections />,
//   h1: "Cash Against Gold in Delhi — Sell Gold at Our South Extension Branch",
//   intro: "Get instant cash for your gold jewellery, ornaments and gold items — tested on a German Karat Meter in front of you and valued at the day's market rate.",
//   bullets: ["Gold jewellery — rings, chains, bangles, necklaces, earrings", "Old, broken or out-of-fashion gold jewellery", "Gold with or without hallmark, with or without bill", "Gold coins and bars (see also our coins page)"],
//   detailH2: "Sell Gold for Cash in South Delhi — Transparently",
//   paras: [
//     "Bharat Gold Buyer buys gold jewellery at our single branch in Wazir Nagar, South Extension. The process is built so you never have to take our word for anything: your gold is tested on a <strong>German Karat Meter</strong> in front of you, the purity shows on screen, the item is weighed at the counter, and the value is calculated from the day's market rate with the full working explained.",
//     "We accept gold of every purity and condition — hallmarked or not, with a bill or without one, new, old or broken. Set diamonds are evaluated separately and added to the gold value; stones and non-gold parts are explained openly rather than buried in a deduction.",
//     "When you accept the offer, payment is made in the same visit by <strong>cash, cheque or bank transfer</strong>, with proper documentation and a receipt. Testing and valuation are free, and there is no obligation to sell — if the figure doesn't suit you, you take your gold back.",
//     'New to selling? Read <a href="/where-to-sell-gold">how and where to sell gold</a>, or check <a href="/gold-rate-today">how today\'s rate decides your payout</a> before you visit.',
//   ],
//   faqs: [F[1], F[2], F[4], F[3]],
// });
  cname: "Cash Against Gold",
  slug: "cash-against-gold",
  faqPrefix: "cag",
  extraAfterHero: <CashGoldSections />, hideLegacyBelow: true, // coded sections replace duplicate What We Accept/steps; user paras/sections kept

  h1: "Get Cash Against Gold in Delhi with Bharat Gold Buyer",

  intro: "If you have old jewellery sitting unused in a locker, selling it can help you access its financial value. Whether it is a necklace, unwanted bangles or inherited ornaments, understanding what your gold is worth is the first step before selling.",

  bullets: [
    "Old jewellery sitting unused in your locker",
    "Necklaces, unwanted bangles and inherited ornaments",
    "Sell jewellery outright without taking a loan",
    "Gold purity testing using a German Karat Meter",
    "Old, broken or damaged gold jewellery",
    "Unhallmarked jewellery and ornaments without purchase invoices",
    "Gold coins and bars for evaluation",
    "Free gold valuation with no obligation to sell",
    "Cash, cheque and bank transfer payment options"
  ],

  detailH2: "Sell Your Gold Without Taking a Loan",

  paras: [
    "At <strong>Bharat Gold Buyer</strong>, we offer cash against gold services at our South Extension branch in New Delhi. Our team evaluates your jewellery, explains the purchase offer and helps you understand your payment options. You can request a valuation even if you are not yet sure whether you want to sell.",

    "Our <strong>cash against gold in Delhi</strong> service is designed for customers who wish to sell jewellery outright rather than borrow against it. While a gold loan involves pledging jewellery as security and repaying the borrowed amount, an outright sale transfers ownership of your gold in exchange for an agreed payment.",

    "If you no longer wish to keep ornaments, you can bring them for an assessment without committing to a sale. There are no loan instalments associated with an outright purchase."
  ],

  sections: [
    {
      h2: "How Do We Determine the Value of Your Gold?",
      paras: [
        "The resale value of jewellery depends primarily on its tested gold purity, net gold-bearing metal weight and applicable buying rate. The purchase price may include making charges and decorative components that are not necessarily recovered when selling.",

        'At Bharat Gold Buyer, we use a German Karat Meter for <a href="https://www.bharatgoldbuyer.com/gold-purity-testing">gold purity testing</a>. We explain the evaluation and the factors affecting your offer before you decide to proceed. You can also check our <a href="https://www.bharatgoldbuyer.com/gold-rate-today">gold rate today</a> page to understand market prices. The actual purchase amount depends on the assessment and any applicable deductions.'
      ]
    },
    {
      h2: "Sell Old, Broken or Unhallmarked Gold Jewellery",
      paras: [
        'You do not need to have a complete jewellery set or ornaments in perfect condition. Customers looking to <a href="https://www.bharatgoldbuyer.com/sell-old-gold">sell old gold jewellery</a> can bring necklaces, earrings, rings, bangles, gold coins and bars for evaluation. We also assess damaged ornaments, so you can <a href="https://www.bharatgoldbuyer.com/sell-broken-gold">sell broken gold jewellery</a> without repairing it first.',

        "Older jewellery may not have a modern hallmark or purchase invoice. Its gold content can still be assessed. If you have inherited or unhallmarked ornaments, contact us to discuss the documentation needed. Purchase remains subject to identity and ownership verification."
      ]
    },

    {
      h2: "Why Choose Bharat Gold Buyer for Cash Against Gold?",
      paras: [
        "Selling jewellery should be a straightforward and transparent experience. We offer <strong>free purity testing</strong> and explain how the purchase offer is determined, allowing you to ask questions before making your decision.",

        "Once you accept the offer and complete the verification, payment can be arranged during the visit. We provide cash, cheque and bank transfer options, subject to applicable transaction requirements. There is no obligation to sell if the offer does not meet your expectations."
      ]
    },

    {
      h2: "Looking for Cash Against Gold Near You in South Delhi?",
      paras: [
        'If you are searching for a <a href="https://www.bharatgoldbuyer.com/where-to-sell-gold">professional place to sell gold</a>, Bharat Gold Buyer is located in South Extension Part I, New Delhi. Our branch welcomes customers from Lajpat Nagar, Defence Colony, Greater Kailash, Hauz Khas, Green Park, Kotla Mubarakpur and surrounding areas.',

        'Whether you want to <strong>sell gold for cash in Delhi</strong> or find out the value of jewellery you no longer wear, our team is here to help. You can discuss purity, pricing and payment before deciding which items you wish to sell. Visit Bharat Gold Buyer for a <a href="https://www.bharatgoldbuyer.com/gold-valuation">free gold valuation</a> and make your decision with confidence.',

        "<strong>Bharat Gold Buyer – Sona Lao, Paise Pao.</strong>",

        "<strong>Call or WhatsApp:</strong> +91 9990780499",

        "<strong>Visit our branch:</strong> South Extension Part I, New Delhi."
      ]
    }
  ],

  faqs: [F[1], F[2], F[4], F[3]]
});

export const CashForGoldPage = make({
  cname: "Cash for Gold", slug: "cash-for-gold", faqPrefix: "cfg",
  ...treated("cash-for-gold"),
  h1: "Cash for Gold in Delhi — Transparent Evaluation, Instant Payment",
  intro: "Cash for gold with the evaluation done in front of you: German Karat Meter purity on screen, counter weighing, the day's rate, and payment in the same visit.",
  bullets: ["All gold jewellery and ornaments", "Broken chains, single earrings and damaged pieces", "Old and inherited gold, with or without bill", "Scrap gold and loose gold pieces"],
  detailH2: "How Cash for Gold Works at Bharat Gold Buyer",
  paras: [
    "'Cash for gold' should mean exactly what it says: you bring gold, it is valued honestly, and you leave with money. At our South Extension branch, the valuation is a public process — purity tested on the German Karat Meter in front of you, weight taken at the counter, and the day's market rate applied with the calculation shown line by line.",
    "There are no charges for testing or evaluation and no obligation to sell. If you accept, choose how you are paid: <strong>cash, cheque or bank transfer</strong>, completed in the same visit with a proper receipt.",
    "Because rates move daily, the honest way to compare buyers is the final payable amount on the same day. Get our figure — free — and compare it. We are comfortable with that comparison because every number behind it is shown to you.",
  ],
  sections: [
    { h2: "What We Accept for Cash", paras: ["All gold jewellery and ornaments, broken chains, single earrings, damaged pieces, old and inherited gold with or without a bill, and scrap gold and loose gold pieces. If it contains gold, it can be tested and valued — there is no minimum quantity and no condition requirement."], bullets: ["Gold jewellery — rings, chains, bangles, necklaces, earrings", "Broken, damaged and single unmatched pieces", "Old and inherited gold, hallmarked or not", "Scrap gold, findings and loose pieces"] },
    { h2: "Documents You Need", paras: ["One valid government photo ID — Aadhaar, PAN, driving licence or passport — and a PAN card if the transaction is ₹2 lakh or above. Purchase bills are helpful if you have them, but most sellers don't, and that is normal: the machine test, not the paperwork, decides purity and value."] },
    { h2: "Cash, Cheque or Transfer — Which to Choose?", paras: ["Cash at the counter suits smaller sales. For larger amounts, a bank transfer initiated in front of you is the safer carry, and a cheque is available if you prefer it. Every mode comes with proper documentation and a receipt recording the items, tested purity, weight and amount paid."] },
  ],
  faqs: [F[2], F[3], F[4], F[9]],
});

export const SellOldGoldPage = make({
  cname: "Sell Old Gold", slug: "sell-old-gold", faqPrefix: "sog",
  ...treated("sell-old-gold"),
  h1: "Sell Old Gold Jewellery for Cash in Delhi",
  intro: "Old gold jewellery buyer in South Delhi — old, inherited and out-of-fashion gold valued by tested purity and weight, not by age. With or without bill.",
  bullets: ["Old and inherited gold jewellery of any age", "Out-of-fashion designs you no longer wear", "Old gold with or without hallmark or bill", "Single pieces and complete family sets"],
  detailH2: "Old Gold Is Paid by Purity and Weight — Not Age",
  paras: [
    "Gold does not expire. An old 22K piece contains the same gold as a new 22K piece, and at Bharat Gold Buyer it is paid by the same formula: <strong>tested purity × weight × the day's market rate</strong>. Age, design and fashion do not reduce the metal value of your jewellery.",
    "Most old and inherited gold has no purchase bill — that is normal and accepted. You only need one valid photo ID (and PAN for transactions of ₹2 lakh and above). The German Karat Meter test decides the purity in front of you, whether or not the piece carries a hallmark.",
    "If your old jewellery has stones, the gold is tested and weighed, set diamonds are evaluated separately and included, and we show you how each part was treated before you decide.",
    'If the pieces came to you from a parent or grandparent, our <a href="/sell-inherited-gold">sell inherited gold</a> page covers the documents and family-consent points specific to inherited jewellery.',
  ],
  sections: [
    { h2: "Old Gold With Stones and Enamel", paras: ["Old sets often mix gold with stones, beads and enamel. The gold is tested and weighed, set diamonds are evaluated separately and added to the figure, and non-gold parts are explained openly rather than buried in a deduction. You see how each part of the piece was treated before you decide."] },
    { h2: "Documents for Old and Inherited Gold", paras: ["One valid photo ID is enough for most sales, with PAN for transactions of ₹2 lakh and above. Inherited pieces need no purchase bill. If the gold belongs to several family members, we recommend the family agrees on the sale before you visit — our <a href=\"/sell-inherited-gold\">sell inherited gold</a> page covers the family-consent points in detail."] },
    { h2: "Why Sellers Choose Our Counter", paras: ["Free German Karat Meter testing in front of you, the day's market rate stated openly, the calculation explained line by line, and payment in the same visit by cash, cheque or bank transfer. If the figure doesn't suit you, your gold goes home with you — there is no obligation to sell."] },
  ],
  faqs: [
    ["Can I sell old gold without a purchase bill?", "Yes. Most old and inherited gold has no bill. You only need one valid photo ID (Aadhaar, Voter ID, Driving Licence or Passport) — and PAN for transactions of ₹2 lakh and above. Value is decided by tested purity and weight, not paperwork."],
    ["Is old gold paid less than new gold?", "No. Gold is paid by weight and purity, not by age. An old 22K piece earns the same per-gram rate as a new 22K piece."],
    F[1], F[4]],
});

export const SellSilverPage = make({
  cname: "Cash For Silver", slug: "sell-silver", faqPrefix: "ss",
  ...treated("sell-silver"),
  h1: "Cash For Silver in Delhi — Sell Silver at Our South Extension Branch",
  intro: "Convert your silver jewellery and items into immediate cash — weighed in front of you, valued at the day's silver rate, paid in the same visit.",
  bullets: ["Silver jewellery — bangles, chains, anklets, rings", "Silver utensils, plates, bowls and pooja articles", "Silver coins and gift items", "Tarnished or blackened silver (tarnish does not reduce value)"],
  detailH2: "Sell Silver Jewellery, Utensils and Articles",
  paras: [
    "Bharat Gold Buyer buys silver in all its common forms: jewellery, utensils, pooja articles, coins and gift items. Each item is weighed in front of you and valued by its silver content at the day's silver rate, with the calculation explained before you decide.",
    "Tarnished or blackened silver is not worth less — tarnish is surface oxidation only, and the silver underneath is unchanged. Broken silver items are likewise valued by content and weight, not condition.",
    "Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. Testing and valuation are free and carry no obligation.",
    'For a fuller guide to choosing a buyer and checking purity grades, see our <a href="/silver-buyer-in-delhi">silver buyer in Delhi</a> page.',
  ],
  sections: [
    { h2: "Silver Purity Grades, Explained", paras: ["Silver is graded by content: <strong>999</strong> is fine silver, <strong>925</strong> is sterling, and traditional household silver is often <strong>900</strong> or <strong>800</strong> grade. The grade decides the per-gram figure, so we check it at the counter and tell you which grade your item was valued at — a sterling piece and a lower-grade article are never priced as if they were the same."] },
    { h2: "Utensils, Pooja Articles and Complete Sets", paras: ["Glasses, plates, bowls, lamps, idols and complete pooja sets are weighed piece by piece so you can follow every figure. Gift items and presentation silver are accepted in the same way. Tarnish and blackening change nothing — the silver underneath is what you are paid for."] },
    { h2: "Documents and Payment", paras: ["One valid photo ID, and PAN for transactions of ₹2 lakh and above. Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. Testing and valuation are free and carry no obligation."] },
  ],
  faqs: [
    ["Do you buy silver utensils and pooja articles?", "Yes — glasses, plates, bowls, lamps, idols and complete pooja sets are all accepted and valued by weight and purity."],
    ["Does tarnished or blackened silver fetch less?", "No. Tarnish is only surface oxidation; the silver content is unchanged, and that is what you are paid for."],
    F[4], F[9]],
});

export const SellDiamondsPage = make({
  cname: "Cash For Diamond", slug: "sell-diamonds", faqPrefix: "sd",
  ...treated("sell-diamonds"),
  h1: "Cash For Diamond in Delhi — Sell Diamond Jewellery in South Extension",
  intro: "Fair rates for diamond jewellery and gemstones — diamonds evaluated carefully by trained staff, and the gold setting valued separately and added.",
  bullets: ["Diamond rings and solitaires", "Diamond earrings, pendants and bracelets", "Set diamond jewellery of all kinds", "Certified and uncertified diamonds"],
  detailH2: "How Diamond Jewellery Is Valued",
  paras: [
    "A diamond's value rests on its cut, colour, clarity and carat weight. At Bharat Gold Buyer, trained staff evaluate each stone carefully and explain the grading to you, so you understand what your diamond is and why it is valued as it is.",
    "The gold or platinum setting is <strong>not</strong> ignored: the metal is tested and weighed separately, and both figures — stone and setting — are included in your offer. A certificate helps the evaluation, but uncertified diamonds are accepted and graded in the same way.",
    "When you accept, payment is made in the same visit by cash, cheque or bank transfer, with proper documentation. Evaluation is free and there is no obligation to sell.",
    'See also our <a href="/diamond-buyer-in-delhi">diamond buyer in Delhi</a> page for how the 4Cs and resale evaluation work in practice.',
  ],
  sections: [
    { h2: "The 4Cs in Plain Words", paras: ["<strong>Cut</strong> is how well the stone returns light, <strong>colour</strong> how white it is, <strong>clarity</strong> how clean it is inside, and <strong>carat</strong> its weight. Together with current demand for that grade and size, they decide resale value. Our staff explain the grading of your stone in these terms before any figure is finalised."] },
    { h2: "Certified vs Uncertified Diamonds", paras: ["A certificate makes grading quicker to confirm, but an uncertified diamond is still graded on the same 4Cs by our staff and valued on the stone itself. Bring the certificate if you have one; its absence never blocks an evaluation."] },
    { h2: "The Setting Is Never Ignored", paras: ["The gold or platinum setting is tested on the German Karat Meter, weighed separately, and its value is <strong>added</strong> to the diamond figure. Both numbers are shown to you, and payment — cash, cheque or bank transfer — is completed in the same visit with proper documentation."] },
  ],
  faqs: [
    ["Do I need a certificate to sell my diamond?", "No. A certificate helps, but our staff can evaluate uncertified diamonds as well and will explain the grading to you."],
    ["Is the gold in my diamond ring paid for separately?", "Yes. The diamond and the gold setting are valued separately and both are included in your offer."],
    F[0], F[4]],
});

export const SellCoinsPage = make({
  cname: "Sell Gold & Silver Coins", slug: "sell-coins", faqPrefix: "sc",
  ...treated("sell-coins"),
  h1: "Sell Gold & Silver Coins in Delhi — Coin Buyer in South Extension",
  intro: "Fair prices for collectible and investment coins — gold and silver coins and bars valued by weight, tested purity and the day's market rate.",
  bullets: ["Gold coins — bank, investment, temple and commemorative", "Silver coins of all kinds", "Gold and silver bars", "Coins with or without original packing or bill"],
  detailH2: "Sell Gold Coins and Silver Coins for Cash",
  paras: [
    "Coins are among the simplest items to value honestly: weight, purity and the day's rate decide the figure, and all three are shown to you. Sealed packing and bills help, but loose coins and bars are accepted after a free purity test at the counter.",
    "Temple and commemorative coins are valued on their metal content in the same way as investment coins. Plated coins, which carry negligible precious-metal content, will be tested free and we will tell you honestly what they are.",
    "Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt.",
    'Searching specifically for a coin buyer? See our dedicated <a href="/gold-coin-buyer-in-delhi">gold coin buyer in Delhi</a> page for how bank, temple and commemorative coins are graded and paid.',
  ],
  sections: [
    { h2: "Bank, Temple and Commemorative Coins", paras: ["Bank and investment coins are usually struck at 24K (99.9%) or 22K (91.6%). Temple and commemorative coins are valued on their metal content in exactly the same way. We pay for the gold or silver itself — weight and tested purity at the day's rate — not for packaging or branding."] },
    { h2: "Sealed Packing vs Loose Coins", paras: ["Sealed packing and purchase bills help confirm what a coin is, but loose coins and bars are accepted in exactly the same way after the free purity test. There is no minimum quantity — a single small coin is tested and valued the same way as a full collection."] },
    { h2: "Plated Coins — the Honest Answer", paras: ["Plated coins carry negligible precious-metal content, so they carry little or no metal value. We will test the coin free and tell you honestly what it is. If it is solid gold or silver, you are paid for the full tested content at the day's rate."] },
  ],
  faqs: [
    ["Do you buy coins and bars without the original bill or packing?", "Yes. Sealed packing and bills help, but loose coins and bars are accepted after a free purity test."],
    ["Are plated coins accepted?", "Plated coins have negligible precious-metal content, so they carry little or no metal value. We will test the coin free and tell you honestly what it is."],
    F[4], F[9]],
});

export const ReleasePledgedGoldPage = make({
  cname: "Release Pledged Gold", slug: "release-pledged-gold", faqPrefix: "rpg",
  ...treated("release-pledged-gold"),
  h1: "Release Pledged Gold in Delhi — Settle Your Gold Loan and Keep the Difference",
  intro: "Gold pledged in a bank, NBFC or with a financier? We help you release pledged gold in Delhi, settle the loan and keep the difference.",
  bullets: ["Gold pledged with banks and NBFCs", "Gold pledged with local financiers", "Loan receipt / pawn ticket cases", "Full settlement help at our South Extension branch"],
  detailH2: "How Releasing Pledged Gold Works",
  paras: [
    "When gold sits in a loan, interest keeps growing while the gold earns nothing. If the gold's value today is more than the loan dues, releasing it and selling it can leave you with money in hand instead of a growing liability — and stop the risk of losing the gold entirely if the loan goes unpaid.",
    "The process is straightforward: bring your <strong>loan receipt or pawn ticket</strong> and one photo ID. We calculate the gold's value at the day's rate, go with the settlement figure the lender confirms, help you settle and release the gold, and buy it from you — you keep the difference between the value and the dues.",
    "If the loan amount turns out to be more than the gold's value, releasing may not benefit you, and we will tell you that clearly. There is no charge for the valuation or the advice, and no obligation. Please note: we help you settle a loan you already have — <strong>we do not offer loans or financial advice</strong>.",
  ],
  sections: [
    { h2: "When Releasing Makes Sense — and When It Doesn't", paras: ["Releasing makes sense when the gold's value today comfortably exceeds the loan dues, so the difference reaches you instead of being eaten by growing interest. If the dues are close to or above the gold's value, releasing may not benefit you — and we will tell you that clearly, free of charge, before you commit to anything."] },
    { h2: "Documents to Bring", paras: ["Your loan receipt or pawn ticket, one valid photo ID, and the lender's details. PAN is needed if the final transaction is ₹2 lakh or above. Call us first with the loan details and we will work out the indicative figures and plan the release around the lender's procedure."] },
    { h2: "What We Don't Do", paras: ["We help you settle a gold loan you already have and buy the released gold. We do <strong>not</strong> offer loans, refinancing or financial advice, and we will never push a release that doesn't benefit you. There is no charge for the valuation or the advice, and no obligation."] },
  ],
  faqs: [
    ["What documents do I need to release pledged gold?", "Your loan receipt / pawn ticket, one valid photo ID, and the lender's details. PAN is needed if the final transaction is ₹2 lakh or above."],
    ["What if the loan amount is more than my gold's value?", "Then releasing may not benefit you, and we will tell you that clearly. There is no obligation and no charge for the valuation or the advice."],
    ["How long does the release process take?", "It depends on the lender's release procedure — many gold loans can be settled and released the same day. Call us first and we'll plan it with you."],
    F[4]],
});

export const ScrapGoldBuyerPage = make({
  cname: "Scrap Gold Buyer", slug: "scrap-gold-buyer", faqPrefix: "scrap",
  ...treated("scrap-gold-buyer"),
  h1: "Scrap Gold Buyer in Delhi — Fair Scrap Gold Evaluation, On Screen",
  intro: "Scrap gold buying with on-screen German Karat Meter evaluation — broken bits, findings and workshop scrap valued by tested purity and weight at the day's rate.",
  bullets: ["Broken and damaged gold pieces of any kind", "Loose findings, clasps and odd gold bits", "Dental gold with gold content", "Mixed scrap — grouped and tested in front of you"],
  detailH2: "How Scrap Gold Is Priced",
  paras: [
    "Scrap gold is priced by tested purity and weight at the day's market rate — the same formula as jewellery. There is no separate lower 'scrap rate' at our counter; the German Karat Meter reading decides, and you watch it happen.",
    "Mixed scrap is handled openly: we group similar pieces, test representative items from each group in front of you, and weigh each group. You see every reading and every weight before you accept anything.",
    "There is no minimum quantity. Small amounts are tested and valued the same way — free of charge and with no obligation to sell.",
  ],
  sections: [
    { h2: "What Counts as Scrap Gold?", paras: ["Broken and damaged pieces, loose findings and clasps, odd gold bits, workshop scrap and dental gold with gold content. Mixed lots are welcome — similar pieces are grouped, representative items tested in front of you, and each group weighed separately so you see every reading."] },
    { h2: "Dental Gold and Findings", paras: ["Dental gold is accepted if it has gold content; the Karat Meter reading shows the actual percentage and you are paid for what is really there. Small findings and clasps are weighed together by group — no quantity is too small to test."] },
    { h2: "No Minimum, No Scrap Rate", paras: ["There is no minimum quantity and no separate lower 'scrap rate'. Scrap is priced by tested purity and weight at the day's market rate, exactly like jewellery — the reading decides, and you watch it happen."] },
  ],
  faqs: [
    ["How is scrap gold priced?", "By tested purity and weight, at the day's market rate — the same formula as jewellery. There is no separate lower 'scrap rate' at our counter; the Karat Meter reading decides."],
    ["Can I sell dental gold?", "Yes, if it has gold content. We test it in front of you; you're paid for the gold percentage it actually contains."],
    ["Is there a minimum quantity for scrap gold?", "No minimum. Small quantities are tested and valued the same way — free of charge and with no obligation to sell."],
    F[1]],
});

export const SellBrokenGoldPage = make({
  cname: "Sell Broken Gold", slug: "sell-broken-gold", faqPrefix: "sbg",
  ...treated("sell-broken-gold"),
  h1: "Sell Broken Gold Jewellery in Delhi — Broken Jewellery Buyer",
  intro: "Sell broken gold jewellery for cash — broken chains, single earrings and damaged pieces valued by purity and weight, not by condition.",
  bullets: ["Broken chains, bangles and bracelets", "Single earrings and unmatched pieces", "Damaged rings and pendants", "Pieces with missing stones"],
  detailH2: "Damage Does Not Reduce Gold Content",
  paras: [
    "A broken chain contains exactly as much gold as it did the day before it broke. At Bharat Gold Buyer, broken gold is paid by <strong>tested purity and weight</strong> — the same formula as intact jewellery — so damage does not reduce your payout.",
    "Single earrings, odd studs and unmatched pieces are accepted and valued on their own weight and purity. If a stone has fallen out of a broken ring, that simply means less non-gold material in the piece; any set diamonds are still evaluated separately.",
    "Testing on the German Karat Meter is free and non-destructive, and payment is made in the same visit once you accept.",
  ],
  sections: [
    { h2: "Single Earrings and Odd Pieces", paras: ["One earring of a pair, an odd stud, a broken pendant — all are accepted and valued on their own weight and purity. You do not need a complete set, and there is no discount for incompleteness: the gold inside the piece is what is paid for."] },
    { h2: "Broken Sets and Missing Stones", paras: ["If a stone has fallen out of a broken ring, that simply means less non-gold material in the piece. Any set diamonds still present are evaluated separately and added. The gold itself is tested non-destructively, so a fragile piece is never damaged further by the test."] },
    { h2: "Repair or Sell? The Arithmetic", paras: ["Repairing broken jewellery costs making charges on top of the metal value, and the repaired piece is still worth its gold content if sold later. If you no longer wear the piece, selling it as-is usually recovers more than repairing it first. Get the free valuation, compare it with a repair quote, and decide with both numbers in hand."] },
  ],
  faqs: [
    ["Is broken gold paid at a lower rate?", "No. We pay by tested purity and weight — the same formula as intact jewellery. Damage does not reduce the gold content, so it does not reduce your payout."],
    ["I have only one earring of a pair. Can I sell it?", "Yes. Single earrings, odd studs and unmatched pieces are accepted and valued by their own weight and purity."],
    F[1], F[4]],
});

export const GoldExchangePage = make({
  cname: "Gold Exchange", slug: "gold-exchange", faqPrefix: "ge",
  h1: "Gold Exchange Service in Delhi — Exchange Old Gold for Its Full Value",
  intro: "Your old gold valued transparently and paid in full as cash, cheque or bank transfer. No forced purchase, no lock-in to any jeweller.",
  bullets: ["Old gold exchanged for full metal value", "Broken and old-fashioned pieces accepted", "Value paid to you — spend it anywhere", "Same transparent Karat Meter valuation as a sale"],
  detailH2: "Exchange Without the Lock-In",
  paras: [
    "A jeweller's exchange offer usually comes with a condition: the value must be spent in that same store, often with making charges and deductions along the way. Bharat Gold Buyer works differently — we are a buyer, not a showroom. Your old gold is valued transparently and the full amount is <strong>paid to you</strong>, so you can use it anywhere, including at any jeweller you choose for new jewellery.",
    "The valuation is exactly like a sale: German Karat Meter-tested purity × weight × the day's market rate, shown to you line by line, with proper documentation and a receipt.",
    "Broken and old-fashioned gold is valued by the same formula — exchange value depends on metal content, not condition or design.",
  ],
  faqs: [
    ["Do I have to buy new jewellery to exchange my gold here?", "No. We are a gold buyer: your old gold's value is paid to you as cash, cheque or bank transfer. You can use it anywhere — with no purchase condition from us."],
    ["How is exchange value calculated?", "Exactly like a sale: tested purity × weight × the day's market rate, shown to you line by line, with documentation and a receipt."],
    F[4], F[9]],
});

export const InstantCashPage = make({
  cname: "Instant Cash for Gold", slug: "instant-cash-for-gold", faqPrefix: "icf",
  h1: "Instant Cash for Gold in Delhi — On-Spot Payment in One Visit",
  intro: "Instant cash for gold in South Delhi — on-spot cash payment, cheque or instant bank transfer in the same visit, once you accept our offer.",
  bullets: ["Payment in the same visit, at the counter", "Cash, cheque or bank transfer — your choice", "Free testing and valuation before you decide", "Proper receipt for every transaction"],
  detailH2: "How Fast Is 'Instant' — Really?",
  paras: [
    "Once you accept the valuation, payment is made <strong>in the same visit</strong>: cash at the counter, a cheque, or a bank transfer initiated in front of you. Testing, valuation and payment together usually take a single short visit.",
    "Bank transfer is available for any amount and is a sensible choice for larger transactions, so you carry no cash at all. You receive the transfer confirmation and a proper receipt before you leave.",
    "If you accept a valuation but prefer to be paid later, note that gold rates change daily — a later sale is valued at that day's rate. Most customers complete everything in one visit.",
  ],
  faqs: [
    ["How fast is 'instant' — really?", "Once you accept the valuation, payment is made in the same visit: cash at the counter, cheque, or a bank transfer initiated in front of you."],
    ["Is bank transfer available for all amounts?", "Yes. Bank transfer is available for any transaction, and recommended for larger ones. You receive the transfer confirmation and a proper receipt before you leave."],
    ["Do I get any document for the payment?", "Yes — every sale is completed with documentation and a receipt recording what was sold, its tested purity and weight, and the amount paid."],
    F[0]],
});

export const GoldCoinBuyerDelhiPage = make({
  cname: "Gold Coin Buyer in Delhi", slug: "gold-coin-buyer-in-delhi", faqPrefix: "gcb",
  h1: "Gold Coin Buyer in Delhi — Sell Gold Coins at Our South Extension Branch",
  intro: "Gold coin buyer in South Delhi — bank, investment, temple and commemorative gold coins valued by weight, tested purity and the day's market rate, in front of you.",
  bullets: ["Bank and investment gold coins of all weights", "Temple and commemorative gold coins", "Gold coins in sealed packing or loose", "Silver coins and gold/silver bars also bought"],
  detailH2: "How Gold Coins Are Valued",
  paras: [
    "A gold coin's value is its metal: <strong>weight × tested purity × the day's market rate</strong>. Coins are the most standardised gold you can own — most are struck at 24K (99.9%) or 22K (91.6%) — but the German Karat Meter still confirms the purity of every coin on screen before we quote, so you are never asked to trust a stamp or a packet.",
    "Sealed bank packing and purchase bills are helpful, but loose coins are accepted in exactly the same way after the free test. Temple and commemorative coins are valued on metal content, just like investment coins. If a coin turns out to be plated, the test will show it and we will tell you honestly — the test is free either way.",
    "Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. For silver coins and bars, see our <a href=\"/sell-coins\">sell gold & silver coins</a> page — both are handled at the same counter.",
  ],
  faqs: [
    ["Do you pay extra for sealed-pack or branded coins?", "We pay for the gold itself — weight and tested purity at the day's rate. Sealed packing and bills help confirm what a coin is, but the metal content decides the figure."],
    ["Can I sell a single small coin?", "Yes. There is no minimum quantity — a single coin is tested and valued the same way as a full set, free of charge."],
    F[4], F[9]],
});

export const SilverBuyerDelhiPage = make({
  cname: "Silver Buyer in Delhi", slug: "silver-buyer-in-delhi", faqPrefix: "svb",
  h1: "Silver Buyer in Delhi — Sell Silver Jewellery, Utensils & Articles in South Extension",
  intro: "Silver buyer in South Delhi — silver jewellery, utensils, pooja articles and coins weighed in front of you and valued by silver content at the day's rate.",
  bullets: ["Silver jewellery — bangles, anklets, chains, rings", "Silver utensils, plates, bowls and pooja articles", "Silver coins, bars and gift items", "Tarnished, blackened or broken silver accepted"],
  detailH2: "How Silver Is Valued at Our Counter",
  paras: [
    "Silver is valued by its content: the item is weighed in front of you, its purity grade is checked, and the day's silver rate is applied with the calculation explained. Sterling silver (92.5%) and lower traditional grades are both accepted — the grade simply decides the per-gram figure, and you see which grade your item was valued at.",
    "Tarnish changes nothing. Blackened or dull silver is the same metal underneath, and broken pieces are valued by content and weight, not condition. Complete pooja sets, utensils and articles are weighed piece by piece so you can follow every figure.",
    "Payment is made in the same visit by cash, cheque or bank transfer once you accept, with a proper receipt. Testing and valuation are free with no obligation — the full service is described on our <a href=\"/sell-silver\">cash for silver</a> page.",
  ],
  faqs: [
    ["Do you buy silver that is not hallmarked?", "Yes. Most household silver carries no hallmark. We check the purity grade at the counter and value the item by its actual silver content."],
    ["Is tarnished silver worth less?", "No. Tarnish is surface oxidation only; the silver underneath is unchanged, and content is what you are paid for."],
    F[4], F[9]],
});

export const DiamondBuyerDelhiPage = make({
  cname: "Diamond Buyer in Delhi", slug: "diamond-buyer-in-delhi", faqPrefix: "dmb",
  h1: "Diamond Buyer in Delhi — Sell Diamond Jewellery in South Extension",
  intro: "Diamond buyer in South Delhi — solitaires, rings and set diamond jewellery evaluated carefully on the 4Cs, with the gold setting valued separately and added.",
  bullets: ["Diamond solitaires and engagement rings", "Diamond earrings, pendants, bracelets and sets", "Certified and uncertified diamonds", "Loose diamonds and diamond-studded gold jewellery"],
  detailH2: "How Diamond Resale Value Is Decided",
  paras: [
    "A diamond's resale value rests on the 4Cs — <strong>cut, colour, clarity and carat weight</strong> — judged against current demand for that grade and size. At Bharat Gold Buyer, trained staff evaluate each stone carefully and explain the grading to you, so the offer is something you can follow rather than a number you must take on faith.",
    "The setting is never ignored: the gold or platinum metal is tested on the German Karat Meter, weighed separately, and its value is <strong>added</strong> to the diamond figure. A certificate speeds up the evaluation, but uncertified stones are graded and accepted in the same way.",
    "When you accept, payment is made in the same visit by cash, cheque or bank transfer, with proper documentation and a receipt. Evaluation is free and there is no obligation to sell — see our <a href=\"/sell-diamonds\">cash for diamond</a> page for the service in full.",
  ],
  faqs: [
    ["Do uncertified diamonds fetch less?", "A certificate makes grading quicker to confirm, but an uncertified diamond is still graded on the same 4Cs by our staff and valued on the stone itself."],
    ["Can I sell just the diamond and keep the ring setting?", "In most set jewellery the stone and setting are valued together as one piece. Bring the item in — we will explain the figures for the stone and the metal separately before you decide."],
    F[0], F[4]],
});

export const SellGoldNearMePage = make({
  cname: "Sell Gold Near Me", slug: "sell-gold-near-me", faqPrefix: "sgnm",
  h1: "Sell Gold Near Me — Selling Gold Locally in South Delhi, Done Properly",
  intro: "Searching 'sell gold near me' in South Delhi? What matters is not the nearest counter but the fairest one — machine testing, the day's rate and payment in the same visit.",
  bullets: ["One established branch in South Extension, South Delhi", "German Karat Meter testing in front of you — free", "Valuation at the day's rate, calculation shown", "Instant payment by cash, cheque or bank transfer"],
  detailH2: "Near You — and Worth the Short Trip",
  paras: [
    "Bharat Gold Buyer has one branch: Wazir Nagar, South Extension Part I, close to the South Extension metro station (Pink Line) and open all 7 days, 10 AM – 8 PM. For South Extension, Lajpat Nagar, Defence Colony, Greater Kailash, Kotla Mubarakpur, Saket and Hauz Khas, that is a genuinely local buyer; for the rest of South Delhi it is one short metro ride or drive.",
    "Why method beats distance: a buyer five minutes closer who tests by touchstone and quotes one unexplained figure can cost you far more than a short trip saves. At our counter the purity shows on a screen, the scale sits in front of you, and the day's rate is stated before the calculation — you can verify every number on your own phone. Our <a href=\"/gold-buyer-near-me\">gold buyer near me</a> guide lists the five tests any nearby buyer should pass.",
    "Testing and valuation are free with no obligation. If you accept, payment is completed in the same visit with proper documentation and a receipt; if you don't, your gold goes home with you, undamaged by the non-destructive test.",
  ],
  faqs: [
    ["Where can I sell gold near me in South Delhi?", "At a dedicated buyer with machine testing and documented payment. Our single branch is at Wazir Nagar, South Extension Part I, near the South Extension metro station (Pink Line), open all 7 days."],
    ["Should I sell to the closest buyer or compare first?", "Compare — testing is free at genuine buyers. Note your exact purity and net weight, then compare final payable amounts the same day, since rates move daily."],
    F[9], F[4]],
});

export const SellInheritedGoldPage = make({
  cname: "Sell Inherited Gold", slug: "sell-inherited-gold", faqPrefix: "sih",
  h1: "Sell Inherited Gold Jewellery in Delhi — Estate & Family Gold, Handled Carefully",
  intro: "Sell inherited gold jewellery in South Delhi — a parent's or grandparent's sets valued piece by piece by tested purity and weight, with the documents and family points explained.",
  bullets: ["Inherited necklaces, bangles, chains and complete sets", "Estate gold with or without purchase bills", "Piece-by-piece valuation the family can follow", "Old, broken or out-of-fashion inherited pieces"],
  detailH2: "Selling Inherited Gold — What to Know Before You Visit",
  paras: [
    "Inherited gold is usually old, often unhallmarked, and rarely has a purchase bill — none of that is a problem. Value is decided by the German Karat Meter test and the scale: <strong>tested purity × weight × the day's market rate</strong>, the same formula as any other gold. Age and design do not reduce metal value. Our <a href=\"/sell-old-gold\">sell old gold</a> page and the <a href=\"/old-gold-buyer-in-delhi\">old gold buyer guide</a> explain the valuation in more detail.",
    "<strong>Documents and family consent:</strong> bring your own valid photo ID (and PAN if the sale may cross ₹2 lakh). Because inherited pieces can belong to several family members, it is sensible — and we recommend — that the family agrees on the sale before you visit, and that the person selling is the rightful owner or is authorised by the other heirs. If ownership of an estate is disputed or still under legal process, please settle that first; this page is general information only, not legal advice — for a disputed estate, consult a lawyer.",
    "We value inherited sets <strong>piece by piece</strong>, in front of you, so every family member can see how each item was treated — set diamonds are evaluated separately and added, and non-gold parts are explained openly. Take the written figures home and discuss them before deciding if you prefer; testing is free and there is no obligation. When the family does decide to sell, payment is made in the same visit by cash, cheque or bank transfer, with a proper invoice. Our blog guide on <a href=\"/blog-sell-inherited-gold-jewellery\">selling inherited gold jewellery</a> walks through the steps in order.",
  ],
  faqs: [
    ["Can I sell inherited gold without the original purchase bill?", "Yes. Most inherited gold has no bill. Your own photo ID is enough (PAN above ₹2 lakh); the machine test decides purity and value."],
    ["Do all heirs need to be present to sell inherited gold?", "The seller must be the rightful owner of the items, or authorised by the other heirs. We recommend the family agrees on the sale beforehand; if an estate is disputed or under legal process, settle that first — for that, consult a lawyer."],
    ["Can the family get a valuation first and decide later?", "Yes. We value inherited sets piece by piece, free of charge, and you can take the figures home to discuss. There is no obligation to sell."],
    F[4]],
});

export function GoldRatePage() {
  const t = PAGE_TREATMENT["gold-rate-today"];
  return (
    <>
      <ServiceHero formOptions={t.formOptions} hero={t.hero} />
      <ServiceSections config={t.sections} />
      <section className="sec">
        <div className="ctr">
          <div className="content-page">
            <h2>The Formula</h2>
            <p><strong>Payout = net weight of pure gold × today's rate per gram of pure gold.</strong> Your item's weight is converted to pure-gold weight using its tested purity, and that pure weight is multiplied by the day's rate.</p>
            <h2>Purity Table (BIS)</h2>
            <table className="rate-table">
              <thead><tr><th>Karat</th><th>Purity</th><th>Common use</th></tr></thead>
              <tbody>
                <tr><td>24K</td><td>99.9%</td><td>Coins and bars</td></tr>
                <tr><td>22K</td><td>91.6%</td><td>Classic Indian jewellery (hallmark 916)</td></tr>
                <tr><td>18K</td><td>75.0%</td><td>Diamond jewellery (hallmark 750)</td></tr>
                <tr><td>14K</td><td>58.5%</td><td>Light everyday jewellery</td></tr>
              </tbody>
            </table>
            <h2>A Worked Example (Illustrative Numbers Only)</h2>
            <p>Suppose — <strong>purely as an illustration, not a quote</strong> — the day's pure-gold rate is ₹7,500 per gram, and you bring a 22K bangle weighing 12 grams. Pure-gold weight = 12 × 0.916 = 10.992 g. Payout = 10.992 × ₹7,500 = <strong>₹82,440</strong>. The actual rate on the day you visit will be different — call us for today's figure, and watch the same calculation done in front of you at the counter after a free German Karat Meter test.</p>
            <h2>Why We Don't Publish a Fixed Rate Here</h2>
            <p>The rate follows the international gold price and the rupee–dollar exchange rate, and moves daily — sometimes within the day. Any rate printed on a website would mislead someone within hours. An honest buyer states the day's rate at the counter, shows you the purity and weight, and lets you verify the multiplication yourself.</p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">FAQs</div>
          <h2 className="sec-title">Rate Questions</h2>
          <FaqBlock faqs={[F[7], F[2]]} prefix="rate" />
          <p style={{ textAlign: "center", marginTop: "24px" }}>
            <a className="btn-gold" href={`tel:${PHONE}`}>📞 Call for Today's Rate — {PHONE_D}</a>
          </p>
        </div>
      </section>
      <AreasSection />
    </>
  );
}
