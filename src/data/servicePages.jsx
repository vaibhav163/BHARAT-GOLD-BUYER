// Per-page treatment configs: special coded hero + 5 coded sections,
// matching the /sell-gold (Cash Against Gold) reference design.
// Content is topic-correct per page — silver pages talk silver, diamond
// pages talk diamonds, the rate page publishes no rate number.
import { WA } from "../config.js";

// Hero feature / trust icon paths (24x24 stroke icons, same set as reference)
const IC = {
  scan: "M8 3H5a2 2 0 0 0-2 2v3 M16 3h3a2 2 0 0 1 2 2v3 M21 16v3a2 2 0 0 1-2 2h-3 M8 21H5a2 2 0 0 1-2-2v-3 M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  scale: "M12 3v18 M4 21h16 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z",
  bolt: "M13 2L3 14h8l-1 8 11-13h-8z",
  shield: "M12 2l9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6z M8 12l3 3 5-6",
  wallet: "M3 6h16a2 2 0 0 1 2 2v12H3a2 2 0 0 1-2-2V6l15-4v4 M21 10h-6v6h6 M17 13h1",
  gem: "M2 10l5-5 5 3 5-3 5 5-5 7-5 3-5-3z M8 12l4-4 M12 14l4 4",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4 M8 15h3",
  chart: "M4 20V6 M4 20h16 M7 15l4-5 3 3 5-7 M15 6h4v4",
  target: "M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M12 12h.01",
  users: "M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3 2.8-4.5 5.5-4.5S12.7 17 13.5 20 M16 4.6a3.5 3.5 0 0 1 0 6.8 M17.5 15.7c2 .4 3.5 1.8 4 4.3",
  tag: "M3 3h8l10 10-8 8L3 11V3z M7.5 7.5h.01",
  pin: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  doc: "M6 2h9l5 5v15H6z M14 2v6h6 M9 13h6 M9 17h6",
  unlock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 7.5-2 M12 15v3",
};

const F_GOLD = [[IC.scan, "German Karat Meter Testing"], [IC.scale, "Transparent Valuation"], [IC.bolt, "Instant Payment"]];
const TRUST_GOLD = [
  [IC.shield, "Free Purity Testing", "On German Karat Meter"],
  [IC.scale, "Fair & Transparent Pricing", "Based on today's market rate"],
  [IC.wallet, "Instant Payment", "Cash, Cheque or Bank Transfer"],
  [IC.gem, "No Obligation to Sell", "Get a free valuation first"],
];

const steps = (bring, test, pay) => [
  ["01", "/images/coded-step1.webp", "Customer visiting Bharat Gold Buyer branch", "Visit Our Branch", bring],
  ["02", "/images/coded-step2.webp", "Testing and valuation on a certified scale", "Testing & Valuation", test],
  ["03", "/images/coded-step3.webp", "Customer receiving payment after selling", "Receive Your Payment", pay],
];
const GOLD_STEPS = steps(
  "Bring your gold and valid identification to our South Extension branch.",
  "We assess purity and net weight, then explain the offer based on prevailing market rates.",
  "Accept the offer, complete the required verification and receive your payment."
);
const ctas = (label) => [["coded-btn", "/contact", label], ["coded-btn coded-btn-wa", WA, "WhatsApp Us"]];

// Gold "types we buy" card set (photos match titles)
const GOLD_CARDS = [
  ["/images/coded-card1.webp", "Old gold jewellery set with necklace and rings", "Old Gold Jewellery", "Necklaces, bangles, rings and chains you no longer wear."],
  ["/images/coded-card2.webp", "Broken gold chain and earring", "Broken & Damaged Gold", "Damaged ornaments can still retain their gold value."],
  ["/images/coded-card3.webp", "Gold coins and gold bars", "Gold Coins & Bars", "Investment gold evaluated for its weight and purity."],
  ["/images/coded-card4.webp", "Inherited antique gold bangles in a box", "Inherited & Antique Gold", "Traditional family jewellery, evaluated with care."],
  ["/images/coded-card5.webp", "Non-hallmarked gold bangle and ring with magnifier", "Non-Hallmarked Gold", "Old gold can be tested even without a hallmark."],
  ["/images/coded-card6.webp", "Gold jewellery without a bill", "Gold Without a Bill", "Evaluation subject to identity and ownership verification."],
];

const goldValueS3 = (h2, para) => ({
  h2, para, calc: "gold",
  points: [
    ["gem", "Gold Purity", "Professional testing establishes the gold content."],
    ["scale", "Net Gold Weight", "Stones and other non-gold components are considered separately."],
    ["chart", "Current Gold Rate", "Valuation reflects the applicable market rate."],
  ],
});

const testingS4 = (h2, paras, actions, photo) => ({
  h2, paras,
  iconlist: [["target", "Professional Purity Testing"], ["users", "Evaluation in Your Presence"], ["tag", "Free Gold Valuation"]],
  actions,
  photo: photo || ["/images/coded-s4.webp", "764", "754", "Gold purity testing with a Karat Meter machine", "Illustrative testing equipment"],
});

