// Friday Beacon deals: Wearables (2 deals). Every deal was found
// and price-checked on 28 November 2026; see ../deals.js for the field
// guide and how the full list's order is assembled.
import { CHECKED_AT } from "./checked-at.js";

export const wearablesDeals = [
  {
    id: "apple-watch-12-amazon",
    product: "Apple Watch Series 12",
    title: "Apple Watch Series 12",
    store: "Amazon",
    category: "Wearables",
    price: 299,
    was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    checked: CHECKED_AT,
    source: "TalkingPretty Amazon Black Friday deals, 28 Nov 2026; The Shortcut, 28 Nov 2026",
    verdict: "solid",
    note: "From $299 — up to $100 off this year's watch.",
    evidence: "TalkingPretty lists the Watch Series 12 from $299; The Shortcut lists Target from $299.99 (was $399.99).",
    ends: "Cyber Monday, 30 Nov 2026"
  },
  {
    id: "airtag-2-amazon",
    product: "Apple AirTag 2",
    title: "Apple AirTag 2",
    store: "Amazon",
    category: "Wearables",
    price: 18,
    was: 29,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    checked: CHECKED_AT,
    source: "TalkingPretty Amazon Black Friday deals, 28 Nov 2026",
    verdict: "new-low",
    note: "Second-generation AirTags at a new low — $11 off.",
    evidence: "TalkingPretty reports AirTag 2 at $18, a new low.",
    ends: "Cyber Monday, 30 Nov 2026"
  },
];
