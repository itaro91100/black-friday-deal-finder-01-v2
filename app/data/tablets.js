// Friday Beacon deals: Tablets (3 deals). Every deal was found
// and price-checked on 28 November 2026; see ../deals.js for the field
// guide and how the full list's order is assembled.
import { CHECKED_AT } from "./checked-at.js";

export const tabletsDeals = [
  {
    id: "ipad-a16-target",
    product: "Apple iPad 11-inch (A16)",
    title: "Apple iPad 11-inch (A16)",
    store: "Target",
    category: "Tablets",
    price: 379.99,
    was: 449.99,
    url: "https://www.target.com/s?searchTerm=iPad+A16",
    checked: CHECKED_AT,
    source: "The Shortcut Black Friday deals, 28 Nov 2026; 20somethingfinance, 25 Nov 2026",
    verdict: "solid",
    note: "The sweet-spot tablet under $400 — $70 off.",
    evidence: "The Shortcut lists Target from $379.99 (was $449.99); 20somethingfinance reports Amazon at $379 (list $449).",
    ends: "Sale ends 29 Nov 2026"
  },
  {
    id: "kindle-paperwhite-amazon",
    product: "Amazon Kindle Paperwhite (2024)",
    title: "Amazon Kindle Paperwhite (2024)",
    store: "Amazon",
    category: "Tablets",
    price: 129.99,
    was: 199.99,
    url: "https://www.amazon.com/s?k=Kindle+Paperwhite",
    checked: CHECKED_AT,
    source: "TradingView/Benzinga, 27 Nov 2026; The Verge best deals, 27 Nov 2026",
    verdict: "solid",
    note: "$70 off the Paperwhite — same price at Amazon and Target.",
    evidence: "TradingView/Benzinga reports Target at $129.99, a $70 reduction; The Verge lists $129.99 at Amazon.",
    ends: "Cyber Monday, 30 Nov 2026"
  },
  {
    id: "kindle-paperwhite-target",
    product: "Amazon Kindle Paperwhite (2024)",
    title: "Amazon Kindle Paperwhite (2024)",
    store: "Target",
    category: "Tablets",
    price: 129.99,
    was: 199.99,
    url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite",
    checked: CHECKED_AT,
    source: "TradingView/Benzinga, 27 Nov 2026",
    verdict: "solid",
    note: "$70 off — matches Amazon's price exactly.",
    evidence: "TradingView/Benzinga reports Target at $129.99, a $70 reduction.",
    ends: "Sale ends 29 Nov 2026"
  },
];