export const PAGE_TREATMENT = {
  "cash-for-gold": {
    formOptions: ["Gold Jewellery", "Broken Gold", "Old / Inherited Gold", "Gold Coins", "Scrap Gold", "Other"],
    hero: {
      tag: "CASH FOR GOLD, WITHOUT THE GUESSWORK",
      h1: { pre: "Cash for", gold: "Gold", post: "in Delhi" },
      slogan: "Tested in Front of You. Paid in the Same Visit.",
      description: "Cash for gold with the evaluation done in front of you: German Karat Meter purity on screen, counter weighing, the day's rate, and payment in the same visit at our South Extension branch.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-s1.webp", "650", "730", "Gold expert examining a gold bangle with a loupe"],
        h2: { pre: "Cash for Gold Should Mean ", em: "Exactly That", post: "" },
        paras: [
          "You bring gold, it is valued honestly, and you leave with money. At Bharat Gold Buyer, the valuation is a public process — purity tested on the German Karat Meter in front of you, weight taken at the counter, and the day's market rate applied with the calculation shown line by line.",
          "There are no charges for testing or evaluation and no obligation to sell. If you accept, choose how you are paid: cash, cheque or bank transfer, completed in the same visit with a proper receipt.",
        ],
        checks: ["Free Testing & Valuation", "No Obligation to Sell"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/process", "Learn How It Works"]],
      },
      s2: {
        h2: { pre: "What ", em: "Gold", post: " Can You Turn Into Cash?" },
        sub: "All gold jewellery and ornaments — new, old, broken or inherited — evaluated on actual gold content.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "How Your ", em: "Cash Figure", post: " Is Worked Out" },
        "Because rates move daily, the honest way to compare buyers is the final payable amount on the same day. Get our figure — free — and compare it. Every number behind it is shown to you."
      ),
      s4: testingS4(
        { pre: "Purity on Screen, ", em: "Not on Trust", post: "" },
        [
          "The German Karat Meter measures the exact metal composition of your gold and displays it — for example 22K = 91.6% — without scratching, cutting or acid-testing your jewellery.",
          "With exact purity and an accurate counter weight, your cash figure becomes simple arithmetic at the day's rate, which you can verify on your own phone before you accept anything.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]]
      ),
      s5: {
        h2: { pre: "Cash for Gold in ", em: "3 Simple Steps", post: "" },
        sub: "From your first visit to receiving payment, we keep every step clear and convenient.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "sell-old-gold": {
    formOptions: ["Old Gold Jewellery", "Inherited Gold", "Old Gold Set", "Gold Coins", "Other"],
    hero: {
      tag: "OLD GOLD, FULL METAL VALUE",
      h1: { pre: "Sell", gold: "Old Gold", post: "Jewellery in Delhi" },
      slogan: "Age Doesn't Reduce Gold. Neither Do We.",
      description: "Old, inherited and out-of-fashion gold valued by tested purity and weight — not by age. With or without hallmark, with or without bill, at our South Extension branch.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-card4.webp", "650", "730", "Inherited antique gold bangles in a box"],
        h2: { pre: "Old Gold Is Paid by ", em: "Purity and Weight", post: " — Not Age" },
        paras: [
          "Gold does not expire. An old 22K piece contains the same gold as a new 22K piece, and at Bharat Gold Buyer it is paid by the same formula: tested purity × weight × the day's market rate.",
          "Most old and inherited gold has no purchase bill — that is normal and accepted. You only need one valid photo ID, and the German Karat Meter test decides the purity in front of you, hallmark or no hallmark.",
        ],
        checks: ["No Bill Needed", "Free Valuation, No Obligation"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/sell-inherited-gold", "Selling Inherited Gold?"]],
      },
      s2: {
        h2: { pre: "What ", em: "Old Gold", post: " Do We Buy?" },
        sub: "Single pieces and complete family sets, of any age and any design, evaluated on gold content alone.",
        cards: [
          GOLD_CARDS[3], GOLD_CARDS[0], GOLD_CARDS[4], GOLD_CARDS[5], GOLD_CARDS[1], GOLD_CARDS[2],
        ],
      },
      s3: goldValueS3(
        { pre: "How ", em: "Old Gold", post: " Is Valued" },
        "Age, design and fashion do not reduce the metal value of your jewellery. Tested purity, net weight and the day's rate decide the figure — explained before you decide to sell."
      ),
      s4: testingS4(
        { pre: "No Hallmark? The ", em: "Machine", post: " Still Knows" },
        [
          "Older jewellery often carries no modern hallmark, or one worn smooth over decades. The German Karat Meter measures the actual metal composition regardless, and displays it in front of you.",
          "If your old jewellery has stones, the gold is tested and weighed, set diamonds are evaluated separately and included, and we show you how each part was treated before you decide.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/old-gold-buyer-in-delhi", "Old Gold Buyer Guide"]]
      ),
      s5: {
        h2: { pre: "Sell Old Gold in ", em: "3 Simple Steps", post: "" },
        sub: "Bring the pieces as they are — no cleaning, repair or paperwork hunt needed first.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "sell-broken-gold": {
    formOptions: ["Broken Gold Chain / Bangle", "Single Earring", "Damaged Gold Ring", "Broken Gold Jewellery", "Other"],
    hero: {
      tag: "BROKEN GOLD, FULL VALUE",
      h1: { pre: "Sell", gold: "Broken Gold", post: "Jewellery in Delhi" },
      slogan: "Damage Doesn't Reduce Gold Content.",
      description: "Broken chains, single earrings and damaged pieces valued by tested purity and weight — the same formula as intact jewellery, paid in the same visit.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-card2.webp", "650", "730", "Broken gold chain and earring"],
        h2: { pre: "A Broken Chain Holds ", em: "the Same Gold", post: "" },
        paras: [
          "A broken chain contains exactly as much gold as it did the day before it broke. At Bharat Gold Buyer, broken gold is paid by tested purity and weight — the same formula as intact jewellery — so damage does not reduce your payout.",
          "Single earrings, odd studs and unmatched pieces are accepted and valued on their own weight and purity. There is nothing to repair and nothing to complete before you visit.",
        ],
        checks: ["Same Rate as Intact Gold", "Single Pieces Accepted"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/scrap-gold-buyer", "Scrap Gold Instead?"]],
      },
      s2: {
        h2: { pre: "What ", em: "Broken Gold", post: " Do We Buy?" },
        sub: "Damaged, incomplete and out-of-shape pieces — valued on the gold inside them, not their condition.",
        cards: [
          GOLD_CARDS[1], GOLD_CARDS[0], GOLD_CARDS[4], GOLD_CARDS[5], GOLD_CARDS[3], GOLD_CARDS[2],
        ],
      },
      s3: goldValueS3(
        { pre: "How ", em: "Broken Gold", post: " Is Priced" },
        "Tested purity × weight × the day's market rate — identical to intact jewellery. If a stone has fallen out, that simply means less non-gold material; any set diamonds are still evaluated separately."
      ),
      s4: testingS4(
        { pre: "Tested ", em: "Without Further Damage", post: "" },
        [
          "The German Karat Meter test is non-destructive — no scratching, cutting or acid — so a fragile or already-damaged piece is tested exactly as it is and returned unchanged if you choose not to sell.",
          "You watch the purity reading and the weighing, and the calculation is explained before you accept anything. Testing is free, with no obligation.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]]
      ),
      s5: {
        h2: { pre: "Sell Broken Gold in ", em: "3 Simple Steps", post: "" },
        sub: "No repair bill first — bring the pieces exactly as they are.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "scrap-gold-buyer": {
    formOptions: ["Scrap Gold", "Broken Gold Pieces", "Loose Gold Findings", "Dental Gold", "Other"],
    hero: {
      tag: "SCRAP GOLD, PRICED ON SCREEN",
      h1: { pre: "", gold: "Scrap Gold Buyer", post: "in Delhi" },
      slogan: "No Separate Scrap Rate. The Reading Decides.",
      description: "Broken bits, findings and workshop scrap valued by tested purity and weight at the day's rate — grouped, tested and weighed in front of you.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-s1.webp", "650", "730", "Gold expert examining a gold bangle with a loupe"],
        h2: { pre: "Scrap Gold, Priced Like ", em: "Any Other Gold", post: "" },
        paras: [
          "Scrap gold is priced by tested purity and weight at the day's market rate — the same formula as jewellery. There is no separate lower 'scrap rate' at our counter; the German Karat Meter reading decides, and you watch it happen.",
          "There is no minimum quantity. Small amounts are tested and valued the same way — free of charge and with no obligation to sell.",
        ],
        checks: ["No Minimum Quantity", "Free Testing, No Obligation"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/sell-broken-gold", "Broken Jewellery Instead?"]],
      },
      s2: {
        h2: { pre: "What ", em: "Scrap Gold", post: " Do We Buy?" },
        sub: "Loose, mixed and damaged gold in any form — grouped and tested openly at the counter.",
        cards: [
          GOLD_CARDS[1], GOLD_CARDS[4], GOLD_CARDS[5], GOLD_CARDS[0], GOLD_CARDS[2], GOLD_CARDS[3],
        ],
      },
      s3: goldValueS3(
        { pre: "How ", em: "Mixed Scrap", post: " Is Priced" },
        "Mixed scrap is handled openly: similar pieces are grouped, representative items from each group are tested in front of you, and each group is weighed. You see every reading and every weight before you accept anything."
      ),
      s4: testingS4(
        { pre: "Every Group Tested ", em: "in Front of You", post: "" },
        [
          "The German Karat Meter reads the actual metal composition of each group — including dental gold and unhallmarked pieces — so you are paid for the gold percentage your scrap actually contains.",
          "Nothing is melted or taken inside for testing. The readings, weights and calculation all happen at the counter, and the scrap goes home with you if the figure doesn't suit you.",
        ],
        [["coded-btn", "/contact", "Get Your Scrap Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]]
      ),
      s5: {
        h2: { pre: "Sell Scrap Gold in ", em: "3 Simple Steps", post: "" },
        sub: "Bring the lot as it is — sorting and testing happen openly at the counter.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "sell-silver": {
    formOptions: ["Silver Jewellery", "Silver Utensils & Articles", "Silver Coins", "Silver Bars", "Other"],
    hero: {
      tag: "CASH FOR SILVER",
      h1: { pre: "Cash for", gold: "Silver", post: "in Delhi" },
      slogan: "Weighed in Front of You. Paid the Same Visit.",
      description: "Silver jewellery, utensils, pooja articles and coins weighed in front of you, valued by silver content at the day's silver rate, and paid in the same visit.",
      bg: "/images/photo-silver.webp",
      features: [[IC.scan, "Silver Purity Checked"], [IC.scale, "Transparent Valuation"], [IC.bolt, "Instant Payment"]],
      trust: [
        [IC.shield, "Free Silver Testing", "Purity grade checked at counter"],
        [IC.scale, "Fair & Transparent Pricing", "Based on today's silver rate"],
        [IC.wallet, "Instant Payment", "Cash, Cheque or Bank Transfer"],
        [IC.gem, "No Obligation to Sell", "Get a free valuation first"],
      ],
    },
    sections: {
      s1: {
        photo: ["/images/photo-silver.webp", "650", "730", "Silver bars, silver jewellery and cash on blue velvet"],
        h2: { pre: "Turn Unused Silver Into ", em: "Money", post: "" },
        paras: [
          "Bharat Gold Buyer buys silver in all its common forms: jewellery, utensils, pooja articles, coins and gift items. Each item is weighed in front of you and valued by its silver content at the day's silver rate, with the calculation explained before you decide.",
          "Tarnished or blackened silver is not worth less — tarnish is surface oxidation only, and the silver underneath is unchanged. Broken silver items are likewise valued by content and weight, not condition.",
        ],
        checks: ["Free Valuation", "Tarnished Silver Accepted"],
        actions: [["coded-btn", "/contact", "Get Free Silver Valuation"], ["coded-link", "/silver-buyer-in-delhi", "Silver Buyer Guide"]],
      },
      s2: {
        h2: { pre: "What ", em: "Silver", post: " Do We Buy?" },
        sub: "From sterling jewellery to household utensils and coins — valued by actual silver content.",
        cards: [
          ["/images/photo-silver.webp", "Silver bars and silver jewellery with cash", "Silver Jewellery & Bars", "Bangles, chains, anklets, rings and silver bars."],
          ["/images/service-silver.webp", "Silver articles and jewellery arranged with cash", "Utensils & Pooja Articles", "Glasses, plates, bowls, lamps, idols and pooja sets."],
          ["/images/photo-coins.webp", "Gold and silver coins with cash", "Silver Coins", "Investment, temple and commemorative silver coins."],
          ["/images/coded-step2.webp", "Weighing valuables on a certified scale at the counter", "Weighed in Front of You", "Every item weighed at the counter, piece by piece."],
          ["/images/coded-step1.webp", "Customer visiting Bharat Gold Buyer branch", "Complete Sets Welcome", "Full utensil and pooja sets valued item by item."],
          ["/images/coded-step3.webp", "Customer receiving payment after selling", "Paid in the Same Visit", "Cash, cheque or bank transfer with a receipt."],
        ],
      },
      s3: {
        h2: { pre: "How Do We Determine the ", em: "Value of Your Silver?", post: "" },
        para: "Silver is valued by content: tested purity grade, net weight and the day's silver rate. Sterling (925), 900 and 800 grades are all accepted — the grade simply decides the per-gram figure, and you see which grade your item was valued at.",
        points: [
          ["gem", "Silver Purity", "Grade checked at the counter — 999, 925, 900 or 800."],
          ["scale", "Net Silver Weight", "Weighed in front of you, piece by piece."],
          ["chart", "Current Silver Rate", "Valuation reflects the applicable day's rate."],
        ],
        calc: "silver",
      },
      s4: {
        h2: { pre: "Purity Grades, ", em: "Explained Openly", post: "" },
        paras: [
          "Most household silver carries no hallmark. We check the purity grade at the counter and value each item by its actual silver content, so a sterling piece and a lower-grade article are never priced as if they were the same.",
          "You watch the weighing and hear the grade and rate before any figure is finalised. Testing and valuation are free, and there is no obligation to sell.",
        ],
        iconlist: [["target", "Purity Grade Checked"], ["users", "Weighing in Your Presence"], ["tag", "Free Silver Valuation"]],
        actions: [["coded-btn", "/contact", "Get Your Silver Valued"], ["coded-link", "/silver-buyer-in-delhi", "How Silver Is Valued"]],
        photo: ["/images/service-silver.webp", "764", "754", "Silver articles and jewellery with cash", "Silver items we buy"],
      },
      s5: {
        h2: { pre: "Sell Your Silver in ", em: "3 Simple Steps", post: "" },
        sub: "Tarnished, broken or complete sets — bring silver exactly as it is.",
        steps: steps(
          "Bring your silver items and valid identification to our South Extension branch.",
          "We check the purity grade and weigh each item, then explain the offer at the day's silver rate.",
          "Accept the offer, complete the required verification and receive your payment."
        ),
        ctas: ctas("Get Free Silver Valuation"),
      },
    },
  },

  "sell-diamonds": {
    formOptions: ["Diamond Ring / Solitaire", "Diamond Earrings", "Diamond Pendant / Necklace", "Diamond Bracelet / Bangle", "Loose Diamond", "Other"],
    hero: {
      tag: "CASH FOR DIAMOND",
      h1: { pre: "Cash for", gold: "Diamond", post: "in Delhi" },
      slogan: "Stone and Setting — Both Valued, Both Paid.",
      description: "Diamond rings, solitaires and set jewellery evaluated carefully by trained staff — and the gold setting tested, weighed and added to your offer.",
      bg: "/images/photo-diamond.webp",
      features: [[IC.gem, "Careful Diamond Evaluation"], [IC.scale, "Setting Valued Separately"], [IC.bolt, "Instant Payment"]],
      trust: [
        [IC.shield, "Free Diamond Evaluation", "Grading explained to you"],
        [IC.scale, "Fair & Transparent Pricing", "Stone and metal shown separately"],
        [IC.wallet, "Instant Payment", "Cash, Cheque or Bank Transfer"],
        [IC.gem, "No Obligation to Sell", "Get a free valuation first"],
      ],
    },
    sections: {
      s1: {
        photo: ["/images/photo-diamond.webp", "650", "730", "Loose diamonds and cash on blue velvet"],
        h2: { pre: "Diamond Jewellery, Valued ", em: "Stone by Stone", post: "" },
        paras: [
          "A diamond's value rests on its cut, colour, clarity and carat weight. At Bharat Gold Buyer, trained staff evaluate each stone carefully and explain the grading to you, so you understand what your diamond is and why it is valued as it is.",
          "A certificate helps the evaluation, but uncertified diamonds are accepted and graded in the same way. Evaluation is free and there is no obligation to sell.",
        ],
        checks: ["Free Evaluation", "Certified & Uncertified Accepted"],
        actions: [["coded-btn", "/contact", "Get Free Diamond Valuation"], ["coded-link", "/diamond-buyer-in-delhi", "Diamond Buyer Guide"]],
      },
      s2: {
        h2: { pre: "What ", em: "Diamonds", post: " Do We Buy?" },
        sub: "Solitaires to complete sets — every stone graded, every setting weighed and added.",
        cards: [
          ["/images/photo-diamond.webp", "Loose diamonds with cash", "Loose Diamonds & Solitaires", "Single stones evaluated on the 4Cs."],
          ["/images/service-diamond.webp", "Diamond jewellery with cash", "Diamond Rings & Sets", "Rings, earrings, pendants and bracelets."],
          ["/images/coded-card1.webp", "Gold jewellery set with necklace and rings", "Gold Settings Valued Separately", "The metal is tested, weighed and added to the offer."],
          ["/images/coded-s1.webp", "Expert examining jewellery with a loupe", "Trained Staff Evaluation", "Grading explained in plain words at the counter."],
          ["/images/coded-step2.webp", "Weighing valuables on a certified scale at the counter", "Setting Weighed in Front of You", "Gold weight and purity shown on screen."],
          ["/images/coded-step3.webp", "Customer receiving payment after selling", "Paid in the Same Visit", "Cash, cheque or bank transfer with a receipt."],
        ],
      },
      s3: {
        h2: { pre: "How Diamond ", em: "Resale Value", post: " Is Decided" },
        para: "Resale value follows the 4Cs — cut, colour, clarity and carat — judged against current demand for that grade and size. The gold or platinum setting is then tested, weighed and added, so both figures are included in your offer.",
        points: [
          ["gem", "The 4Cs", "Cut, colour, clarity and carat assessed stone by stone."],
          ["scale", "Setting Metal", "Gold tested on the Karat Meter and weighed separately."],
          ["chart", "Current Demand", "Valuation reflects today's market for the grade."],
        ],
        calc: null,
        photo: ["/images/service-diamond.webp", "764", "754", "Diamond jewellery arranged with cash", "Diamond jewellery we buy"],
      },
      s4: {
        h2: { pre: "Grading You Can ", em: "Follow", post: ", Not Just Accept" },
        paras: [
          "Our staff explain the grading of your stone — what the cut, colour and clarity mean for its value — before any figure is finalised. If you have a certificate, bring it; it speeds up confirmation, but its absence never blocks an evaluation.",
          "The setting metal is tested on the German Karat Meter in front of you, so the gold part of the offer is arithmetic you can verify, added openly to the diamond figure.",
        ],
        iconlist: [["target", "4Cs Grading Explained"], ["users", "Evaluation in Your Presence"], ["tag", "Free Diamond Valuation"]],
        actions: [["coded-btn", "/contact", "Get Your Diamond Valued"], ["coded-link", "/diamond-buyer-in-delhi", "How Resale Value Works"]],
        photo: ["/images/coded-s1.webp", "764", "754", "Expert examining jewellery with a loupe", "Careful in-person evaluation"],
      },
      s5: {
        h2: { pre: "Sell Your Diamond in ", em: "3 Simple Steps", post: "" },
        sub: "Bring the piece and its certificate if you have one — uncertified stones are welcome too.",
        steps: steps(
          "Bring your diamond jewellery and valid identification to our South Extension branch.",
          "We grade the stone, test and weigh the setting, then explain both figures.",
          "Accept the offer, complete the required verification and receive your payment."
        ),
        ctas: ctas("Get Free Diamond Valuation"),
      },
    },
  },

  "sell-coins": {
    formOptions: ["Gold Coins", "Silver Coins", "Gold Bars", "Silver Bars", "Other"],
    hero: {
      tag: "GOLD & SILVER COINS BOUGHT",
      h1: { pre: "Sell", gold: "Gold & Silver Coins", post: "in Delhi" },
      slogan: "Weight, Purity, Rate — Shown to You.",
      description: "Investment, temple and commemorative coins and bars valued by weight, tested purity and the day's market rate — in front of you, paid in the same visit.",
      bg: "/images/photo-coins.webp",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/photo-coins.webp", "650", "730", "Gold and silver coins with cash"],
        h2: { pre: "Coins Are the ", em: "Simplest", post: " Gold to Value Honestly" },
        paras: [
          "Weight, purity and the day's rate decide a coin's figure, and all three are shown to you. Sealed packing and bills help, but loose coins and bars are accepted after a free purity test at the counter.",
          "Temple and commemorative coins are valued on their metal content in the same way as investment coins. Plated coins will be tested free and we will tell you honestly what they are.",
        ],
        checks: ["Loose Coins Accepted", "Free Purity Test"],
        actions: [["coded-btn", "/contact", "Get Free Coin Valuation"], ["coded-link", "/gold-coin-buyer-in-delhi", "Gold Coin Buyer Guide"]],
      },
      s2: {
        h2: { pre: "What ", em: "Coins & Bars", post: " Do We Buy?" },
        sub: "Bank, temple, commemorative and investment pieces — valued on metal content.",
        cards: [
          ["/images/coded-card3.webp", "Gold coins and gold bars", "Gold Coins & Bars", "24K and 22K coins and bars of all weights."],
          ["/images/photo-coins.webp", "Gold and silver coins with cash", "Silver Coins", "Silver coins valued by content and weight."],
          ["/images/service-coins.webp", "Coins and cash arranged together", "Temple & Commemorative Coins", "Valued on metal content, like investment coins."],
          ["/images/coded-card5.webp", "Gold bangle and ring examined with a magnifier", "Loose & Unpacked Coins", "No packing or bill needed — tested free."],
          ["/images/coded-step2.webp", "Weighing valuables on a certified scale at the counter", "Weighed in Front of You", "Every coin weighed at the counter."],
          ["/images/coded-step3.webp", "Customer receiving payment after selling", "Paid in the Same Visit", "Cash, cheque or bank transfer with a receipt."],
        ],
      },
      s3: goldValueS3(
        { pre: "How ", em: "Coin Value", post: " Is Calculated" },
        "Most gold coins are struck at 24K (99.9%) or 22K (91.6%) — but the German Karat Meter still confirms every coin on screen before we quote, so you never have to trust a stamp or a packet."
      ),
      s4: testingS4(
        { pre: "Every Coin ", em: "Confirmed", post: " on Screen" },
        [
          "Sealed bank packing and purchase bills are helpful, but loose coins are accepted in exactly the same way after the free test. Silver coins are graded and weighed by content at the same counter.",
          "If a coin turns out to be plated, the test will show it and we will tell you honestly — the test is free either way, and there is no obligation to sell.",
        ],
        [["coded-btn", "/contact", "Get Your Coins Tested"], ["coded-link", "/gold-coin-buyer-in-delhi", "How Coins Are Graded"]]
      ),
      s5: {
        h2: { pre: "Sell Your Coins in ", em: "3 Simple Steps", post: "" },
        sub: "A single coin or a full collection — no minimum quantity.",
        steps: steps(
          "Bring your coins or bars and valid identification to our South Extension branch.",
          "We test purity and weigh each piece, then explain the offer at the day's rate.",
          "Accept the offer, complete the required verification and receive your payment."
        ),
        ctas: ctas("Get Free Coin Valuation"),
      },
    },
  },

  "release-pledged-gold": {
    formOptions: ["Pledged Gold Release", "Gold Jewellery", "Gold Coins", "Other"],
    hero: {
      tag: "RELEASE PLEDGED GOLD",
      h1: { pre: "Release", gold: "Pledged Gold", post: "in Delhi" },
      slogan: "Settle the Loan. Keep the Difference.",
      description: "Gold pledged with a bank, NBFC or financier? We help you settle the loan, release the gold and keep the difference between its value and the dues.",
      features: [[IC.unlock, "Loan Settlement Help"], [IC.scale, "Transparent Valuation"], [IC.bolt, "Payment in One Visit"]],
      trust: [
        [IC.shield, "Free Valuation First", "Know the figures before deciding"],
        [IC.scale, "Fair & Transparent Pricing", "Based on today's market rate"],
        [IC.wallet, "Difference Paid to You", "Cash, Cheque or Bank Transfer"],
        [IC.gem, "No Obligation", "Honest advice, even if not releasing"],
      ],
    },
    sections: {
      s1: {
        photo: ["/images/coded-card4.webp", "650", "730", "Gold bangles kept in a box"],
        h2: { pre: "Stop the Interest. ", em: "Keep the Difference.", post: "" },
        paras: [
          "When gold sits in a loan, interest keeps growing while the gold earns nothing. If the gold's value today is more than the loan dues, releasing it and selling it can leave you with money in hand instead of a growing liability.",
          "It also removes the risk of losing the gold entirely if the loan goes unpaid. We calculate the figures with you first — free — so you can see whether releasing actually benefits you.",
        ],
        checks: ["Free Figures First", "No Obligation"],
        actions: [["coded-btn", "/contact", "Discuss Your Pledged Gold"], ["coded-link", "/process", "Learn How It Works"]],
      },
      s2: {
        h2: { pre: "What ", em: "Pledged Gold", post: " Can We Help Release?" },
        sub: "Bank, NBFC and financier pledges — bring the loan receipt and we plan the release with you.",
        cards: [
          ["/images/coded-card1.webp", "Old gold jewellery set with necklace and rings", "Pledged Jewellery Sets", "Necklaces, bangles and complete pledged sets."],
          ["/images/coded-card3.webp", "Gold coins and gold bars", "Pledged Coins & Bars", "Investment gold held against a loan."],
          ["/images/coded-card4.webp", "Inherited antique gold bangles in a box", "Family Gold in a Loan", "Inherited pieces pledged in difficult times."],
          ["/images/coded-card2.webp", "Broken gold chain and earring", "Damaged Pledged Pieces", "Condition doesn't change the metal value."],
          ["/images/coded-step1.webp", "Customer visiting Bharat Gold Buyer branch", "Bank & NBFC Loans", "Settlement planned around the lender's process."],
          ["/images/coded-step3.webp", "Customer receiving payment after selling", "Difference Paid to You", "Value minus dues, paid with a receipt."],
        ],
      },
      s3: goldValueS3(
        { pre: "Release Only If the ", em: "Maths Works", post: "" },
        "We value the pledged gold at the day's rate and set it against the lender's confirmed dues. If the loan amount is more than the gold's value, releasing may not benefit you — and we will tell you that clearly."
      ),
      s4: {
        h2: { pre: "How the ", em: "Release", post: " Works" },
        paras: [
          "Bring your loan receipt or pawn ticket and one photo ID. We calculate the gold's value, work with the settlement figure the lender confirms, help you settle and release the gold, and buy it from you — you keep the difference.",
          "Please note: we help you settle a loan you already have — we do not offer loans or financial advice. Many gold loans can be settled and released the same day; call us first and we'll plan it with you.",
        ],
        iconlist: [["target", "Figures Calculated Free"], ["users", "Planned With You"], ["tag", "No Charge for Advice"]],
        actions: [["coded-btn", "/contact", "Plan My Release"], ["coded-link", "/gold-valuation", "Free Gold Valuation"]],
        photo: ["/images/coded-s4.webp", "764", "754", "Gold purity testing with a Karat Meter machine", "Illustrative testing equipment"],
      },
      s5: {
        h2: { pre: "Release Pledged Gold in ", em: "3 Simple Steps", post: "" },
        sub: "From loan receipt to money in hand, planned with you at every step.",
        steps: steps(
          "Bring your loan receipt or pawn ticket and valid identification to our branch.",
          "We value the gold, confirm the dues with the lender and help you settle and release it.",
          "We buy the released gold and pay you the difference, with a proper receipt."
        ),
        ctas: ctas("Discuss Your Pledged Gold"),
      },
    },
  },

  "best-gold-buyer-in-delhi": {
    formOptions: ["Gold Jewellery", "Silver Items", "Diamond Jewellery", "Gold / Silver Coins", "Other"],
    hero: {
      tag: "JUDGE THE PROCESS, NOT THE CLAIM",
      h1: { pre: "", gold: "Best Gold Buyer", post: "in Delhi" },
      slogan: "Every Number Shown to You.",
      description: "Every buyer in Delhi claims to be the best. Judge any buyer — including us — on verifiable process: machine testing, open rates and documented payment.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-s1.webp", "650", "730", "Gold expert examining a gold bangle with a loupe"],
        h2: { pre: "What ", em: "'Best'", post: " Should Actually Mean" },
        paras: [
          "We will not ask you to take our word for being the best gold buyer in Delhi — and you should be suspicious of anyone who does. Judge process instead: machine purity testing in front of you, weighing at the counter, the day's rate stated openly, payment in the same visit, documentation for every sale.",
          "A buyer who does all of that has earned the word 'best' in the only way that matters — in figures you can verify yourself.",
        ],
        checks: ["Verifiable Process", "Free Valuation, No Obligation"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/why-choose-us", "Why Choose Us"]],
      },
      s2: {
        h2: { pre: "What We ", em: "Buy", post: " — and How" },
        sub: "Gold, silver, diamonds and coins, each valued by its own honest method at one counter.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "Compare Us — ", em: "Please", post: "" },
        "Get a free valuation from us, note your exact purity and weight, and compare the final payable amount at any other Delhi buyer the same day. We are comfortable being compared because every number behind our offer is shown to you."
      ),
      s4: testingS4(
        { pre: "The Test That ", em: "Decides", post: " Your Price" },
        [
          "Purity is the single biggest factor in your payout. Our German Karat Meter measures exact metal composition on screen, non-destructively — where the old touchstone method only estimates, while scratching your jewellery.",
          "With exact purity, an accurate weight and the day's rate stated openly, the offer becomes arithmetic you can check on your own phone.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]]
      ),
      s5: {
        h2: { pre: "Sell With Confidence in ", em: "3 Simple Steps", post: "" },
        sub: "One established South Extension branch, open all 7 days.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "old-gold-buyer-in-delhi": {
    formOptions: ["Old Gold Jewellery", "Inherited Gold", "Old Gold Set", "Gold Coins", "Other"],
    hero: {
      tag: "OLD GOLD BUYER IN DELHI",
      h1: { pre: "", gold: "Old Gold Buyer", post: "in Delhi" },
      slogan: "Full Metal Value, Whatever Its Age.",
      description: "Inherited sets, out-of-fashion designs and decades-old jewellery valued by tested purity and weight — never by age, with or without bill or hallmark.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-card4.webp", "650", "730", "Inherited antique gold bangles in a box"],
        h2: { pre: "Old Gold, ", em: "New Arithmetic", post: "" },
        paras: [
          "Gold bought decades ago was purchased at a fraction of today's rate, so old family jewellery is often worth far more than its owners expect. Its value today is simple: tested purity × weight × today's market rate.",
          "Age and design do not reduce metal value — an old 22K piece is paid at the same per-gram rate as a new one.",
        ],
        checks: ["No Bill Needed", "Free Valuation, No Obligation"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/sell-inherited-gold", "Selling Inherited Gold?"]],
      },
      s2: {
        h2: { pre: "What ", em: "Old Gold", post: " Do We Buy?" },
        sub: "Inherited, antique and out-of-fashion pieces — valued on gold content alone.",
        cards: [GOLD_CARDS[3], GOLD_CARDS[0], GOLD_CARDS[4], GOLD_CARDS[5], GOLD_CARDS[1], GOLD_CARDS[2]],
      },
      s3: goldValueS3(
        { pre: "How ", em: "Old Gold", post: " Is Valued" },
        "Stones and mixed pieces are handled openly: the gold is tested and weighed, set diamonds are evaluated separately and added, and non-gold parts are explained — never buried in an unexplained deduction."
      ),
      s4: testingS4(
        { pre: "No Bill? No Hallmark? ", em: "Still Sellable", post: "" },
        [
          "Most inherited gold has neither a bill nor a readable hallmark. That is normal. The German Karat Meter measures the actual purity in front of you, so paperwork does not decide your price.",
          "Bring one photo ID — and PAN if the sale may cross ₹2 lakh — and we handle the rest, piece by piece, so the whole family can follow the figures.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/sell-old-gold", "Sell Old Gold Service"]]
      ),
      s5: {
        h2: { pre: "Sell Old Gold in ", em: "3 Simple Steps", post: "" },
        sub: "Take the figures home and discuss them first if you prefer — no obligation.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "where-to-sell-gold": {
    formOptions: ["Gold Jewellery", "Silver Items", "Diamond Jewellery", "Gold / Silver Coins", "Other"],
    hero: {
      tag: "HOW & WHERE TO SELL GOLD",
      h1: { pre: "How & Where to Sell", gold: "Gold", post: "in Delhi" },
      slogan: "Compare the Method, Not the Slogan.",
      description: "How to sell gold step by step, and where to sell it for a fair value — jeweller vs bank vs online vs dedicated buyer, compared honestly.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-step1.webp", "650", "730", "Customer visiting Bharat Gold Buyer branch"],
        h2: { pre: "Where You Sell Decides ", em: "What You Get", post: "" },
        paras: [
          "Jewellers suit exchange into new jewellery, but buy-back is a side line and often carries making-charge and wastage deductions. Banks lend against gold; they are not fair-value buyers of it. Online buyers ask you to surrender your gold before the final price is fixed.",
          "A dedicated gold buyer with machine testing, live-rate valuation and instant documented payment gives the most verifiable result for an outright sale.",
        ],
        checks: ["Honest Comparison", "Seller's Checklist Below"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/gold-buyer-near-me", "Choosing a Nearby Buyer"]],
      },
      s2: {
        h2: { pre: "What You Can ", em: "Sell", post: " at Our Branch" },
        sub: "Gold in every form — and silver, diamonds and coins at the same counter.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "Check Any Offer With ", em: "Simple Arithmetic", post: "" },
        "Pure weight × the day's rate is the whole formula. Get your purity machine-tested free, note the karat and net weight, and you can verify any buyer's calculation — including ours — on your own phone."
      ),
      s4: testingS4(
        { pre: "Step One Is Always the ", em: "Test", post: "" },
        [
          "Gather the pieces and one photo ID, then get the purity machine-tested free. The German Karat Meter reading and the counter weight are the two numbers every honest offer is built on.",
          "Compare one more buyer if you wish — the same day, since rates move — then accept, complete documentation and take payment in the same visit with your receipt.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/process", "How It Works"]]
      ),
      s5: {
        h2: { pre: "How to Sell Gold in ", em: "3 Simple Steps", post: "" },
        sub: "At our South Extension branch the whole process takes one short visit.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "safe-place-to-sell-gold": {
    formOptions: ["Gold Jewellery", "Silver Items", "Diamond Jewellery", "Gold / Silver Coins", "Other"],
    hero: {
      tag: "SAFE PLACE TO SELL GOLD",
      h1: { pre: "Safe Place to Sell", gold: "Gold", post: "in Delhi" },
      slogan: "Fixed Branch. Documented Payment.",
      description: "A fixed, established South Extension branch, testing done in front of you, traceable payment options and a receipt for every sale.",
      features: [[IC.shield, "Established Branch"], [IC.doc, "Documented Payment"], [IC.bolt, "Instant Payment"]],
      trust: [
        [IC.pin, "Fixed Published Address", "Wazir Nagar, South Extension"],
        [IC.shield, "Testing in Front of You", "Nothing taken inside"],
        [IC.wallet, "Traceable Payment", "Bank transfer for larger amounts"],
        [IC.gem, "No Obligation to Sell", "Take your time, no pressure"],
      ],
    },
    sections: {
      s1: {
        photo: ["/images/coded-step1.webp", "650", "730", "Customer visiting Bharat Gold Buyer branch"],
        h2: { pre: "Safety Is a ", em: "Chain", post: " — Every Link Matters" },
        paras: [
          "A fixed branch you can revisit, staff who test in front of you rather than out of sight, documentation that records the transaction, and payment you can trace. Break any link — an unnamed buyer, testing 'inside', cash with no receipt — and the risk lands on you.",
          "Bharat Gold Buyer operates from a fixed branch at Wazir Nagar, South Extension — the same address published on this website and our Google listing.",
        ],
        checks: ["Established High-Street Branch", "Receipt for Every Sale"],
        actions: [["coded-btn", "/contact", "Visit Our Branch"], ["coded-link", "/our-locations", "Branch & Directions"]],
      },
      s2: {
        h2: { pre: "What You Can Sell ", em: "Safely", post: " Here" },
        sub: "Gold, silver, diamonds and coins — every sale documented, every payment receipted.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "Transparent Figures Are Part of ", em: "Safety", post: "" },
        "A safe sale is also a verifiable one: purity on screen, weight at the counter, the day's rate stated openly and the calculation explained line by line before you decide."
      ),
      s4: {
        h2: { pre: "Testing and Weighing ", em: "in Front of You", post: "" },
        paras: [
          "Nothing is taken inside. The German Karat Meter test and the weighing happen at the counter while you watch, and every sale is documented with a receipt recording the items, purity, weight and amount.",
          "For larger amounts we recommend bank transfer, so the money reaches your account directly and you carry no cash at all. The transfer is always initiated in front of you.",
        ],
        iconlist: [["shield", "Fixed Published Address"], ["users", "Testing in Your Presence"], ["tag", "Receipt for Every Sale"]],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/gold-buyer-near-me", "Red Flags to Avoid"]],
        photo: ["/images/coded-s4.webp", "764", "754", "Gold purity testing with a Karat Meter machine", "Illustrative testing equipment"],
      },
      s5: {
        h2: { pre: "Sell Safely in ", em: "3 Simple Steps", post: "" },
        sub: "Published timings, an established location and a no-obligation process — designed for your comfort.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "cash-for-gold-in-south-delhi": {
    formOptions: ["Gold Jewellery", "Broken Gold", "Old / Inherited Gold", "Gold Coins", "Other"],
    hero: {
      tag: "CASH FOR GOLD IN SOUTH DELHI",
      h1: { pre: "Cash for", gold: "Gold", post: "in South Delhi" },
      slogan: "One Branch in South Extension. Serving All of South Delhi.",
      description: "Cash for gold in South Delhi with the valuation done in front of you: Karat Meter purity, counter weighing, the day's rate and payment in the same visit.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-s1.webp", "650", "730", "Gold expert examining a gold bangle with a loupe"],
        h2: { pre: "Cash for Gold, Without the ", em: "Guesswork", post: "" },
        paras: [
          "South Delhi has no shortage of buyers offering cash for gold — the difference is how the number is produced. At Bharat Gold Buyer, South Extension, purity is machine-tested in front of you, weight is taken at the counter, and the day's market rate is applied with the calculation shown.",
          "The cash figure you accept is one you have verified yourself — and testing is free whether you sell or not.",
        ],
        checks: ["Free Testing & Valuation", "No Obligation to Sell"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/cash-for-gold", "Cash for Gold Service"]],
      },
      s2: {
        h2: { pre: "What ", em: "Gold", post: " South Delhi Sells Here" },
        sub: "From Lajpat Nagar to Saket, Hauz Khas to Kalkaji — one established branch serves the whole area.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "How Your ", em: "Cash Figure", post: " Is Worked Out" },
        "Tested purity × net weight × the day's rate. On acceptance, choose cash at the counter, a cheque, or a bank transfer initiated in front of you — every payment with proper documentation and a receipt."
      ),
      s4: testingS4(
        { pre: "One Branch, ", em: "Honestly Stated", post: "" },
        [
          "We don't pretend to have a shop in each South Delhi locality. We have one established branch at Wazir Nagar, South Extension, close to the South Extension metro station (Pink Line), open all 7 days, 10 AM – 8 PM.",
          "Customers travel to us from Lajpat Nagar, Greater Kailash, Defence Colony, Saket, Hauz Khas, Kalkaji, Malviya Nagar and Kotla Mubarakpur — because the method is worth the short trip.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/our-locations", "Branch & Directions"]]
      ),
      s5: {
        h2: { pre: "Cash for Gold in ", em: "3 Simple Steps", post: "" },
        sub: "One short visit to South Extension, start to finish.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "sell-gold-jewellery-in-south-delhi": {
    formOptions: ["Gold Necklace / Set", "Gold Bangles", "Gold Chain", "Gold Rings / Earrings", "Other"],
    hero: {
      tag: "SELL GOLD JEWELLERY IN SOUTH DELHI",
      h1: { pre: "Sell", gold: "Gold Jewellery", post: "in South Delhi" },
      slogan: "Every Piece Tested. Every Figure Shown.",
      description: "Necklaces, bangles, chains, rings and complete sets machine-tested, weighed in front of you and valued at the day's rate at our South Extension branch.",
      features: F_GOLD, trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-card1.webp", "650", "730", "Old gold jewellery set with necklace and rings"],
        h2: { pre: "Every Kind of ", em: "Gold Jewellery", post: "" },
        paras: [
          "Necklaces, bangles, chains, rings, earrings, bracelets and complete bridal sets — new, old or broken, hallmarked or not, with a bill or without one.",
          "Jewellery is paid by its metal: tested purity × weight × the day's market rate. Design and making charges belong to the buying price you once paid; the selling value is the gold itself, plus separate value for any set diamonds.",
        ],
        checks: ["Sets & Single Pieces", "Free Valuation, No Obligation"],
        actions: [["coded-btn", "/contact", "Get Free Gold Valuation"], ["coded-link", "/sell-gold", "Cash Against Gold"]],
      },
      s2: {
        h2: { pre: "What ", em: "Jewellery", post: " Do We Buy?" },
        sub: "Complete sets and single pieces alike — valued piece by piece in front of you.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "Sets, Stones and ", em: "Mixed Pieces", post: "" },
        "For sets and stone-studded pieces, the gold is tested and weighed, set diamonds are evaluated separately and added, and non-gold parts are explained openly — never buried in an unexplained deduction."
      ),
      s4: testingS4(
        { pre: "One Visit, ", em: "Start to Finish", post: "" },
        [
          "Walk into our South Extension branch with your jewellery and one photo ID. Free German Karat Meter testing shows the exact purity of each piece on screen, without scratching or damaging it.",
          "If you accept the valuation, payment by cash, cheque or bank transfer is completed in the same visit, with a proper receipt.",
        ],
        [["coded-btn", "/contact", "Get Your Jewellery Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]]
      ),
      s5: {
        h2: { pre: "Sell Your Jewellery in ", em: "3 Simple Steps", post: "" },
        sub: "Bring the set as it is — piece-by-piece figures you can follow.",
        steps: GOLD_STEPS, ctas: ctas("Get Free Gold Valuation"),
      },
    },
  },

  "gold-purity-testing": {
    formOptions: ["Gold Purity Testing", "Gold Valuation", "Gold Jewellery", "Silver Items", "Other"],
    hero: {
      tag: "FREE GOLD PURITY TESTING",
      h1: { pre: "", gold: "Gold Purity Testing", post: "in Delhi" },
      slogan: "Exact Karat on Screen. Zero Damage.",
      description: "Free gold purity testing in South Delhi — German Karat Meter, exact karat on screen, zero damage to your jewellery and no obligation to sell.",
      bg: "/images/blog-9-2.webp",
      features: [[IC.scan, "German Karat Meter Testing"], [IC.shield, "Non-Destructive Test"], [IC.tag, "Free, No Obligation"]],
      trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/blog-9-2.webp", "650", "730", "German Karat Meter testing a gold bangle"],
        h2: { pre: "Why the Test Method ", em: "Decides Your Price", post: "" },
        paras: [
          "Purity is the single biggest factor in your payout, and the old touchstone-and-acid method only estimates it — while scratching your jewellery. Our German Karat Meter measures the exact metal composition and displays it, for example 22K = 91.6%.",
          "Your jewellery is completely undamaged by the test and returned exactly as brought if you choose not to sell.",
        ],
        checks: ["Completely Free", "Zero Damage to Jewellery"],
        actions: [["coded-btn", "/contact", "Get Your Gold Tested Free"], ["coded-link", "/blog-german-karat-meter-vs-old-purity-test", "Karat Meter vs Touchstone"]],
      },
      s2: {
        h2: { pre: "What Can Be ", em: "Tested", post: "?" },
        sub: "Hallmarked or not, old or new — if it contains gold, the machine can read it.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "What the Test ", em: "Tells You", post: "" },
        "The reading shows the karat and the percentage of gold and alloy metals in the piece. With exact purity and an accurate weight, valuation becomes simple arithmetic at the day's rate — even if you sell elsewhere later, you leave knowing exactly what you hold."
      ),
      s4: testingS4(
        { pre: "Free, in Front of You, ", em: "No Obligation", post: "" },
        [
          "Testing at our South Extension branch is completely free — a single piece or a full set. There is no charge and no pressure; the number is yours to think over.",
          "Unhallmarked and inherited pieces are exactly what the machine is for: the reading shows actual metal composition whether or not a stamp exists.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested Free"], ["coded-link", "/gold-valuation", "Free Gold Valuation"]],
        ["/images/coded-s4.webp", "764", "754", "Gold purity testing with a Karat Meter machine", "Illustrative testing equipment"]
      ),
      s5: {
        h2: { pre: "Get Tested in ", em: "3 Simple Steps", post: "" },
        sub: "Walk in any day — testing takes minutes and costs nothing.",
        steps: steps(
          "Bring your jewellery to our South Extension branch — no appointment needed.",
          "Watch the Karat Meter reading and weighing, and hear the valuation at the day's rate.",
          "Sell and get paid in the same visit — or take your jewellery and the figures home."
        ),
        ctas: ctas("Get Your Gold Tested Free"),
      },
    },
  },

  "gold-valuation": {
    formOptions: ["Gold Valuation", "Gold Purity Testing", "Diamond Valuation", "Silver Valuation", "Other"],
    hero: {
      tag: "FREE GOLD VALUATION",
      h1: { pre: "", gold: "Gold Valuation", post: "in Delhi" },
      slogan: "Know What You Hold. Decide in Your Time.",
      description: "Free jewellery valuation in South Delhi — Karat Meter purity, counter weighing and the day's rate, every figure shown to you, with no obligation to sell.",
      features: [[IC.scale, "Transparent Valuation"], [IC.scan, "German Karat Meter Testing"], [IC.tag, "Free, No Obligation"]],
      trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/coded-step2.webp", "650", "730", "Gold testing and valuation on a certified scale"],
        h2: { pre: "What the Free Evaluation ", em: "Includes", post: "" },
        paras: [
          "German Karat Meter purity testing, weighing at the counter in front of you, valuation at the day's market rate for gold and silver, and diamond assessment for diamond pieces — with a line-by-line explanation of the final figure.",
          "You leave with the numbers — purity, weight and value per piece — whether or not you sell.",
        ],
        checks: ["Piece-by-Piece Figures", "No Obligation to Sell"],
        actions: [["coded-btn", "/contact", "Get Free Valuation"], ["coded-link", "/gold-purity-testing", "Gold Purity Testing"]],
      },
      s2: {
        h2: { pre: "What Can Be ", em: "Valued", post: "?" },
        sub: "Gold, silver, diamonds and coins — one visit, every figure shown.",
        cards: [
          GOLD_CARDS[0], GOLD_CARDS[3],
          ["/images/photo-silver.webp", "Silver bars and silver jewellery with cash", "Silver Items", "Jewellery, utensils, articles and coins."],
          ["/images/photo-diamond.webp", "Loose diamonds with cash", "Diamond Jewellery", "Stones assessed on the 4Cs, setting added."],
          GOLD_CARDS[2], GOLD_CARDS[4],
        ],
      },
      s3: goldValueS3(
        { pre: "Valuation ", em: "Without Selling", post: "" },
        "Many customers value inherited jewellery for family division, for their own records, or simply to know what they hold before deciding anything. That is a perfectly good reason to visit — free, and with no obligation whatsoever."
      ),
      s4: testingS4(
        { pre: "How Long Does It ", em: "Take?", post: "" },
        [
          "A typical set of items takes a short single visit. Large collections take a little longer; calling ahead helps us keep time aside for you.",
          "Diamond pieces are assessed on the 4Cs by trained staff in the same evaluation, and the gold setting is tested and valued separately — both figures shown to you.",
        ],
        [["coded-btn", "/contact", "Get Free Valuation"], ["coded-link", "/gold-rate-today", "How the Rate Works"]]
      ),
      s5: {
        h2: { pre: "Get Valued in ", em: "3 Simple Steps", post: "" },
        sub: "Walk in any day, 10 AM – 8 PM — valuation is free.",
        steps: steps(
          "Bring your items to our South Extension branch — no appointment needed.",
          "Watch the purity testing and weighing, and hear each figure explained.",
          "Sell and get paid in the same visit — or take the figures home to decide."
        ),
        ctas: ctas("Get Free Valuation"),
      },
    },
  },

  "gold-rate-today": {
    formOptions: ["Gold Jewellery", "Gold Coins", "Silver Items", "Diamond Jewellery", "Other"],
    hero: {
      tag: "GOLD RATE TODAY",
      h1: { pre: "", gold: "Gold Rate Today", post: "in Delhi" },
      slogan: "The Formula Behind Every Fair Offer.",
      description: "Gold rates change every day, so we don't print a stale number here. Call for today's live buying rate — then verify any calculation with the formula below.",
      features: [[IC.chart, "Today's Rate on Call"], [IC.scale, "Transparent Calculation"], [IC.scan, "Free Purity Testing"]],
      trust: TRUST_GOLD,
    },
    sections: {
      s1: {
        photo: ["/images/gold-rate-chart.webp", "650", "730", "Chart showing gold's long-term price rise"],
        h2: { pre: "Why We Don't Publish a ", em: "Fixed Rate", post: " Here" },
        paras: [
          "The rate follows the international gold price and the rupee–dollar exchange rate, and moves daily — sometimes within the day. Any rate printed on a website would mislead someone within hours.",
          "An honest buyer states the day's rate at the counter, shows you the purity and weight, and lets you verify the multiplication yourself. Call us for today's live buying rate before you visit.",
        ],
        checks: ["Today's Rate on Call", "Formula Shown Below"],
        actions: [["coded-btn", "/contact", "Call for Today's Rate"], ["coded-link", "/gold-valuation", "Free Gold Valuation"]],
      },
      s2: {
        h2: { pre: "What the Rate ", em: "Applies To", post: "" },
        sub: "Every gold item is paid from the same day's rate — purity and weight do the rest.",
        cards: GOLD_CARDS,
      },
      s3: goldValueS3(
        { pre: "The ", em: "Formula", post: ", in Plain Words" },
        "Payout = net weight of pure gold × today's rate per gram of pure gold. Your item's weight is converted to pure-gold weight using its tested purity, and that pure weight is multiplied by the day's rate."
      ),
      s4: testingS4(
        { pre: "Purity Decides How Much of the Rate ", em: "You Get", post: "" },
        [
          "A 22K piece is 91.6% gold, an 18K piece 75% — so the same weight earns different amounts at the same day's rate. That is why exact machine testing matters more than any quoted rate.",
          "At our counter the German Karat Meter reading, the weight and the day's rate are all shown before the calculation, so you can verify the multiplication on your own phone.",
        ],
        [["coded-btn", "/contact", "Get Your Gold Tested"], ["coded-link", "/gold-purity-testing", "Learn About Gold Purity Testing"]]
      ),
      s5: {
        h2: { pre: "Sell at Today's Rate in ", em: "3 Simple Steps", post: "" },
        sub: "Call for the rate, visit for the test, decide with the figures in front of you.",
        steps: GOLD_STEPS, ctas: ctas("Call for Today's Rate"),
      },
    },
  },
};
