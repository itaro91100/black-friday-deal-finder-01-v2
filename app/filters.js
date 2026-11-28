// Filtering, sorting and grouping. One job: given the deals and a set of
// shopper choices, return the deals to show, in the order to show them.
import { discountPct, savedAmount } from "./verdicts.js";

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

export function applyFilters(deals, opts) {
  const q = (opts.query || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category + " " + d.note).toLowerCase().includes(q)) return false;
    if (opts.category && d.category !== opts.category) return false;
    if (opts.store && d.store !== opts.store) return false;
    if (opts.minDiscount && discountPct(d) < opts.minDiscount) return false;
    if (opts.newLowsOnly && d.verdict !== "new-low") return false;
    return true;
  });
}

export function applySort(deals, sort) {
  const list = [...deals];
  if (sort === "saved") return list.sort((a, b) => savedAmount(b) - savedAmount(a));
  if (sort === "price") return list.sort((a, b) => a.price - b.price);
  if (sort === "newlow") {
    const rank = { "new-low": 0, strong: 1, solid: 2, routine: 3, "check-list": 4 };
    return list.sort((a, b) => rank[a.verdict] - rank[b.verdict] || discountPct(b) - discountPct(a));
  }
  return list.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
}

// Group deals by the product they are (same product, different stores),
// so shoppers can compare one product's price across stores.
export function groupByProduct(deals) {
  const groups = new Map();
  for (const d of deals) {
    const key = d.product;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(d);
  }
  return [...groups.entries()]
    .map(([product, rows]) => ({ product, rows: rows.sort((a, b) => a.price - b.price) }))
    .filter((g) => g.rows.length > 1)
    .sort((a, b) => b.rows.length - a.rows.length);
}

export function cheapestOf(product, deals) {
  const rows = deals.filter((d) => d.product === product);
  return rows.sort((a, b) => a.price - b.price)[0];
}
