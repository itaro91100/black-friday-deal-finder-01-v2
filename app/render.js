// Rendering. One job: turn deals into HTML — the grid, one card, the deal
// detail page and the cross-store compare page. No data lives here.
import { money, discountPct, savedAmount, verdictLabel, checkedLabel } from "./verdicts.js";
import { groupByProduct, cheapestOf } from "./filters.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function renderStats(deals) {
  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const avg = Math.round(deals.reduce((sum, d) => sum + discountPct(d), 0) / deals.length);
  return `<span><b>${deals.length}</b> deals checked</span>
    <span><b>${stores}</b> stores</span>
    <span><b>${newLows}</b> new lows</span>
    <span><b>${avg}%</b> average discount</span>
    <span><b>${money(totalSaved)}</b> total savings if you bought one of each</span>`;
}

function compareNote(deal, deals) {
  const rows = deals.filter((d) => d.product === deal.product);
  if (rows.length < 2) return "";
  const best = cheapestOf(deal.product, deals);
  if (best.id === deal.id) {
    return `<p class="compare-note">Cheapest of ${rows.length} stores carrying it — <a href="#/compare">compare all ${rows.length}</a></p>`;
  }
  return `<p class="compare-note">${best.store} has it for ${money(best.price)} — <a href="#/compare">compare all ${rows.length}</a></p>`;
}

export function dealCard(deal, deals) {
  return `<article class="card">
    <div class="store-row"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(deal.category)}</span></div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <span class="verdict ${deal.verdict}">${verdictLabel(deal)}</span>
    <div class="price-row"><span class="sale">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off">−${discountPct(deal)}%</span></div>
    <span class="saved">You save ${money(savedAmount(deal))}</span>
    <p class="note">${esc(deal.note)}</p>
    ${compareNote(deal, deals)}
    <p class="meta">Checked ${checkedLabel(deal.checked)} · Source: ${esc(deal.source)}</p>
    <a class="shop" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
  </article>`;
}

export function renderGrid(list, deals) {
  if (!list.length) {
    return `<div class="empty"><p>No deals match those filters.</p><button id="clear-filters" type="button">Clear all filters</button></div>`;
  }
  return `<div class="grid">${list.map((d) => dealCard(d, deals)).join("")}</div>`;
}

export function renderDetail(deal, deals) {
  const sameStore = deals.filter((d) => d.store === deal.store && d.id !== deal.id).slice(0, 6);
  const siblings = deals.filter((d) => d.product === deal.product && d.id !== deal.id)
    .sort((a, b) => a.price - b.price);
  const compareTable = siblings.length
    ? `<h4>Same product at other stores</h4>
      <table class="compare"><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Off</th><th></th></tr></thead>
      <tbody>
      <tr><td>${esc(deal.store)}</td><td class="best-price">${money(deal.price)}</td><td>${money(deal.was)}</td><td>−${discountPct(deal)}%</td><td>This deal</td></tr>
      ${siblings.map((s) => `<tr><td>${esc(s.store)}</td><td class="${s.price < deal.price ? "best-price" : ""}">${money(s.price)}</td><td>${money(s.was)}</td><td>−${discountPct(s)}%</td><td><a href="#/deal/${s.id}">View</a></td></tr>`).join("")}
      </tbody></table>`
    : "";
  return `<a class="back" href="#/">← All deals</a>
  <article class="detail">
    <div class="store-row"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(deal.category)}</span></div>
    <h2>${esc(deal.title)}</h2>
    <span class="verdict ${deal.verdict}">${verdictLabel(deal)}</span>
    <div class="price-row"><span class="sale">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off">−${discountPct(deal)}%</span></div>
    <p><span class="saved">You save ${money(savedAmount(deal))}</span></p>
    <p>${esc(deal.note)}</p>
    <div class="evidence">
      <h4>Why this verdict</h4>
      <p>${esc(deal.evidence)}</p>
      <p><strong>Checked:</strong> ${checkedLabel(deal.checked)}. <strong>Source:</strong> ${esc(deal.source)}.</p>
      <p>Deal ends: ${esc(deal.ends)}. Prices move on Black Friday weekend — confirm at checkout.</p>
    </div>
    ${compareTable}
    <p><a class="shop" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a></p>
  </article>
  <section class="related"><h3>More at ${esc(deal.store)}</h3>
  <div class="grid">${sameStore.map((d) => dealCard(d, deals)).join("")}</div></section>`;
}

export function renderCompare(deals) {
  const groups = groupByProduct(deals);
  const blocks = groups.map((g) => {
    const best = g.rows[0];
    const rows = g.rows.map((r, i) => `<tr><td>${esc(r.store)}</td><td class="${i === 0 ? "best-price" : ""}">${money(r.price)}</td><td>${money(r.was)}</td><td>−${discountPct(r)}%</td><td><a href="#/deal/${r.id}">View deal</a></td></tr>`).join("");
    return `<section class="compare-block"><h3>${esc(g.product)}</h3>
      <p>Best price: <span class="best-price">${money(best.price)} at ${esc(best.store)}</span> — up to ${money(g.rows[g.rows.length - 1].price - best.price)} cheaper than the priciest store.</p>
      <table class="compare"><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Off</th><th></th></tr></thead><tbody>${rows}</tbody></table></section>`;
  }).join("");
  return `<div class="compare-page"><a class="back" href="#/">← All deals</a>
    <h2>Same product, compared across stores</h2>
    <p>${groups.length} products appear at more than one store. The cheapest store is highlighted — the gap is real money on big-ticket items.</p>
    ${blocks}</div>`;
}
