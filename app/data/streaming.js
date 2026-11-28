// Friday Beacon deals: Streaming (2 deals). Every deal was found
// and price-checked on 28 November 2026; see ../deals.js for the field
// guide and how the full list's order is assembled.
import { CHECKED_AT } from "./checked-at.js";

export const streamingDeals = [
  {
    id: "disney-hulu-bundle",
    product: "Disney+ & Hulu bundle (ad-supported)",
    title: "Disney+ & Hulu bundle (ad-supported, monthly)",
    store: "Hulu",
    category: "Streaming",
    price: 4.99,
    was: 12.99,
    url: "https://www.hulu.com/",
    checked: CHECKED_AT,
    source: "The Verge best deals, 27 Nov 2026; Medium / Rizzo shortlist, 26 Nov 2026",
    verdict: "strong",
    note: "62% off for 12 months — $96 saved over the year.",
    evidence: "The Verge lists $4.99 a month (was $12.99) for a year; the Rizzo shortlist confirms the same $4.99 price and $96 total saving.",
    ends: "Offer ends 30 Nov 2026"
  },
  {
    id: "hbo-max-basic",
    product: "HBO Max Basic (monthly, with ads)",
    title: "HBO Max Basic (monthly, with ads)",
    store: "HBO Max",
    category: "Streaming",
    price: 5.49,
    was: 10.99,
    url: "https://www.max.com/",
    checked: CHECKED_AT,
    source: "The Verge best deals, 27 Nov 2026; Medium / Rizzo shortlist, 26 Nov 2026",
    verdict: "strong",
    note: "Half price for a year of HBO's catalog.",
    evidence: "The Verge lists $5.49 a month (was $10.99) for 12 months; the Rizzo shortlist confirms $5.49 a month.",
    ends: "Offer ends 1 Dec 2026"
  },
];
