// Friday Beacon deals: Gaming (4 deals). Every deal was found
// and price-checked on 28 November 2026; see ../deals.js for the field
// guide and how the full list's order is assembled.
import { CHECKED_AT } from "./checked-at.js";

export const gamingDeals = [
  {
    id: "switch2-bundle-walmart",
    product: "Nintendo Switch 2 + Mario Kart World bundle",
    title: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Walmart",
    category: "Gaming",
    price: 499,
    was: 549.99,
    url: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle",
    checked: CHECKED_AT,
    source: "The Shortcut Black Friday deals, 28 Nov 2026; The Verge best deals, 27 Nov 2026",
    verdict: "routine",
    note: "Only $50 off — but the best gaming deal of the weekend; Switch 2 bundles almost never discount.",
    evidence: "The Shortcut calls it the best gaming deal of the weekend at $499 (was $549.99); The Verge lists the same $499 at Amazon, Walmart and Best Buy.",
    ends: "Black Friday sale ends 29 Nov 2026"
  },
  {
    id: "quest-3s-walmart",
    product: "Meta Quest 3S 128GB",
    title: "Meta Quest 3S 128GB",
    store: "Walmart",
    category: "Gaming",
    price: 297,
    was: 349.99,
    url: "https://www.walmart.com/search?q=Meta+Quest+3S+128GB",
    checked: CHECKED_AT,
    source: "The Shortcut Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    note: "$53 off the entry VR headset.",
    evidence: "The Shortcut lists $297 (was $349.99) among Walmart's Black Friday picks.",
    ends: "Black Friday sale ends 29 Nov 2026"
  },
  {
    id: "dualsense-walmart",
    product: "PlayStation DualSense controller",
    title: "PlayStation DualSense controller",
    store: "Walmart",
    category: "Gaming",
    price: 54,
    was: 74.99,
    url: "https://www.walmart.com/search?q=PlayStation+DualSense+controller",
    checked: CHECKED_AT,
    source: "The Shortcut Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    note: "$21 off the PS5 controller — Target lists it a dollar higher at $54.99.",
    evidence: "The Shortcut lists Walmart at $54 (was $74.99) and Target from $54.99.",
    ends: "Black Friday sale ends 29 Nov 2026"
  },
  {
    id: "nex-playground-amazon",
    product: "Nex Playground",
    title: "Nex Playground",
    store: "Amazon",
    category: "Gaming",
    price: 209,
    was: 299,
    url: "https://www.amazon.com/s?k=Nex+Playground",
    checked: CHECKED_AT,
    source: "PopSci Amazon Black Friday deals, 24 Nov 2026",
    verdict: "solid",
    note: "30% off the motion-gaming console.",
    evidence: "PopSci reports $209.00 (was $299.00) in its Amazon top deals.",
    ends: "Cyber Monday, 30 Nov 2026"
  },
];
